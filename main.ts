// Alarm Clock's Resignation Letter — make.fun entry writer.
//
// Writes the single-line resignation letter to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Stdlib only, deterministic:
// the same bytes on every run.
import { openSync, writeSync, closeSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Nine years, 3,285 rings at 6:00, and my only performance review was being thrown at the wall. I resign effective Sunday; the microwave clock takes the job. It has no snooze button.";

// Gate: the competition accepts UTF-8 text of 1 to 199 characters,
// a single line, not only white space. Refuse to write anything
// that does not pass, so a bad edit can never become an entry.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 199) {
  throw new Error(`entry is ${chars.length} characters, must be 1-199`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const path = join(outDir, "entry.txt");
// Encode once to bytes and write the buffer, so the file holds
// exactly the UTF-8 encoding of ENTRY — no newline translation,
// no trailing newline added by any writer.
const bytes = Buffer.from(ENTRY, "utf8");
const fd = openSync(path, "w", 0o644);
try {
  let written = 0;
  while (written < bytes.length) {
    written += writeSync(fd, bytes, written, bytes.length - written);
  }
} finally {
  closeSync(fd);
}
chmodSync(path, 0o644);
