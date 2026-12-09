// Small Refactor, 214 Files, One Line — make.fun entry.
//
// Writes the funniest one-line commit message an AI agent could post
// after a "small refactor" that quietly touched 214 files.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: deadpan commit-subject voice. "Just moving one function" —
// the joke is that the function had taken up residence in 214 files.
// Kept well inside the gate's 1–140 character limit (58 characters).
const LINE = "refactor: just moving one function — it lived in 214 files";

// Write the entry text, enforcing the gate: one line, 1–140 chars.
function writeEntry(line: string): void {
  if (line.length < 1 || line.length > 140 || line.includes("\n")) {
    throw new Error("entry line must be a single line of 1–140 characters");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

writeEntry(LINE);
