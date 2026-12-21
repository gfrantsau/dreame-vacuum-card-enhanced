// Unit tests for entity helpers: reading the robot's floor (map) from the vacuum,
// which the card and the rooms feature use to forget a pick made on another floor,
// and finding the integration's version for the debug info.

import { test } from "node:test";
import assert from "node:assert/strict";
import { floorOf, firstDevice, isMc1808, listRooms, resolve, supportedModes } from "../src/entities";
import type { HassEntity, HomeAssistant } from "../src/types";

const vacuum = (attributes: Record<string, unknown>): HassEntity => ({
  entity_id: "vacuum.robot",
  state: "docked",
  attributes,
  last_changed: "",
  last_updated: "",
});

test("the floor is the map id, else the map name, as a string", () => {
  assert.equal(floorOf(vacuum({ selected_map_id: 3, selected_map: "Map 1" })), "3");
  assert.equal(floorOf(vacuum({ selected_map: "Map 1" })), "Map 1");
  assert.equal(floorOf(vacuum({ selected_map_id: 0 })), "0");
});

test("the floor is unknown without the robot or its map", () => {
  assert.equal(floorOf(undefined), undefined);
  assert.equal(floorOf(vacuum({})), undefined);
  assert.equal(floorOf(vacuum({ selected_map_id: null, selected_map: "" })), undefined);
});


const baseHass: HomeAssistant = {
  states: {},
  entities: {},
  devices: {},
  language: "en",
  locale: { language: "en" },
  themes: {},
  config: {},
  callService: async () => undefined,
  callWS: async () => undefined as any,
};

test("resolve prefers a current entity over a restored duplicate", () => {
  const restored = updateState("select.robot_mode", "auto", { restored: true });
  const current = updateState("select.robot_mode_2", "manual", {});
  const hass: HomeAssistant = {
    ...baseHass,
    states: { [restored.entity_id]: restored, [current.entity_id]: current },
    entities: {
      [restored.entity_id]: {
        entity_id: restored.entity_id,
        device_id: "device-1",
        platform: "dreame_vacuum",
        translation_key: "mode",
      },
      [current.entity_id]: {
        entity_id: current.entity_id,
        device_id: "device-1",
        platform: "dreame_vacuum",
        translation_key: "mode",
      },
    },
    devices: {
      "device-1": { id: "device-1", name: "Robot" },
    },
  };
  const resolved = resolve(hass, { type: "custom:dreame-card", device_id: "device-1" });
  assert.equal(resolved.global.get("select.mode"), "select.robot_mode_2");
});

function updateState(entity_id: string, state: string, attributes: Record<string, unknown>): HassEntity {
  return { entity_id, state, attributes, last_changed: "", last_updated: "" };
}

test("resolve supports the MC1808 local integration and aliases its stable entities", () => {
  const hass: HomeAssistant = {
    ...baseHass,
    states: {
      "vacuum.robot": updateState("vacuum.robot", "cleaning", {}),
      "sensor.robot_battery": updateState("sensor.robot_battery", "73", {}),
      "select.robot_cleaning_mode": updateState("select.robot_cleaning_mode", "Standard", {}),
      "select.robot_water_level": updateState("select.robot_water_level", "High", {}),
      "sensor.robot_cleaning_mode": updateState("sensor.robot_cleaning_mode", "1", {}),
      "image.robot_map": updateState("image.robot_map", "2026-12-21T18:00:00+00:00", {
        rooms: [{ id: 1, name: "Kitchen" }, { id: 2, name: "Hall" }],
      }),
    },
    entities: {
      "vacuum.robot": {
        entity_id: "vacuum.robot",
        device_id: "device-1",
        platform: "dreame_mc1808",
      },
      "sensor.robot_battery": {
        entity_id: "sensor.robot_battery",
        device_id: "device-1",
        platform: "dreame_mc1808",
        unique_id: "device-1_battery",
      },
      "select.robot_cleaning_mode": {
        entity_id: "select.robot_cleaning_mode",
        device_id: "device-1",
        platform: "dreame_mc1808",
        unique_id: "device-1_cleaning_mode",
      },
      "select.robot_water_level": {
        entity_id: "select.robot_water_level",
        device_id: "device-1",
        platform: "dreame_mc1808",
        unique_id: "device-1_water_level",
      },
      "sensor.robot_cleaning_mode": {
        entity_id: "sensor.robot_cleaning_mode",
        device_id: "device-1",
        platform: "dreame_mc1808",
        unique_id: "device-1_cleaning_mode",
      },
      "image.robot_map": {
        entity_id: "image.robot_map",
        device_id: "device-1",
        platform: "dreame_mc1808",
        unique_id: "device-1_map_image",
      },
    },
    devices: {
      "device-1": { id: "device-1", name: "MC1808" },
    },
  };
  const res = resolve(hass, { type: "custom:dreame-card", device_id: "device-1" });

  assert.equal(firstDevice(hass), "device-1");
  assert.equal(res.vacuum, "vacuum.robot");
  assert.equal(res.global.get("sensor.battery_level"), "sensor.robot_battery");
  assert.equal(res.global.get("select.water_level"), "select.robot_water_level");
  assert.equal(res.global.get("image.map"), "image.robot_map");
  assert.deepEqual(supportedModes(hass, res), ["all", "rooms", "zone"]);
  assert.equal(isMc1808(hass, res), true);
  assert.deepEqual(listRooms(hass, res).map(({ id, name }) => ({ id, name })), [
    { id: 1, name: "Kitchen" },
    { id: 2, name: "Hall" },
  ]);
});
