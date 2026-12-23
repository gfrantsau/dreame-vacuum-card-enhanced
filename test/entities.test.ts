// Unit tests for entity helpers: reading the robot's floor (map) from the vacuum,
// which the card and the rooms feature use to forget a pick made on another floor,
// and finding the integration's version for the debug info.

import { test } from "node:test";
import assert from "node:assert/strict";
import { displayChanged, floorOf, resolve } from "../src/entities";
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


test("resolve prefers a live unavailable entity over a restored unavailable duplicate", () => {
  const restored = updateState("sensor.robot_status", "unavailable", { restored: true });
  const live = updateState("sensor.robot_status_2", "unavailable", {});
  const hass: HomeAssistant = {
    ...baseHass,
    states: { [restored.entity_id]: restored, [live.entity_id]: live },
    entities: {
      [restored.entity_id]: {
        entity_id: restored.entity_id,
        device_id: "device-1",
        platform: "dreame_vacuum",
        translation_key: "status",
      },
      [live.entity_id]: {
        entity_id: live.entity_id,
        device_id: "device-1",
        platform: "dreame_vacuum",
        translation_key: "status",
      },
    },
    devices: {
      "device-1": { id: "device-1", name: "Robot" },
    },
  };
  const resolved = resolve(hass, { type: "custom:dreame-card", device_id: "device-1" });
  assert.equal(resolved.global.get("sensor.status"), "sensor.robot_status_2");
});


test("display changes include Home Assistant's state formatter", () => {
  const old = { ...baseHass, formatEntityState: () => "raw" } as HomeAssistant;
  assert.equal(displayChanged(old, { ...old, states: {} }), false);
  assert.equal(displayChanged(old, { ...old, formatEntityState: () => "translated" }), true);
  assert.equal(displayChanged(old, { ...old, language: "de" }), true);
});
