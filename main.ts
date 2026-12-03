import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Nobody says \"let's grab coffee sometime\" to schedule coffee; it is how adults say goodbye to people they never plan to see again.";
const OUT_PATH = "/output/entry.txt";

function gate(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) throw new Error(`entry must be 1-200 chars, got ${chars}`);
  if (text.trim().length === 0) throw new Error("entry must not be only white space");
  if (text.includes("\n")) throw new Error("entry must be a single line");
}

gate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`wrote ${OUT_PATH} (${[...ENTRY].length} chars)`);
