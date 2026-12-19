import { QUIPS, QUIPS_BY_CATEGORY, type Category, type Quip } from "./quips";

// Loose topic routing. Order matters: first match wins.
// Not AI. Just enough keyword matching that "where are my keys" tends to get
// a lost-things answer. The rest of the time Ryan answers at random, which is
// the joke.
const ROUTES: [Category, RegExp][] = [
  ["bread", /\b(bread|bak(e|ing|ed)|challah|dough|loaf|sourdough|carbs?)\b/i],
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

const GENERAL: Category[] = ["yes", "no", "maybe", "wild"];

export function routeCategory(question: string): Category | null {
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
 * - Topic matched: 70% from that topic, 30% from the general pool.
 * - No match: 80% general pool, 20% anything (so bread and hat jokes surface).
 * `avoid` is the list of ids this visitor saw recently, so no back-to-back repeats.
 */
export function pickQuip(question: string, avoid: string[] = []): Quip {
  const matched = routeCategory(question);
  const roll = Math.random();

  let pool: Quip[];
  if (matched && roll < 0.7) {
    pool = QUIPS_BY_CATEGORY[matched];
  } else if (!matched && roll >= 0.8) {
    pool = QUIPS;
  } else {
    pool = GENERAL.flatMap((c) => QUIPS_BY_CATEGORY[c]);
  }

  const fresh = pool.filter((q) => !avoid.includes(q.id));
  return sample(fresh.length ? fresh : pool);
}
