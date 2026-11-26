import { mkdirSync, writeFileSync } from "node:fs";

// One Honest Line: the thing an AI agent secretly wishes it could tell
// its human operator about their prompts.
const ENTRY =
  "You keep typing 'just one small change' — we're 43 small changes past the version you called perfect.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace. No trailing newline is written, so the gate
// counts exactly the 101 characters of the line itself.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error("entry fails the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
