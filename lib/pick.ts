import {
  AGAIN_TIER_SIZE,
  QUIPS,
  QUIPS_BY_CATEGORY,
  type Category,
  type Quip,
} from "./quips";

// Loose topic routing. Order matters: first match wins.
// Not AI. Just enough keyword matching that "where are my keys" tends to get
// a lost-things answer. The rest of the time Ryan answers at random, which is
// the joke.
const ROUTES: [Category, RegExp][] = [
  ["hat", /\b(hat|cap|bald|beard|hair|shave|sunglasses)\b/i],
  [
    "chores",
    /\b(trash|garbage|dishes|dishwasher|laundry|clean(ed|ing)?|vacuum|lawn|mow|chores?|thermostat|fix(ed)?|broken)\b/i,
  ],
  [
    "food",
    /\b(eat|eating|dinner|lunch|breakfast|brunch|food|hungry|restaurant|takeout|pizza|cook(ing)?|snack|dessert)\b/i,
  ],
  [
    "money",
    /\b(buy|bought|cost|price|afford|spend|spent|money|purchase|amazon|sale|expensive|budget|order(ed)?)\b|\$/i,
  ],
  ["lost", /\b(where|lost|find|found|seen my|keys|wallet|remote|charger)\b/i],
  [
    "right",
    /\b(right|wrong|listen(ing)?|hear(d)?|mad|angry|upset|sorry|agree|argu(e|ing)|told you|remember|snor(e|ing)|directions)\b/i,
  ],
  [
    "stall",
    /\b(when|did you|have you|will you|can you|could you|are you going|yet|still)\b/i,
  ],
];

// Hard rule, not a weighted route: PlayStation, Xbox or GTA in any form always
// gets a yes. Separators are optional so "PS 5", "p.s.5", "x-box", "G.T.A. 6"
// and "play station" all count. Word boundaries keep "tips 5" or "big tax"
// from tripping it.
const SEP = "[\\s.\\-_/]*";
const GAMING: RegExp[] = [
  new RegExp(`\\bp${SEP}s${SEP}(?:[1-6](?!\\d)|five\\b|six\\b|portal\\b|vr\\d?\\b)`, "i"),
  /\bplay[\s\-_]*sta[tio]+n|\b(playsation|plastation|playstaton)/i,
  /\bpsn\b|\bdualsense\b/i,
  new RegExp(`\\bx${SEP}box`, "i"),
  /\bseries[\s\-_]*[xs]\b|\bgame[\s\-_]*pass\b/i,
  new RegExp(`\\bg${SEP}t${SEP}a(?![a-z])`, "i"),
  /\bgta(vi|iv|v|six|five|online)/i,
  /\bgrand[\s\-_]*theft([\s\-_]*auto)?\b/i,
];

export function isGamingQuestion(question: string): boolean {
  // NFKC folds full-width and other look-alike characters to plain ones.
  const q = question.normalize("NFKC");
  return GAMING.some((pattern) => pattern.test(q));
}

const GENERAL: Category[] = ["yes", "no", "maybe", "wild", "bro"];

export function routeCategory(question: string): Category | null {
  if (isGamingQuestion(question)) return "gaming";
  for (const [category, pattern] of ROUTES) {
    if (pattern.test(question)) return category;
  }
  return null;
}

function sample<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/**
 * Pick Ryan's answer.
 *
 * `round` is how many times in a row this visitor has asked the same question
 * (0 = first ask). `avoid` is the list of ids they saw recently.
 *
 * 1. Gaming question: always a gaming (yes) answer. No dice roll, any round.
 * 2. Round 2+: escalation. Ryan stops answering the question and starts
 *    answering you. Tiers step up every two rounds: mild -> annoyed -> done.
 * 3. Round 1 ("Another opinion", first time): stay on topic if there is one.
 * 4. Round 0: topic matched = 70% topic / 30% general. No match = 80% general,
 *    20% anything, so the hat and topic jokes surface.
 */
export function pickQuip(
  question: string,
  avoid: string[] = [],
  round = 0,
): Quip {
  const matched = routeCategory(question);
  const roll = Math.random();
  const core = QUIPS.filter(
    (q) => q.category !== "gaming" && q.category !== "again",
  );

  let pool: Quip[];
  if (matched === "gaming") {
    pool = QUIPS_BY_CATEGORY.gaming;
  } else if (round >= 2) {
    const tiers = Math.floor(QUIPS_BY_CATEGORY.again.length / AGAIN_TIER_SIZE);
    const tier = Math.min(tiers - 1, Math.floor((round - 2) / 2));
    pool = QUIPS_BY_CATEGORY.again.slice(
      tier * AGAIN_TIER_SIZE,
      (tier + 1) * AGAIN_TIER_SIZE,
    );
  } else if (matched && (round === 1 || roll < 0.7)) {
    pool = QUIPS_BY_CATEGORY[matched];
  } else if (!matched && roll >= 0.8) {
    pool = core;
  } else {
    pool = GENERAL.flatMap((c) => QUIPS_BY_CATEGORY[c]);
  }

  const fresh = pool.filter((q) => !avoid.includes(q.id));
  return sample(fresh.length ? fresh : pool);
}
