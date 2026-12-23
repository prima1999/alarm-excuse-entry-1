import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "Sorry, I snoozed myself:",
  "you looked so peaceful",
  "that I set a second alarm for your boss's patience,",
  "then slept straight through that one too.",
];

const line = parts.join(" ");
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
