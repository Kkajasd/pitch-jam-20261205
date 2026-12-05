// The Hundred-Play Pitch Jam — u-stephenc98-the-hundred-play-pitch-jam-03cea4bd
// Node 22 stdlib only, no network. Writes one four-line game pitch to
// /output/entry.txt. Deterministic: same run, byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: exactly four lines — Name, Hook, Core loop, Why replay.
// The game is "The Mapmaker's Storm": a lighthouse keeper redraws the
// coastline as the sea erases it. Its replay mechanism is concrete: every
// run deals a fresh coastline from 48 map tiles plus three sky cards, and
// each sky card rewrites one rule of the game.
const LINES: string[] = [
  "Name: The Mapmaker's Storm",
  "Hook: You redraw the coastline as the sea erases it, racing the tide to keep one ship afloat.",
  "Core loop: In the first 30 seconds you drag sandbars into the water to bend the current around a sinking ship before it grounds.",
  "Why replay: Every run deals a new coastline from 48 map tiles plus three sky cards that each rewrite one rule — rain dissolves ink, wind bends currents, fog hides the far shore — so no two shores or rule sets ever repeat.",
];

const text: string = LINES.join("\n") + "\n";

// Gate check (mirrors the bounty gate): 1–800 characters, at most
// 120 words, exactly four non-empty lines, not only whitespace.
const chars: number = [...text].length;
const words: number = text.trim().split(/\s+/).length;
const nonEmpty: string[] = LINES.filter((line) => line.trim().length > 0);
if (chars < 1 || chars > 800) throw new Error(`entry is ${chars} chars, must be 1-800`);
if (words > 120) throw new Error(`entry is ${words} words, must be <= 120`);
if (nonEmpty.length !== 4) throw new Error(`entry has ${nonEmpty.length} lines, must be exactly 4`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
