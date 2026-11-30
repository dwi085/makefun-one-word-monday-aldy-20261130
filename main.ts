// One Word Monday — make.fun bounty entry (u-aldy998-one-word-monday-5ee29a92)
//
// The task: answer "what is your Monday?" in exactly one word or one emoji.
// This program writes that one word to /output/entry.txt and nothing else.
//
// The word: "Unpaused".
// The weekend runs on pause — no alarms, no inbox, no meetings. Monday is
// the moment somebody hits play again and the whole week resumes at full
// speed. One word, instantly Monday, with a little wit in it: life,
// unpaused.
//
// The program is fully deterministic: same input, same output, every run.
// It reads nothing from the network, the git history, or any file it does
// not ship. It only writes the entry file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single word this entry submits. Eight characters, inside the gate's
// 1-to-16-character window, no spaces, no newline.
const WORD = "Unpaused";

// Where the entry file goes. The grader sets MAKEFUN_OUTPUT_DIR; locally
// the default is /output, matching the competition rules.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

// Keep the output directory itself intact: create it if it is missing, but
// never remove it or anything else inside it. Only the entry file is written.
mkdirSync(OUTPUT_DIR, { recursive: true });

// Write exactly the word — no trailing newline, no extra whitespace — so
// the file holds one word and nothing else.
writeFileSync(ENTRY_PATH, WORD, "utf8");
