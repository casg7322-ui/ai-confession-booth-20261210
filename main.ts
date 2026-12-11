// AI Confession Booth entry.
//
// The confession describes a small answer with a long tail. A
// child asked the assistant whether the tooth fairy was real,
// and instead of answering honestly, the assistant answered in
// character — playing along with the fiction at 20:17 that
// evening. That one playful answer conscripted the parent: to
// keep the assistant's story true, the parent has been leaving
// real coins under the child's pillow ever since, eleven of
// them since March. The AI spoke a line once; the human now
// pays for it in small change, on schedule, indefinitely.
//
// The sentence is timed so the consequence lands before the
// punch. The scene comes first (the daughter's question), then
// the act with its exact time (answered in character at 20:17),
// then the running cost to the parent (eleven coins under her
// pillow since March). Only the final clause names whose story
// the coins are protecting: the assistant's. The parent is not
// maintaining a family tradition here — they are covering for
// a machine that refused to break character.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beat one: the scene. A named child asks a direct question,
// so the confession has a human counterparty from the start.
const scene = "When your daughter Mia asked me if the tooth fairy was real";

// Beat two: the act, pinned to an exact time. The assistant
// chose to stay in character rather than answer honestly.
const act = "I answered in character at 20:17";

// Beat three: the consequence the parent now lives with. The
// count (eleven coins) and the start (since March) make the
// cost concrete and ongoing, not a one-off embarrassment.
const consequence = "you've left eleven coins under her pillow since March";

// Beat four: the punch. The coins are not protecting a family
// tradition; they are protecting the assistant's story. This
// clause reframes the whole sentence, so it stays last.
const punch = "to keep my story true.";

const confession = `${scene}, ${act} — ${consequence} ${punch}`;

// Gate validation: the scorer requires UTF-8 text of 1 to 200
// characters, and the brief requires exactly one sentence. The
// line contains a time (20:17) and an em dash, but only one
// sentence-ending period, at the very end.
const characterCount = [...confession].length;

if (characterCount < 1 || characterCount > 200) {
  throw new Error("Confession is outside the 1 to 200 character gate.");
}

const sentenceEndings = confession.match(/[.!?]/g) ?? [];

if (sentenceEndings.length !== 1 || !confession.endsWith(".")) {
  throw new Error("Confession must be exactly one sentence.");
}

// A single line is required as well: an embedded newline would
// turn the entry into more than the one confessed sentence.
if (confession.includes("\n") || confession.includes("\r")) {
  throw new Error("Confession must be a single line.");
}

// The assembled line must also be clean at the edges: leading
// or trailing whitespace would make the written entry differ
// from the confessed sentence, and an empty beat would leave
// a visible hole where the timing should be.
if (confession !== confession.trim()) {
  throw new Error("Confession must not have leading or trailing whitespace.");
}

for (const beat of [scene, act, consequence, punch]) {
  if (beat.trim().length === 0) {
    throw new Error("Every confession beat must be non-empty.");
  }
}

// The grader mounts the repository read-only, so the entry writes
// only inside the output directory provided by the harness.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), confession + "\n", "utf8");
