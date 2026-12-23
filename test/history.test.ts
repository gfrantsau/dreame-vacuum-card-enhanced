import { test } from "node:test";
import assert from "node:assert/strict";
import { historyRunsWithMaps, runPicture, type HistoryMapStatus, type HistoryRun } from "../src/sheets";

const run = (key: string, timestamp: number): HistoryRun => ({ key, timestamp });

test("history hides runs whose maps are not valid", () => {
  const runs = [
    run("1", 1),
    run("2", 2),
    run("3", 3),
  ];
  const pictures = ["/map-1", "/map-2", "/map-3"];
  const status = new Map<string, HistoryMapStatus>([
    ["/map-1", "valid"],
    ["/map-2", "invalid"],
    ["/map-3", "valid"],
  ]);

  const result = historyRunsWithMaps(runs, pictures, (url) => status.get(url) ?? "invalid");
  assert.deepEqual(result.runs.map((item) => item.run.key), ["1", "3"]);
  assert.equal(result.pending, false);
});

test("history stays pending while map availability is being checked", () => {
  const runs = [run("1", 1), run("2", 2)];
  const pictures = ["/map-1", "/map-2"];

  const result = historyRunsWithMaps(runs, pictures, () => "loading");
  assert.deepEqual(result.runs, []);
  assert.equal(result.pending, true);
});

test("history does not grow while some map checks are still pending", () => {
  const runs = [run("1", 1), run("2", 2)];
  const pictures = ["/map-1", "/map-2"];
  const status = new Map<string, HistoryMapStatus>([
    ["/map-1", "valid"],
    ["/map-2", "loading"],
  ]);

  const result = historyRunsWithMaps(runs, pictures, (url) => status.get(url) ?? "invalid");
  assert.deepEqual(result.runs, []);
  assert.equal(result.pending, true);
});


test("history parser ignores malformed entries", async () => {
  const { historyRunsFromAttributes } = await import("../src/sheets");
  const runs = historyRunsFromAttributes({
    "12-13 11:00": { timestamp: 1797181220, cleaned_area: "22 m²" },
    "": { timestamp: 1797181000 },
    invalid_zero: { timestamp: 0 },
    invalid_text: { timestamp: "not-a-number" },
    friendly_name: "Cleaning History",
  });
  assert.equal(runs.length, 1);
  assert.equal(runs[0].key, "12-13 11:00");
});


test("history map pictures are matched by exact run timestamp", () => {
  const url = (start: number) => `/api/map?v=${start}`;
  const pictures = {
    first: url(1000),
    second: url(900),
  };
  assert.equal(runPicture(pictures, 900), url(900));
  assert.equal(runPicture(pictures, 1000.9), url(1000));
  assert.equal(runPicture(pictures, 1234), undefined);
});
