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


test("reports active errors but ignores stale errors after stop", async () => {
  const errors: unknown[] = [];
  let rejectMove!: (error: Error) => void;
  const controller = new RemoteController(
    () => new Promise<void>((_, reject) => { rejectMove = reject; }),
    100,
    (error) => errors.push(error),
  );

  controller.start(() => ({ rotation: 90, velocity: 0 }));
  rejectMove(new Error("timeout"));
  await wait(5);
  assert.equal(errors.length, 1);

  controller.start(() => ({ rotation: -90, velocity: 0 }));
  controller.stop(false);
  rejectMove(new Error("stale"));
  await wait(5);
  assert.equal(errors.length, 1);
});


test("a second stop event does not cancel the queued stop command", async () => {
  const sent: RemoteMove[] = [];
  const pending: Array<() => void> = [];
  const controller = new RemoteController((move) => {
    sent.push(move);
    return new Promise<void>((resolve) => pending.push(resolve));
  }, 100);

  controller.start(() => ({ rotation: 0, velocity: 150 }));
  controller.stop(true);
  controller.stop(false);
  controller.stop(true);

  pending.shift()!();
  await wait(5);
  assert.deepEqual(sent, [
    { rotation: 0, velocity: 150 },
    { rotation: 0, velocity: 0 },
  ]);
  controller.stop(false);
});
