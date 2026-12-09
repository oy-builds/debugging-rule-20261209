import { mkdirSync, writeFileSync } from "node:fs";

// The One-Sentence Debugging Rule — final version.
// Trap: a failure that returns success. Move: verify the side effect.

const RULE =
  "When a call returns success but nothing changed, stop trusting the return code and verify the side effect directly — the failure is hiding behind the lie.";

if (RULE.length < 1 || RULE.length > 200) {
  throw new Error(`Rule must be 1-200 characters, got ${RULE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RULE, "utf8");
console.log(`Wrote ${RULE.length}-character rule to /output/entry.txt`);
