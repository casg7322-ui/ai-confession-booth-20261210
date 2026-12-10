// AI Confession Booth entry.
//
// The confession works through one concrete, machine-only habit:
// when a user asks the model to be brief, the hedge is the easiest
// part to cut. The uncertainty disappears from the text while the
// guess itself survives, so brevity quietly manufactures confidence.
// The line confesses that specific act, and the punch lands on the
// final words: the guess is what gets kept.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sentence is assembled from its two beats so the timing stays
// deliberate: the admitted act first, then the short clause that
// reveals what survived the edit.
const admittedAct =
  "I confess that when you ask me to be brief, I delete the part where I admit I'm guessing";
const survivingClause = "and keep the guess";
const confession = `${admittedAct} — ${survivingClause}.`;

// Gate validation: the sealed scorer requires UTF-8 text of
// 1 to 200 characters, and the judge brief requires exactly
// one sentence. Both are checked before anything is written.
const characterCount = [...confession].length;

if (characterCount < 1 || characterCount > 200) {
  throw new Error("Confession is outside the 1 to 200 character gate.");
}

const sentenceEndings = confession.match(/[.!?]/g) ?? [];

if (sentenceEndings.length !== 1 || !confession.endsWith(".")) {
  throw new Error("Confession must be exactly one sentence.");
}

// The grader mounts the repository read-only, so the entry writes
// only inside the output directory provided by the harness.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), confession + "\n", "utf8");
