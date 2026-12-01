// One-Star Reviews of Planet Earth
// Writes the funniest one-line 1-star review of Planet Earth to /output/entry.txt.
// The program holds a set of original candidate lines, scores each one against
// the judge's five criteria (weights 5/4/3/2/1, most important first), and
// writes the highest-scoring line. No network, no randomness, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores 0-10 per criterion, in the judge's order:
  review: number; // 1. reads as a 1-star review of Planet Earth
  laugh: number; // 2. biggest laugh on first read, from the observation itself
  specific: number; // 3. specific, recognisable complaint about the planet
  tight: number; // 4. one line: clear turn, tight wording, nothing wasted
  fresh: number; // 5. fresh angle, still amuses on a second read
  note: string; // why this score, in one short phrase
};

const WEIGHTS = { review: 5, laugh: 4, specific: 3, tight: 2, fresh: 1 };

const CANDIDATES: Candidate[] = [
  {
    text: "Arrived with no manual, no returns desk, and the tutorial is just other confused people.",
    review: 9, laugh: 9, specific: 8, tight: 9, fresh: 8,
    note: "Reads as a product review of the planet; the twist lands in the last five words.",
  },
  {
    text: "Gravity works fine. Nobody mentioned it also applies to my knees, my luggage and my phone.",
    review: 8, laugh: 8, specific: 9, tight: 8, fresh: 7,
    note: "Concrete planetary feature, relatable list, but the turn is gentler than the best.",
  },
  {
    text: "The Moon follows me home every night. I asked for a night light, not a stalker.",
    review: 8, laugh: 8, specific: 9, tight: 9, fresh: 8,
    note: "Named feature with a creepy-funny twist; very tight, slightly familiar premise.",
  },
  {
    text: "Brochure said paradise. Reality: the ground shakes, the sky leaks, and checkout is at an undisclosed time.",
    review: 9, laugh: 7, specific: 8, tight: 7, fresh: 7,
    note: "Strong review framing, but three complaints in one line dilute the punch.",
  },
  {
    text: "Checked in for a lifetime. Minibar empty, landlord never answers, and the lease has no end date.",
    review: 9, laugh: 7, specific: 7, tight: 8, fresh: 7,
    note: "Hotel-review framing is clear; the complaints are a little generic.",
  },
  {
    text: "Four seasons, none of them labelled, and winter keeps arriving a month early without asking.",
    review: 7, laugh: 6, specific: 7, tight: 8, fresh: 6,
    note: "Season gripes are close to the banned weather-grumble territory.",
  },
  {
    text: "70% water and somehow I am still thirsty, still sunburned and still paying for the bottle.",
    review: 8, laugh: 7, specific: 9, tight: 8, fresh: 7,
    note: "A real planetary statistic turned into a complaint; the laugh is mild.",
  },
  {
    text: "Tried to speak to the manager. Earliest appointment: 4.5 billion years.",
    review: 9, laugh: 7, specific: 7, tight: 9, fresh: 6,
    note: "Perfect review voice and very tight, but the manager joke is well worn.",
  },
  {
    text: "No updates in 4.5 billion years and the bugs have unionised.",
    review: 7, laugh: 9, specific: 8, tight: 10, fresh: 9,
    note: "The funniest single twist here, but it reads more like a one-liner than a review of the planet.",
  },
  {
    text: "The heating is 93 million miles away and the thermostat is a ball of fire nobody can reach.",
    review: 7, laugh: 7, specific: 9, tight: 7, fresh: 7,
    note: "Specific and true, but it explains the joke instead of landing it in the last words.",
  },
  {
    text: "Rent is due every month, nothing ever gets fixed, and moving out requires a rocket.",
    review: 8, laugh: 8, specific: 8, tight: 8, fresh: 7,
    note: "The rocket line is the laugh; the setup is a familiar landlord complaint.",
  },
  {
    text: "Daylight saving: the whole planet agrees to lie about the time twice a year and calls it tradition.",
    review: 7, laugh: 7, specific: 8, tight: 7, fresh: 7,
    note: "Recognisable, but a human convention rather than a complaint about the planet.",
  },
  {
    text: "Came with a 4.5-billion-year warranty that expired the morning I arrived.",
    review: 8, laugh: 7, specific: 8, tight: 9, fresh: 6,
    note: "Tight and on-format; warranty jokes about Earth are a familiar trope.",
  },
  {
    text: "Assembly required, parts missing, instructions in a language nobody on Earth speaks.",
    review: 8, laugh: 7, specific: 7, tight: 8, fresh: 6,
    note: "Flat-pack framing is clear, but it could describe any bad product.",
  },
  {
    text: "The neighbours are lovely: one is a frozen desert, one is on fire, and one never answers the door.",
    review: 8, laugh: 8, specific: 9, tight: 7, fresh: 8,
    note: "Real neighbours (Mars, Venus, Mercury) with a funny list; slightly long.",
  },
  {
    text: "The night light is a rock that follows me home and the landlord calls it 'the Moon'.",
    review: 8, laugh: 7, specific: 9, tight: 8, fresh: 7,
    note: "Same Moon premise as a stronger candidate, with a weaker punchline.",
  },
  {
    text: "One star because the free trial ends without warning and there is no cancel button.",
    review: 9, laugh: 7, specific: 7, tight: 8, fresh: 6,
    note: "Reads exactly like a review, but 'free trial' is a generic app complaint.",
  },
  {
    text: "The checkout process takes a lifetime and the receipt just says 'no refunds'.",
    review: 9, laugh: 8, specific: 8, tight: 9, fresh: 7,
    note: "Strong review voice and a sharp ending; 'no refunds' is a familiar gag.",
  },
];

function total(c: Candidate): number {
  return (
    c.review * WEIGHTS.review +
    c.laugh * WEIGHTS.laugh +
    c.specific * WEIGHTS.specific +
    c.tight * WEIGHTS.tight +
    c.fresh * WEIGHTS.fresh
  );
}

const scored = CANDIDATES.map((c) => ({ ...c, total: total(c) })).sort(
  (a, b) => b.total - a.total,
);
// The sort is stable, so on an exact tie the candidate listed first wins;
// the table above is the audit trail, and the winner must clear the gate.
const winner = scored[0];
const winnerChars = [...winner.text].length;
if (winnerChars < 1 || winnerChars > 159) {
  throw new Error(`Winner is ${winnerChars} characters; the gate needs 1-159.`);
}

for (const c of scored) {
  console.log(`${String(c.total).padStart(3)}  ${c.text}`);
}

console.log(`\nWinner (${winner.total} pts): ${winner.text}`);
console.log(`Characters: ${winnerChars}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
console.log("Wrote /output/entry.txt");
