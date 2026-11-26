// Entry for the make.fun bounty "The Self-Checkout Is Judging You"
// (u-motasimfuad-the-self-checkout-is-judging-you-b71130d6).
//
// The task: write one funny line in the voice of a smug self-checkout
// machine, at most 200 characters, to /output/entry.txt.
//
// Why this line: it speaks in the machine's own iconic voice —
// "Unexpected item in the bagging area" — and then turns petty about
// the basket itself: twelve yoghurts, and no dinner plan behind them.
// The sting lands in the second half, it needs no setup, and it is the
// sort of thing only a till that has watched a thousand baskets would
// say out loud.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Unexpected item in the bagging area: twelve yoghurts and absolutely no plan for dinner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Check the gate ourselves before trusting the write: 1 to 200
// characters, a single line, no trailing newline, not only whitespace.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line length ${LINE.length} is outside the 1-200 gate.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters.");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace.");
}

// Read the file back and compare byte-for-byte, so a silent write
// failure can never slip through unnoticed.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `Read-back mismatch: wrote ${JSON.stringify(LINE)} but read ${JSON.stringify(readBack)}.`,
  );
}

console.log(`Wrote ${LINE.length} characters:`);
console.log(LINE);
