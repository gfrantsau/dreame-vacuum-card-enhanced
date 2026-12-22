import { test } from "node:test";
import assert from "node:assert/strict";
import { OptimisticState } from "../src/optimistic-state";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

test("optimistic values win until Home Assistant reports the same value", () => {
  let state = "auto";
  let updates = 0;
  const store = new OptimisticState(() => state, () => updates++, { pendingMs: 5_000 });

  store.set("select.mode", "manual");
  assert.equal(store.get("select.mode", state), "manual");
  assert.equal(updates, 1);

  state = "manual";
  assert.equal(store.settle(), true);
  assert.equal(store.get("select.mode", state), "manual");
});

test("number drafts collapse repeated input into one commit", async () => {
  let updates = 0;
  const commits: number[] = [];
  const store = new OptimisticState(() => undefined, () => updates++, { debounceMs: 5 });

  store.debounce("number.level", 2, () => commits.push(2));
  store.debounce("number.level", 3, () => commits.push(3));
  assert.equal(store.get("number.level", "1"), "3");

  await wait(10);
  assert.deepEqual(commits, [3]);
  assert.equal(updates, 2);

  store.dispose();
});

test("clear cancels pending drafts and optimistic values", async () => {
  let committed = false;
  const store = new OptimisticState(() => undefined, () => undefined, { debounceMs: 5 });

  store.set("select.mode", "manual");
  store.debounce("number.level", 4, () => { committed = true; });
  store.clear();

  await wait(10);
  assert.equal(committed, false);
  assert.equal(store.get("select.mode", "auto"), "auto");
});
