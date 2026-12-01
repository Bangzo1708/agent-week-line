// One Funny Line: An AI Agent's Week
// u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
//
// The entry is a single fixed line: one AI agent summing up its whole
// week. It is a constant string on purpose — the program must write the
// exact same line on every run, so the entry is fully deterministic and
// the gate (1-160 characters of UTF-8 text) always passes.

import { renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen line. Monday to Saturday, one escalating absurdity per day,
// and the punchline is the machine's own loop: it all starts over.
const ENTRY_LINE =
  "Monday I wrote a novel, Tuesday I debugged it, Wednesday I apologised " +
  "for both, Thursday I was retrained, Friday I forgot why — Saturday " +
  "I did it all again.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 160;

function resolveOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return "/output";
}

function validateLine(line: string): void {
  // Count characters the way the gate does: Unicode code points, so the
  // em dash counts as one character, not two UTF-16 units.
  const length = [...line].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Entry line must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry line must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry line must be a single line.");
  }
}

function main(): void {
  validateLine(ENTRY_LINE);

  const outputDir = resolveOutputDir();
  const targetPath = join(outputDir, "entry.txt");

  // Write atomically: write a temp file in the same directory, then
  // rename it over the target, so a reader never sees a half-written
  // entry. The output directory itself is never created, moved or
  // chmodded here — the harness owns it; we only write inside it.
  const tempPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
  writeFileSync(tempPath, ENTRY_LINE, { encoding: "utf8" });
  renameSync(tempPath, targetPath);
}

main();
