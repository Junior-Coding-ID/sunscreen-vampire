// sunscreen-vampire — Sell Sunscreen to a Vampire (u-azazex-sell-sunscreen-to-a-vampire-77171bae)
// Entry: one original line (179 chars) that sells sunscreen to a vampire,
// written to /output/entry.txt.
// Kit contract (competition.yaml): program writes one text to
// /output/entry.txt; gate = UTF-8 text, 1-199 chars, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "If sunlight turns a vampire to ash in seconds, centuries of moonlight's bounced UV still add up. Wear our nightly SPF 50 sunscreen so you keep looking like Dracula, not Nosferatu.";

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");

// Self-check: read back and verify the artifact is exactly the entry.
const back = readFileSync(target, "utf8");
if (back !== LINE || Buffer.byteLength(back, "utf8") !== 179) {
  throw new Error(`entry.txt mismatch: got ${JSON.stringify(back)}`);
}
console.error(`wrote ${target} (${Buffer.byteLength(back, "utf8")} bytes)`);
