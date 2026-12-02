import { mkdirSync, writeFileSync } from "node:fs";

const name = "The Ninth Silence";
const words = name.split(" ");
if (words.length < 1 || words.length > 3 || name.length > 60) {
  throw new Error("Invalid final boss name");
}
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, name, "utf8");
