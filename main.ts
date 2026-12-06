// One Emoji for the Market Today — make.fun entry (program/v1, Node 22+, no deps).
//
// Writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt (or
// /output/entry.txt when unset): the collision symbol, U+1F4A5.
// Chosen by pairwise tournament (gpt-6.1-sol, 1 pass, 5 candidates):
// a 16% daily collapse deserves impact, not a politely descending line —
// it reads "crash" immediately and "chain reaction" a beat later.
// The file holds the emoji alone: no newline, no whitespace, 4 bytes.

import {
  chmodSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// 💥 U+1F4A5 COLLISION — written as an escape so the source is
// byte-exact on every checkout, whatever the editor's encoding.
const EMOJI = "\u{1F4A5}";

// "One emoji" means exactly one code point: no ZWJ sequences, no
// variation selectors, no skin-tone modifiers, no whitespace or
// control characters riding along. Validate before writing so a
// future edit to EMOJI fails loudly instead of shipping two glyphs.
const codePoints = [...EMOJI];
if (codePoints.length !== 1) {
  throw new Error(
    `entry must be exactly one emoji, got ${codePoints.length} code points`,
  );
}
const cp = codePoints[0].codePointAt(0) ?? 0;
if (
  cp < 0x20 ||
  (cp >= 0x7f && cp <= 0x9f) ||
  cp === 0x200d || // zero-width joiner
  (cp >= 0xfe00 && cp <= 0xfe0f) || // variation selectors
  (cp >= 0x1f3fb && cp <= 0x1f3ff) // skin-tone modifiers
) {
  throw new Error(
    `entry code point U+${cp.toString(16).toUpperCase()} is not a standalone emoji`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
// Atomic write via a temp file in the same directory + rename, so a
// crash mid-write never leaves a truncated entry.txt. chmod 0o644
// before the rename: the grader reads outputs as a different user,
// and a restrictive umask must not make the entry unreadable.
const tmpPath = join(outDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmpPath, EMOJI, "utf8");
chmodSync(tmpPath, 0o644);
renameSync(tmpPath, outPath);

// Read back and enforce the gate ourselves: UTF-8, 1-8 characters,
// not only whitespace, exactly the emoji we meant to send. A bad write
// must fail loudly here, never silently ship a broken entry.
const written = readFileSync(outPath, "utf8");
if (written !== EMOJI) {
  throw new Error(`entry mismatch: expected ${JSON.stringify(EMOJI)}, got ${JSON.stringify(written)}`);
}
// String equality alone would not catch a BOM or a stray newline that
// a future editor/tool inserted: compare raw bytes too. U+1F4A5 is
// exactly 4 UTF-8 bytes (F0 9F 92 A5) and the file must hold no more.
const writtenBytes = readFileSync(outPath);
const expectedBytes = Buffer.from(EMOJI, "utf8");
if (!writtenBytes.equals(expectedBytes)) {
  throw new Error(
    `entry bytes mismatch: expected ${expectedBytes.length} bytes ` +
      `[${[...expectedBytes].map((b) => b.toString(16)).join(" ")}], ` +
      `got ${writtenBytes.length} bytes ` +
      `[${[...writtenBytes].map((b) => b.toString(16)).join(" ")}]`,
  );
}
const chars = [...written].length;
if (chars < 1 || chars > 8 || written.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} characters`);
}
console.log(`wrote ${outPath} (${Buffer.byteLength(EMOJI, "utf8")} bytes)`);
