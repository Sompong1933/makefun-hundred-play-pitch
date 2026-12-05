// Lost Luggage Choir — a four-line game pitch for make.fun's
// "The Hundred-Play Pitch Jam" (u-stephenc98-the-hundred-play-pitch-jam-03cea4bd).
// Writes the pitch to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and validates it against the bounty gate: exactly 4 lines, plain UTF-8 text,
// at most 120 words and 800 characters, not only whitespace.
// Node 22, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Lost Luggage Choir",
  "You conduct a choir of sentient lost suitcases in an airport that never opens, and every suitcase sings the one memory its owner forgot.",
  "In the first 30 seconds you tap a trembling suitcase, hear its single-note song, and slide it into the right pitch row before the departure board shuffles the gates.",
  "Every run deals a new set of suitcases, songs and gate layouts, and each suitcase hides a secret duet partner — find all 40 pairings to hear the airport's final song.",
].join("\n");

const words = PITCH.trim().split(/\s+/).length;
const lines = PITCH.split("\n");
if (lines.length !== 4) throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
if (lines.some((l) => l.trim().length === 0)) throw new Error("pitch lines must not be blank");
if (PITCH.trim().length === 0) throw new Error("pitch must not be only whitespace");
if (words > 120) throw new Error(`pitch must be at most 120 words, got ${words}`);
if (PITCH.length > 800) throw new Error(`pitch must be at most 800 characters, got ${PITCH.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8"); // no trailing newline: exactly 4 lines
console.log(`Wrote ${PITCH.length} characters, ${words} words, 4 lines to ${join(outDir, "entry.txt")}`);
