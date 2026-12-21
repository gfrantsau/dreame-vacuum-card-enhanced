import { test } from "node:test";
import assert from "node:assert/strict";
import { RemoteController, type RemoteMove } from "../src/remote";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

test("serializes commands and coalesces overlapping moves", async () => {
  const sent: RemoteMove[] = [];
  let release!: () => void;
  let first = true;
  const controller = new RemoteController(async (move) => {
    sent.push(move);
    if (first) {
      first = false;
      await new Promise<void>((resolve) => { release = resolve; });
    }
  }, 1000);

  controller.start(() => ({ rotation: 0, velocity: 100 }));
  await wait(0);
  controller.stop(false);
  controller.start(() => ({ rotation: 90, velocity: 0 }));
  await wait(0);

  assert.deepEqual(sent, [{ rotation: 0, velocity: 100 }]);
  release();
  await wait(0);
  await wait(0);
  assert.deepEqual(sent, [{ rotation: 0, velocity: 100 }, { rotation: 90, velocity: 0 }]);
  controller.stop(false);
});

test("stop supersedes an in-flight move", async () => {
  const sent: RemoteMove[] = [];
  let release!: () => void;
  const controller = new RemoteController(async (move) => {
    sent.push(move);
    if (move.velocity !== 0 || move.rotation !== 0) {
      await new Promise<void>((resolve) => { release = resolve; });
    }
  }, 1000);

  controller.start(() => ({ rotation: 0, velocity: 150 }));
  await wait(0);
  controller.stop(true);

  assert.deepEqual(sent, [{ rotation: 0, velocity: 150 }]);
  release();
  await wait(0);
  await wait(0);
  assert.deepEqual(sent, [{ rotation: 0, velocity: 150 }, { rotation: 0, velocity: 0 }]);
  controller.stop(false);
});
