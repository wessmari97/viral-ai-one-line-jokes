// Viral AI One-Line Jokes — make.fun bounty
// u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.
//
// The entry is a single line, at most 140 characters: a viral-grade
// one-line joke about AI. The setup uses the most relatable AI
// interaction there is — asking it to write your dating profile —
// and the match it returns is a captcha, the one entity on the
// internet that also cannot reliably tell traffic lights from
// bicycles. The joke lands in layers: the AI knows its own kind,
// the captcha is a peer, and "finally, someone who…" reframes a
// decade of failed bot checks as a compatibility result. It is
// short enough to screenshot, which is what viral means here.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read
// it, and refuses loudly if the text ever stops being one single line
// within 140 chars — a stray newline would break the "one line"
// contract even inside the character cap, so the gate checks for that
// explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I asked AI to write my dating profile and it matched me with a captcha — finally, someone who can't tell traffic lights from bicycles.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
