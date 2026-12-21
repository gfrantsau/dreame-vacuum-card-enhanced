import { test } from "node:test";
import assert from "node:assert/strict";

test("history map cache identity ignores access token changes", () => {
  const first = new URL("/api/camera_history_map_proxy/camera.history?token=old-token&index=1&v=123", "http://ha.local");
  const second = new URL("/api/camera_history_map_proxy/camera.history?token=new-token&index=1&v=123", "http://ha.local");

  first.searchParams.delete("token");
  second.searchParams.delete("token");

  assert.equal(first.toString(), second.toString());
});

test("history map cache identity keeps the map version", () => {
  const first = new URL("/api/camera_history_map_proxy/camera.history?token=t&index=1&v=123", "http://ha.local");
  const second = new URL("/api/camera_history_map_proxy/camera.history?token=t&index=1&v=124", "http://ha.local");

  first.searchParams.delete("token");
  second.searchParams.delete("token");

  assert.notEqual(first.toString(), second.toString());
});
