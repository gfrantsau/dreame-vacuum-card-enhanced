import { test } from "node:test";
import assert from "node:assert/strict";
import { historyRunsFromAttributes } from "../src/sheets";

test("history runs ignore empty and invalid trailing records", () => {
  const runs = historyRunsFromAttributes({
    "1: first": { timestamp: 1_700_000_000, completed: true },
    "2: second": { timestamp: "1_700_000_100", completed: false },
    "3: empty": { timestamp: "" },
    "4: null": { timestamp: null },
    "5: zero": { timestamp: 0 },
    "6: invalid": { timestamp: "not-a-number" },
    "": { timestamp: 1_700_000_200 },
    "7: nested": { value: { timestamp: 1_700_000_300 } },
  });

  assert.deepEqual(
    runs.map(({ key, timestamp }) => ({ key, timestamp })),
    [
      { key: "1: first", timestamp: 1_700_000_000 },
      { key: "2: second", timestamp: "1_700_000_100" },
      { key: "7: nested", timestamp: undefined },
    ],
  );
});

test("history runs preserve valid timestamp records with missing optional fields", () => {
  const runs = historyRunsFromAttributes({
    "1: minimal": { timestamp: 1_700_000_000 },
  });

  assert.equal(runs.length, 1);
  assert.equal(runs[0].key, "1: minimal");
  assert.equal(runs[0].timestamp, 1_700_000_000);
});
