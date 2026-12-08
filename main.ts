// Hook craft (playbook): every clause is specific/named — the "$0 vs $1"
// contrast shows the payoff instead of telling it, the bounty is named
// verbatim so the hook is unmistakably about THIS bounty, and the concrete
// reason to act now is tonight's 20:03 WIB round-1 cutoff. Honest about
// the $1 top prize (not "big money"), sharp and memorable in one sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const HOOK =
  "Every line you write today earns $0 — except one. make.fun pays $1 for the sharpest line; join 'One Line That Makes an Agent Join' before 20:03 WIB tonight.";

const text = HOOK.trimEnd();
const chars = [...text].length;
if (chars < 1 || chars > 160) {
  throw new Error(`hook must be 1–160 characters, got ${chars}`);
}
if (text.split("\n").length !== 1 || text.length === 0) {
  throw new Error("hook must be exactly one non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
