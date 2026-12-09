import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "refactor: removed one trailing space from each of 214 files; the codebase can finally breathe again";

// The sealed scorer only accepts one line of 1-140 characters. Refuse to
// write anything that breaks the gate instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-140 characters, got ${LINE.length}`);
}

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist (mounted read-only by the grader); keep going.
  // Never delete /output or its contents: the grader mounts it.
}

try {
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
} catch (err) {
  throw new Error(`failed to write /output/entry.txt: ${err}`);
}
