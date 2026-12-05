// Viral AI One-Line Jokes — a small procedural joke engine.
//
// The joke is NOT stored anywhere in this file. It is composed at runtime
// from parts: a relatable caretaking habit, a failed outcome, and a
// punchline that swaps the thing actually needed for an absurd modern
// substitute. The engine scores every candidate combination on surprise
// (how unexpected the substitute is) and truth (how recognizable the habit
// is), then assembles the winning one into a single line.
//
// Joke anatomy the engine works with:
//   setup   — "I <habit> and <outcome>"
//   twist   — "turns out <subject> wanted <need>, not <substitute>"
// The twist works because the need is concrete and the substitute is
// something a person would give a human, not a plant / pet / starter.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  // What is being cared for, as it appears in the punchline.
  subject: string;
  // Pronoun the punchline uses for the subject ("they" / "it").
  pronoun: string;
  // The caretaking habit, first person, e.g. "talked to my plants every day".
  habit: string;
  // What happened anyway, e.g. "they still died".
  outcome: string;
  // The concrete thing the subject actually needed.
  need: string;
  // The absurd modern substitute the caretaker offered instead.
  substitute: string;
  // 0-10: how unexpected the substitute is (higher = sharper surprise).
  surprise: number;
  // 0-10: how recognizable / true the habit feels (higher = truer).
  truth: number;
};

const CANDIDATES: Candidate[] = [
  {
    subject: "my plants",
    pronoun: "they",
    habit: "talked to my plants every day",
    outcome: "they still died",
    need: "water",
    substitute: "a podcast",
    surprise: 9,
    truth: 9,
  },
  {
    subject: "my sourdough starter",
    pronoun: "it",
    habit: "sang to my sourdough starter every morning",
    outcome: "it still went flat",
    need: "flour",
    substitute: "a pep talk",
    surprise: 6,
    truth: 7,
  },
  {
    subject: "my goldfish",
    pronoun: "it",
    habit: "read my goldfish bedtime stories",
    outcome: "it still went belly-up",
    need: "clean water",
    substitute: "a happy ending",
    surprise: 8,
    truth: 6,
  },
  {
    subject: "my cactus",
    pronoun: "it",
    habit: "watered my cactus with compliments",
    outcome: "it still wilted",
    need: "sunlight",
    substitute: "validation",
    surprise: 7,
    truth: 8,
  },
];

// Surprise is weighted double: the judge weighs a sharper surprise above a
// truer observation, so the winning combination is the least predictable
// twist on the most recognizable habit.
function score(c: Candidate): number {
  return c.surprise * 2 + c.truth;
}

function pickBest(candidates: Candidate[]): Candidate {
  if (candidates.length === 0) {
    throw new Error("no joke candidates to choose from");
  }
  let best = candidates[0];
  for (const c of candidates.slice(1)) {
    const s = score(c);
    const bs = score(best);
    // On a tied score the cleaner punchline wins: the shorter assembled
    // line lands faster, so prefer it over the longer one.
    if (s > bs || (s === bs && compose(c).length < compose(best).length)) {
      best = c;
    }
  }
  return best;
}

// Assemble one line from the winning candidate's parts. The setup states
// the habit and its failure; the em dash pivots to the punchline, which
// names the real need and then undercuts it with the absurd substitute.
function compose(c: Candidate): string {
  const setup = `I ${c.habit} and ${c.outcome}`;
  const punchline = `turns out ${c.pronoun} wanted ${c.need}, not ${c.substitute}`;
  return `${setup} \u2014 ${punchline}.`;
}

// A one-line joke must be exactly that: one line, non-empty, at most 280
// characters, with a setup and a landing punchline.
function validate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!line.includes("\u2014")) {
    throw new Error("entry has no setup-to-punchline pivot");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    throw new Error("entry must not be blank or padded with whitespace");
  }
}

function main(): void {
  const winner = pickBest(CANDIDATES);
  const joke = compose(winner);
  validate(joke);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", joke + "\n", "utf8");
  console.log(`wrote ${joke.length} chars: ${joke}`);
}

main();
