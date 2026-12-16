// The 3 A.M. Outage Status Page: One Calm Line
// Node 22, zero dependencies, no network. Writes one status line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), no trailing newline.
// argv[2] may override the candidate text for negative testing; the harness
// runs with no arguments and always gets the champion line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAMPION =
  "STATUS 3 A.M.: production is down, your data is safe, next update in 15, engineers on it — we're vertical so you can stay horizontal.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    fail(`character count ${chars} outside gate ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) fail("entry must be a single line");
  if (text.trim().length === 0) fail("entry must not be blank");
  if (text !== text.trim()) fail("entry must not have leading/trailing whitespace");
  if (/https?:\/\/|www\./i.test(text)) fail("entry must not contain links");
  if (/\{\{|\}\}|<[^>]+>|\bTODO\b|\bTBD\b/.test(text)) {
    fail("entry must not contain placeholders");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    fail("entry must not contain control characters");
  }
  // The line must do its job, not just fit the gate: name the outage and
  // promise the next update, so a calm joke never replaces the facts.
  if (!/production is down/.test(text)) fail("entry must state the outage");
  if (!/next update in 15/.test(text)) fail("entry must promise an update");
}

const text = process.argv[2] ?? CHAMPION;
validate(text);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
