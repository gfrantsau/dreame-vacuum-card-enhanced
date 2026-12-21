// Generic entity rows, shared by the card and its sheets.
//
// One function renders any entity of the robot as a native-looking row, by
// domain: select (pill with a native <select> over it), switch (toggle),
// number (stepper or slider), button (run), time (time input), sensor and
// binary_sensor (value). Rows of entities the current settings don't use
// (unavailable, or a select whose only option is "unavailable") render
// nothing, so they appear and disappear as the robot's settings change.
// Tapping the icon or the name opens Home Assistant's more-info dialog.

import { html, nothing, type TemplateResult } from "lit";
import { hasValue, isUsable, type Resolved } from "./entities";
import type { HassEntity, HomeAssistant } from "./types";
import type { StringKey } from "./localize";

export interface ConfirmationRequest {
  label: string;
  action: () => void;
}

/** What a row needs from the card. */
export interface Host {
  hass: HomeAssistant;
  res: Resolved;
  t(key: StringKey, vars?: Record<string, string | number>): string;
  /** State object by entity id. */
  st(id?: string): HassEntity | undefined;
  /** Entity id by "domain.translation_key" (robot-wide). */
  eid(key: string): string | undefined;
  /** Current value, including a change sent but not confirmed yet. */
  value(id: string): string | undefined;
  /** Display name of the entity, without the device (and room) name. */
  label(id: string, roomName?: string): string;
  /** Translated state or option of the entity. */
  fmt(st: HassEntity, state?: string): string;
  setOption(id: string, option: string): void;
  setSwitch(id: string, on: boolean): void;
  /** Number change, debounced by the card. */
  stepNumber(id: string, value: number): void;
  press(id: string): void;
  setTime(id: string, value: string): void;
  moreInfo(id: string): void;
  /** Pending confirmation popup, if any. */
  confirmation?: ConfirmationRequest;
  confirm(request: ConfirmationRequest | undefined): void;
}


export interface RowOptions {
  roomName?: string;
  label?: string;
}

/** Keyboard activation (Enter, Space) for elements with role="button". */
export function onKey(fn: () => void) {
  return (ev: KeyboardEvent) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      fn();
    }
  };
}

/** Icon and name of a sheet row; they are informational and do not open more-info. */
function head(host: Host, st: HassEntity, name: string) {
  return html`<div class="row-head">
    <ha-state-icon class="row-icon" .hass=${host.hass} .stateObj=${st}></ha-state-icon>
    <span class="row-name">${name}</span>
  </div>`;
}

/** A row for any supported entity, or nothing when the entity is not in use. */
export function row(host: Host, id: string | undefined, opts: RowOptions = {}): TemplateResult | typeof nothing {
  const st = host.st(id);
  if (!id || !st) return nothing;
  const domain = id.split(".")[0];
  const name = opts.label ?? host.label(id, opts.roomName);
  switch (domain) {
    case "select":
      return isUsable(st) ? html`<div class="row">${head(host, st, name)}${selectPill(host, st, name)}</div>` : nothing;
    case "switch":
      return hasValue(st) ? html`<div class="row">${head(host, st, name)}${toggle(host, st, name)}</div>` : nothing;
    case "number":
      return hasValue(st) ? html`<div class="row">${head(host, st, name)}${numberInput(host, st, name)}</div>` : nothing;
    case "button":
      return st.state !== "unavailable" ? html`<div class="row">${head(host, st, name)}${runButton(host, st, name)}</div>` : nothing;
    case "time":
      return hasValue(st) ? html`<div class="row">${head(host, st, name)}${timeInput(host, st, name)}</div>` : nothing;
    case "sensor":
    case "binary_sensor":
      return hasValue(st) ? html`<div class="row">${head(host, st, name)}<span class="row-value">${host.fmt(st)}</span></div>` : nothing;
    default:
      return nothing;
  }
}

/** Rows for a list of "domain.translation_key" keys, skipping the ones the robot lacks. */
export function rows(host: Host, keys: string[], opts: (key: string) => RowOptions = () => ({})) {
  return keys.map((k) => row(host, host.eid(k), opts(k)));
}

/** True when at least one key resolves to a row that will render. */
export function anyRow(host: Host, keys: string[]): boolean {
  return keys.some((k) => {
    const st = host.st(host.eid(k));
    if (!st) return false;
    const domain = st.entity_id.split(".")[0];
    if (domain === "select") return isUsable(st);
    if (domain === "button") return st.state !== "unavailable";
    return hasValue(st);
  });
}

/** Pill showing the current option through the native select control used across the card. */
export function selectPill(host: Host, st: HassEntity, name: string, cls = "pill") {
  const current = host.value(st.entity_id) ?? st.state;
  const options: string[] = st.attributes.options ?? [];
  return html`<label class="${cls}">
    <span class="pill-value">${host.fmt(st, current)}</span>
    <ha-icon class="pill-chevron" icon="mdi:menu-down"></ha-icon>
    <select
      aria-label=${name}
      .value=${current}
      @change=${(e: Event) => host.setOption(st.entity_id, (e.target as HTMLSelectElement).value)}
    >
      ${options.map((o) => html`<option value=${o} ?selected=${o === current}>${host.fmt(st, o)}</option>`)}
    </select>
  </label>`;
}

/** Toggle switch like Home Assistant's, with role="switch". */
function toggle(host: Host, st: HassEntity, name: string) {
  const on = (host.value(st.entity_id) ?? st.state) === "on";
  return html`<button
    class="toggle ${on ? "on" : ""}"
    role="switch"
    aria-checked=${on ? "true" : "false"}
    aria-label=${name}
    @click=${() => host.setSwitch(st.entity_id, !on)}
  ><span class="toggle-thumb"></span></button>`;
}

/** Stepper for short ranges (up to 40 steps), slider for long ones. */
export function numberInput(host: Host, st: HassEntity, name: string) {
  const rawMin = Number(st.attributes.min ?? 0);
  const rawMax = Number(st.attributes.max ?? 100);
  const min = Number.isFinite(rawMin) ? rawMin : 0;
  const max = Number.isFinite(rawMax) && rawMax >= min ? rawMax : min;
  const rawStep = Number(st.attributes.step ?? 1);
  const step = Number.isFinite(rawStep) && rawStep > 0 ? rawStep : 1;
  const rawValue = Number(host.value(st.entity_id) ?? st.state);
  const value = Number.isFinite(rawValue) ? Math.min(max, Math.max(min, rawValue)) : min;
  const unit = st.attributes.unit_of_measurement ? ` ${st.attributes.unit_of_measurement}` : "";
  const digits = String(step).split(".")[1]?.length ?? 0;
  const shown = Number.isFinite(value) ? `${value.toFixed(digits)}${unit}` : st.state;
  if ((max - min) / step > 40) {
    return html`<div class="slider">
      <input
        type="range"
        min=${min}
        max=${max}
        step=${step}
        .value=${String(value)}
        aria-label=${name}
        @change=${(e: Event) => host.stepNumber(st.entity_id, Number((e.target as HTMLInputElement).value))}
      />
      <span class="slider-value">${shown}</span>
    </div>`;
  }
  const set = (v: number) => host.stepNumber(st.entity_id, Math.min(max, Math.max(min, Math.round(v / step) * step)));
  return html`<div class="stepper" role="group" aria-label=${name}>
    <button aria-label="-" ?disabled=${value <= min} @click=${() => set(value - step)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <span class="stepper-value">${shown}</span>
    <button aria-label="+" ?disabled=${value >= max} @click=${() => set(value + step)}><ha-icon icon="mdi:plus"></ha-icon></button>
  </div>`;
}

/** Run button; every press goes through the shared confirmation popup. */
function runButton(host: Host, st: HassEntity, name: string) {
  return html`<button class="text-button" aria-label=${name} @click=${() => host.confirm({
    label: name,
    action: () => host.press(st.entity_id),
  })}>
    <ha-icon icon="mdi:play"></ha-icon>
  </button>`;
}

const TIME_OPTIONS = Array.from({ length: 24 * 60 }, (_, minute) => {
  const hour = String(Math.floor(minute / 60)).padStart(2, "0");
  const min = String(minute % 60).padStart(2, "0");
  return `${hour}:${min}`;
});

/** Time input (HH:MM), sent as HH:MM:00. DND uses a select so iOS cannot clear it with Reset. */
function timeInput(host: Host, st: HassEntity, name: string) {
  const v = (host.value(st.entity_id) ?? st.state).slice(0, 5);
  const isDnd = /_dnd_(start|end)$/.test(st.entity_id);
  if (isDnd) {
    return html`<select
      class="time"
      aria-label=${name}
      .value=${v}
      @change=${(e: Event) => host.setTime(st.entity_id, `${(e.target as HTMLSelectElement).value}:00`)}
    >
      ${TIME_OPTIONS.map((option) => html`<option value=${option}>${option}</option>`)}
    </select>`;
  }
  return html`<input
    class="time"
    type="time"
    aria-label=${name}
    .value=${v}
    @change=${(e: Event) => host.setTime(st.entity_id, `${(e.target as HTMLInputElement).value}:00`)}
  />`;
}
