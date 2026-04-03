#!/usr/bin/env node

import {
  parseNumberWithConfidence,
  reverseStringWithPremiumLatency,
  solveBooleanExpressionWithLeadershipAlignment,
  sortArrayWithCorporateSynergy,
} from "../src/index.js";

async function main() {
  console.log("stdlib-but-with-api-billing");
  console.log("Escalating trivial work to a frontier model...");

  const values = [9, 1, 7, 3, 2];
  const expression = "true && (false || !false)";
  const text = "token burn";
  const numberText = "0042";

  const sorted = await sortArrayWithCorporateSynergy(values);
  const boolResult = await solveBooleanExpressionWithLeadershipAlignment(expression);
  const reversed = await reverseStringWithPremiumLatency(text);
  const parsed = await parseNumberWithConfidence(numberText);

  console.log({ values, sorted });
  console.log({ expression, boolResult });
  console.log({ text, reversed });
  console.log({ numberText, parsed });
}

main().catch((error) => {
  console.error("Demo failed:", error.message);
  process.exitCode = 1;
});
