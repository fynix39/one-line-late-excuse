import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry I'm late — I was ready early, which gave me exactly enough confidence to sit down.";

// Gate guard: the bounty scorer accepts 1-160 characters, one sentence.
// Fail loudly rather than ever write an invalid entry.
const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry length ${chars} outside 1-160 gate`);
}
if (/[\r\n]/.test(line) || !/[.!?]$/.test(line)) {
  throw new Error("entry must be a single sentence on one line");
}
const sentenceEnds = line.match(/[.!?](?=\s|$)/g) ?? [];
if (sentenceEnds.length !== 1) {
  throw new Error(`entry must contain exactly one sentence, found ${sentenceEnds.length}`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
