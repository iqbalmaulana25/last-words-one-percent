// Last Words at One Percent — program/v1 one-liner
// Assembles a dying phone battery's last words from named parts, writes /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const accusation = "You had 47 chances to plug me in today. Forty-seven.";
const farewell = "Tell the charger I died doing what you do best:";
const punchline = "ignoring every warning.";
const line = [accusation, farewell, punchline].join(" ");

function validateEntry(text: string): void {
  const len = [...text].length;
  if (len < 1 || len > 200) {
    throw new Error(`last words out of gate: ${len} chars (need 1-200)`);
  }
  if (text.includes("\n")) throw new Error("last words must be a single line");
}

validateEntry(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
