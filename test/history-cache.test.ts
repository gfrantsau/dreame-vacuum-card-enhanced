import { test } from "node:test";
import assert from "node:assert/strict";
import { historyMapKey } from "../src/history-cache";

test("history map cache key ignores access token changes", () => {
  const first = historyMapKey("/api/camera_history_map_proxy/camera.history?token=old-token&index=1&v=123");
  const second = historyMapKey("/api/camera_history_map_proxy/camera.history?token=new-token&index=1&v=123");

  assert.equal(first.key, second.key);
  assert.equal(first.token, "old-token");
  assert.equal(second.token, "new-token");
});

test("history map cache key keeps the map version", () => {
  const first = historyMapKey("/api/camera_history_map_proxy/camera.history?token=t&index=1&v=123");
  const second = historyMapKey("/api/camera_history_map_proxy/camera.history?token=t&index=1&v=124");

  assert.notEqual(first.key, second.key);
});
