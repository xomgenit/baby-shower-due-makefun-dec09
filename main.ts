// Four Words, One Room: The Line You Said Out Loud
// One line: a baby-shower small-talk question to the wrong sister, regretted mid-sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const context = "At my coworker's baby shower, I asked her sister,";
const speech = '"And when are you due— oh. Oh no. You\'re not, are you."';
const entry = `${context} ${speech}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`${entry} (${entry.length} characters)`);
