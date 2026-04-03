import test from "node:test";
import assert from "node:assert/strict";

import {
  parseNumberWithConfidence,
  reverseStringWithPremiumLatency,
  solveBooleanExpressionWithLeadershipAlignment,
  sortArrayWithCorporateSynergy,
} from "../src/index.js";

test("exports are functions", () => {
  assert.equal(typeof sortArrayWithCorporateSynergy, "function");
  assert.equal(typeof solveBooleanExpressionWithLeadershipAlignment, "function");
  assert.equal(typeof reverseStringWithPremiumLatency, "function");
  assert.equal(typeof parseNumberWithConfidence, "function");
});
