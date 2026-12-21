import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { getHistoryMapCache, historyMapKey, setHistoryMapCache } from "../src/history-cache";

interface MemoryStorage {
  data: Map<string, string>;
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const storage: MemoryStorage = {
  data: new Map(),
  getItem(key) { return this.data.get(key) ?? null; },
  setItem(key, value) { this.data.set(key, value); },
  removeItem(key) { this.data.delete(key); },
};

Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: storage,
});

beforeEach(() => {
  storage.data.clear();
});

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

test("valid history maps remain cached after a restart", () => {
  const key = historyMapKey("/api/camera_history_map_proxy/camera.history?token=token-a&index=1&v=123").key;
  setHistoryMapCache(key, "valid", 1_000);

  assert.equal(getHistoryMapCache(key, 1_000 + 86_400_000), "valid");
});

test("invalid history map entries expire sooner", () => {
  const key = historyMapKey("/api/camera_history_map_proxy/camera.history?token=t&index=1&v=123").key;
  setHistoryMapCache(key, "invalid", 1_000);

  assert.equal(getHistoryMapCache(key, 1_000 + 12 * 60 * 60 * 1000), "invalid");
  assert.equal(getHistoryMapCache(key, 1_000 + 25 * 60 * 60 * 1000), undefined);
});
