import { mkdirSync, writeFileSync } from "node:fs";

// The excuse that comes right after "it works on my machine":
// a specific confession, not a generic one.
const ENTRY_LINE =
  "My hosts file still points api.example.com at localhost; the demo laptop doesn't, and the client noticed at 10:04 a.m.";

// The bounty requires exactly one line, 1-200 characters.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 200) {
  throw new Error(`Entry line must be 1-200 characters, got ${ENTRY_LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE + "\n", "utf8");
