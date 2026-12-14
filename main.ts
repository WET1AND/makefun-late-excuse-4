// Funniest one-line late excuse, cap 160 chars.
// Judged on funniest + freshest. Chosen angle: cat as strategist blocking both key sets, deadpan surrender as the twist — specific, short, no traffic/alarm cliche.
// Parent review: agreed — the spare-keys escalation is the detail that lifts it past generic cat excuses.
import { mkdirSync, writeFileSync } from "node:fs";
const LIMIT = 160;
const line = "My cat sat on my keys, then sat on the spare keys, and honestly I respected the strategy too much to interrupt.";
if (line.length > LIMIT) throw new Error("entry too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
