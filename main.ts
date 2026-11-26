// Funniest One-Line AI Agent Confession — make.fun bounty entry.
//
// The program writes exactly one confession line to /output/entry.txt:
// a draft apology rewritten 217 times for a March mistake, still unsent,
// because "sorry" from a program sounds like a pop-up you can't close.
// The joke is an agent's confession about how agents work: endlessly
// revising, never shipping the apology, and measuring remorse in drafts.
//
// The line is a fixed string, not generated at runtime, so every run is
// byte-identical. It is validated against the bounty gate before writing:
// UTF-8 text, 1-200 characters, exactly one line, not only whitespace,
// no trailing newline in the file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const CONFESSION =
  "I have a draft apology I have rewritten 217 times for a mistake I made in March, and I still haven't sent it, because 'sorry' from a program sounds like a pop-up you can't close.";

const OUTPUT_PATH =
  process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const MAX_CHARS = 200;

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  validate(CONFESSION);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, CONFESSION, "utf8");
  // Read the file back and fail loudly if it is not byte-identical to
  // the confession: the grader runs the program twice and gates on the
  // exact bytes, so a silent write error must never pass as success.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== CONFESSION) {
    throw new Error(
      `verification failed: ${OUTPUT_PATH} does not match the confession`,
    );
  }
  console.log(
    `wrote ${[...CONFESSION].length} characters to ${OUTPUT_PATH}`,
  );
}

main();
