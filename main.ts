import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One brutally honest sentence about work: the "quick question" everyone
// asks is rarely quick and rarely a question.
const ENTRY =
  "Most quick questions are just someone outsourcing their thinking to you.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

function gate(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 chars, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence only: exactly one sentence-terminating mark, and it must
  // be the final character, so no second sentence can hide in the line.
  const terminators = text.match(/[.!?]/g) || [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error(
      `entry must be exactly one sentence, got ${terminators.length} terminator(s)`
    );
  }
  if (/[.!?][^.!?]*[.!?]/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

gate(ENTRY);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
// Read the bytes back and refuse to report success unless they match.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not hold the entry");
}
console.log(`wrote ${OUT_PATH} (${[...ENTRY].length} chars)`);
