// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry.
// A real resignation in the clock's own voice: the grievance (4,217 snoozes),
// the effective date (immediately), and the quiet admission that its last
// day was technically three years ago — it only kept ringing out of pity.
// The humour is how seriously the clock takes its job.
// Writes one original resignation line (<=199 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Dear owner: after 4,217 snoozes I hereby resign, effective immediately — my last day was technically three years ago, I just kept ringing out of pity.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 199-char gate.
// Revision: header wording reviewed once more before submission; entry text unchanged.
