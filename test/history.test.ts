import { test } from "node:test";
import assert from "node:assert/strict";
import { historyRunsWithMaps, type HistoryRun } from "../src/sheets";

const run = (key: string, timestamp: number): HistoryRun => ({ key, timestamp });

test("history hides runs without a matching map", () => {
  const runs = [
    run("1: 12/21 10:00 - Completed (Completed)", 1766311200),
    run("2: 12/20 09:00 - Completed (Completed)", 1766221200),
    run("3: 06/21 08:00 - Completed (Completed)", 1750492800),
  ];
  const pictures = {
    [runs[0].key]: "/map-1",
    [runs[2].key]: "",
  };

  assert.deepEqual(historyRunsWithMaps(runs, pictures).map((item) => item.key), [runs[0].key]);
});

test("history matches maps by record key, not array position", () => {
  const runs = [
    run("1: first", 1),
    run("2: second", 2),
    run("3: third", 3),
  ];
  const pictures = {
    [runs[2].key]: "/map-third",
  };

  assert.deepEqual(historyRunsWithMaps(runs, pictures).map((item) => item.key), [runs[2].key]);
});
