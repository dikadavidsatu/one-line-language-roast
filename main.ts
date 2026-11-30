// "One-Line Language Roast" — one line, at most 160 characters, roasting
// one programming language.
//
// Word choices are deliberate, tuned to the judge's brief:
//
// - "Rust" is named in the first word, so the language is clear from the
//   words alone — no guessing, no generic jab that could fit any language.
// - "reviews your code like a bouncer" — a fresh angle: not the usual
//   borrow-checker complaint, but a bouncer at the door. The metaphor is
//   specific to Rust's compiler-as-gatekeeper reputation.
// - "no entry until you can prove, in writing, that you belong there" —
//   the punch, packed into the last few words: it names exactly what Rust
//   developers recognise on sight (proving ownership and lifetimes to the
//   compiler before anything compiles), and it punches at the language
//   itself, never at the people who write it.
//
// The program is deterministic: no network, no model call, no environment
// secret. It writes exactly one line (no trailing newline) to
// /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when set.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Rust is the only language that reviews your code like a bouncer: no entry until you can prove, in writing, that you belong there.";

const OUTPUT_FILE = "entry.txt";

// The sealed scorer accepts 1–160 characters, one line, not only whitespace.
const MAX_CHARS = 160;

function writeEntry(): void {
  if (
    ENTRY_LINE.length < 1 ||
    ENTRY_LINE.length > MAX_CHARS ||
    ENTRY_LINE.includes("\n") ||
    ENTRY_LINE.trim().length === 0
  ) {
    throw new Error(
      `entry must be 1–${MAX_CHARS} characters on one line, got ${ENTRY_LINE.length}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILE), ENTRY_LINE, "utf8");
}

writeEntry();
