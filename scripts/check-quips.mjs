// Sanity check for the quip canon: count, duplicates, length.
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../lib/quips.ts", import.meta.url), "utf8");
const body = src.slice(src.indexOf("const CANON"), src.indexOf("export const QUIPS"));
const counts = {};
const all = [];
let cat = null;
for (const line of body.split("\n")) {
  const c = line.match(/^  (\w+): \[/);
  if (c) cat = c[1];
  const q = line.match(/^    "(.*)",$/);
  if (q && cat) {
    counts[cat] = (counts[cat] || 0) + 1;
    all.push(q[1]);
  }
}
const dupes = all.filter((t, i) => all.indexOf(t) !== i);
const long = all.filter((t) => t.length > 100);
console.table(counts);
const core = all.length - (counts.gaming || 0) - (counts.again || 0);
console.log("core:", core, "| total:", all.length, "| dupes:", dupes.length, "| over 100 chars:", long.length);
console.log("longest:", Math.max(...all.map((t) => t.length)));
if (dupes.length) console.log(dupes);
if (long.length) console.log(long);
if (core !== 302) console.log("WARNING: core count is not 302");
process.exit(dupes.length ? 1 : 0);
