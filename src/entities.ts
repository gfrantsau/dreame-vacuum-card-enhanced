// Entity discovery for one robot.
//
// The card never asks for entity ids: it takes the device (or the vacuum
// entity) and reads every entity of that device from the entity registry,
// keyed by "domain.translation_key". This survives renamed entities, the
// "_2" suffixes Home Assistant adds, and every UI language.
// Per-room entities share their key with the global ones (cleaning_mode,
// suction_level...): they are told apart by "_room_<id>_" in the entity id.
// When two entities share a key, the one with a real state wins.

import type { CardConfig, HassEntity, HomeAssistant, Mode } from "./types";

export const DOMAIN = "dreame_vacuum";
export const MC1808_DOMAIN = "dreame_mc1808";
export const SUPPORTED_DOMAINS = new Set([DOMAIN, MC1808_DOMAIN]);
const ROOM_RE = /_room_(\d+)_/;

export interface Resolved {
  deviceId?: string;
  deviceName: string;
  vacuum?: string;
  /** "domain.translation_key" -> entity id, for the robot-wide entities. */
  global: Map<string, string>;
  /** Room id -> ("domain.translation_key" -> entity id). */
  rooms: Map<number, Map<string, string>>;
  /** Every entity of the device. */
  all: string[];
}

const NO_VALUE = new Set(["unavailable", "unknown", ""]);

const MC1808_ALIASES: Record<string, string[]> = {
  battery: ["sensor.battery_level"],
  charging_state: ["sensor.charging_status", "binary_sensor.charging_state"],
  status: ["sensor.status"],
  operating_mode: ["sensor.operating_mode"],
  cleaning_mode: ["select.cleaning_mode"],
  water_level: ["select.water_level"],
  clean_time: ["sensor.cleaning_time"],
  clean_area: ["sensor.cleaned_area"],
  total_clean_time: ["sensor.total_cleaning_time"],
  total_clean_times: ["sensor.cleaning_count"],
  total_clean_area: ["sensor.total_cleaned_area"],
  life_main_brush: ["sensor.main_brush_left"],
  life_side_brush: ["sensor.side_brush_left"],
  life_filter: ["sensor.filter_left"],
  fault: ["sensor.error"],
  task_done: ["sensor.task_status"],
  dnd: ["switch.dnd"],
  dnd_start_time: ["time.dnd_start"],
  dnd_stop_time: ["time.dnd_end"],
  volume: ["number.volume"],
  room_repeats: ["number.room_repeats"],
  zone_repeats: ["number.zone_repeats"],
  map_image: ["image.map"],
};

const MC1808_KNOWN_SUFFIXES = Object.keys(MC1808_ALIASES).concat([
  "save_map_status", "schedule_raw", "room_ids", "zone_coordinates",
  "main_brush_left_time", "side_brush_left_time", "filter_left_time",
  "voice_package", "timezone", "map_source", "map_error", "map_last_update",
  "map_room_count", "locate_button", "return_home_button", "reset_main_brush",
  "reset_filter", "reset_side_brush", "stop_button", "play_sound",
  "regenerate_map", "request_map", "clean_rooms", "clean_zone",
]);

function mc1808Suffix(entry: { unique_id?: string | null }, entityId: string): string | undefined {
  const source = String(entry.unique_id || entityId);
  return MC1808_KNOWN_SUFFIXES.find((suffix) => source === suffix || source.endsWith("_" + suffix));
}

/** True when the resolved vacuum comes from the MC1808 local integration. */
export function isMc1808(hass: HomeAssistant, res: Resolved): boolean {
  return !!res.vacuum && hass.entities?.[res.vacuum]?.platform === MC1808_DOMAIN;
}

/** Modes the underlying integration can actually execute. */
export function supportedModes(hass: HomeAssistant, res: Resolved): Mode[] {
  return isMc1808(hass, res) ? ["all", "rooms", "zone"] : ["all", "rooms", "zone", "spot", "goto"];
}

/** Current fan and water settings used by the MC1808 cleaning services. */
export function mc1808CleaningParams(hass: HomeAssistant, res: Resolved): { fan_speed: number; water_level: number } {
  if (!isMc1808(hass, res)) return { fan_speed: 1, water_level: 3 };
  const fanState = hass.states[res.global.get("select.cleaning_mode") ?? res.global.get("sensor.cleaning_mode") ?? ""]?.state;
  const waterState = hass.states[res.global.get("select.water_level") ?? ""]?.state;
  const fanNames: Record<string, number> = { Silent: 0, Standard: 1, Strong: 2, Turbo: 3 };
  const fanNumeric = Number(fanState);
  const fan = fanNames[String(fanState)] ?? fanNumeric;
  const water = ({ Low: 1, Medium: 2, High: 3 } as Record<string, number>)[String(waterState)] ?? 3;
  return { fan_speed: Number.isInteger(fan) && fan >= 0 && fan <= 3 ? fan : 1, water_level: water };
}

/** Vacuum states of a run under way: the robot keeps its map (floor) until it ends. */
export const RUNNING = new Set(["cleaning", "returning", "paused"]);

/** The robot's current map (its floor), from the vacuum's attributes; undefined while unknown. */
export function floorOf(vacuum?: HassEntity): string | undefined {
  const id = vacuum?.attributes.selected_map_id ?? vacuum?.attributes.selected_map;
  return id === undefined || id === null || id === "" ? undefined : String(id);
}

/** True when the entity exists and reports a real state. */
export function hasValue(st?: HassEntity): st is HassEntity {
  return !!st && !NO_VALUE.has(st.state);
}

/** "self_clean" as "Self clean", for keys without an entity to name them. */
export function humanize(key: string): string {
  return key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, " ");
}

/** A select whose options are only "unavailable" is a setting the current mode doesn't use. */
export function isUsable(st?: HassEntity): st is HassEntity {
  if (!hasValue(st)) return false;
  if (st.attributes.restored) return false;
  const opts = st.attributes.options;
  if (Array.isArray(opts) && (opts.length === 0 || (opts.length === 1 && opts[0] === "unavailable"))) return false;
  return true;
}

/** True when `candidate` should replace `current` for the same key (real state beats restored or unavailable). */
function better(hass: HomeAssistant, candidate: string, current: string): boolean {
  const a = hass.states[candidate];
  const b = hass.states[current];
  const score = (s?: HassEntity) => {
    if (!s) return -1;
    const valid = !NO_VALUE.has(s.state);
    if (valid) return s.attributes.restored ? 1 : 2;
    return s.attributes.restored ? 0 : 1;
  };
  return score(a) > score(b);
}

/** Device id from the config: `device_id`, or the device of `entity`. */
export function findDeviceId(hass: HomeAssistant, config: CardConfig): string | undefined {
  if (config.device_id) return config.device_id;
  if (config.entity) return hass.entities?.[config.entity]?.device_id ?? undefined;
  return undefined;
}

/** Builds the key -> entity id maps for the configured robot. Call again only when the registry changes. */
export function resolve(hass: HomeAssistant, config: CardConfig): Resolved {
  const deviceId = findDeviceId(hass, config);
  const device = deviceId ? hass.devices?.[deviceId] : undefined;
  const res: Resolved = {
    deviceId,
    deviceName: device?.name_by_user || device?.name || "",
    global: new Map(),
    rooms: new Map(),
    all: [],
  };
  if (!deviceId) {
    if (config.entity) res.vacuum = config.entity;
    return res;
  }
  for (const entry of Object.values(hass.entities || {})) {
    if (entry.device_id !== deviceId) continue;
    const id = entry.entity_id;
    res.all.push(id);
    const domain = id.split(".")[0];
    const tk = entry.translation_key || (domain === "vacuum" ? "vacuum" : undefined);
    if (domain === "vacuum") {
      if (!res.vacuum || better(hass, id, res.vacuum)) res.vacuum = id;
      continue;
    }

    const room = domain !== "camera" && domain !== "image" ? ROOM_RE.exec(id) : null;
    if (room) {
      const rid = Number(room[1]);
      let map = res.rooms.get(rid);
      if (!map) res.rooms.set(rid, (map = new Map()));
      const key = tk ? `${domain}.${tk}` : undefined;
      if (key && (!map.has(key) || better(hass, id, map.get(key)!))) map.set(key, id);
      continue;
    }

    const keys: string[] = [];
    if (entry.platform === MC1808_DOMAIN) {
      const suffix = mc1808Suffix(entry, id);
      if (suffix) keys.push(`${domain}.${suffix}`, ...(MC1808_ALIASES[suffix] ?? []));
    } else if (tk) {
      keys.push(`${domain}.${tk}`);
    }
    for (const key of keys) {
      if (!res.global.has(key) || better(hass, id, res.global.get(key)!)) res.global.set(key, id);
    }
  }
  if (!res.vacuum && config.entity) res.vacuum = config.entity;
  res.all.sort();
  return res;
}

/** First device of the integration with a vacuum entity, for the card picker. */
export function firstDevice(hass: HomeAssistant): string | undefined {
  const entry = Object.values(hass.entities || {}).find(
    (e) => SUPPORTED_DOMAINS.has(e.platform || "") && e.entity_id.startsWith("vacuum.") && e.device_id,
  );
  return entry?.device_id ?? undefined;
}

/**
 * The entity's own name: its friendly name without the device name in front
 * (and without the room name at the end, for per-room entities).
 */
export function entityLabel(st: HassEntity | undefined, deviceName: string, roomName?: string): string {
  if (!st) return "";
  let name = String(st.attributes.friendly_name ?? st.entity_id);
  const dn = deviceName.trim();
  if (dn && name.startsWith(dn)) name = name.slice(dn.length).trim();
  if (roomName && name.endsWith(roomName)) name = name.slice(0, -roomName.length).trim();
  if (!name) name = String(st.attributes.friendly_name ?? st.entity_id);
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/** A room of the selected map, for the card's chips and labels. */
export interface RoomInfo {
  id: number;
  name: string;
  icon?: string;
  hidden?: boolean;
}

/**
 * Rooms of the robot's selected map, from the vacuum's `rooms` attribute (map name ->
 * rooms), with visibility from the per-room select; `fallback` (the map's own segments)
 * when the attribute is missing.
 */
export function listRooms(hass: HomeAssistant, res: Resolved, fallback?: Array<{ id: number; name: string }>): RoomInfo[] {
  const attrs = (res.vacuum ? hass.states[res.vacuum]?.attributes : undefined) ?? {};
  let byMap = attrs.rooms;
  if (isMc1808(hass, res) && (!Array.isArray(byMap) || !byMap.length)) {
    byMap = hass.states[res.global.get("image.map") ?? ""]?.attributes.rooms;
  }
  let list: any[] | undefined;
  if (byMap && typeof byMap === "object" && !Array.isArray(byMap)) list = byMap[attrs.selected_map] ?? Object.values(byMap)[0];
  else if (Array.isArray(byMap)) list = byMap;
  if (!list?.length && fallback) list = fallback;
  return (list ?? [])
    .filter((r) => Number.isFinite(Number(r.id)))
    .map((r) => {
      const id = Number(r.id);
      const vis = res.rooms.get(id)?.get("select.visibility");
      return { id, name: String(r.name ?? `#${id}`), icon: r.icon, hidden: vis ? hass.states[vis]?.state === "hidden" : false };
    });
}
