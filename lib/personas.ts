// Everything that differs between Ryan's site and Randi mode: copy, starter
// questions, storage keys. Layout and behaviour are shared (components/AskRyan).
// The look of each mode is in app/globals.css (`.theme-randi` for Randi).

export type PersonaKey = "ryan" | "randi";

export type Persona = {
  key: PersonaKey;
  name: string;
  path: string;
  tagline: string;
  eyebrow: string;
  lede: string;
  statusIdle: string;
  statusThinking: string;
  buttonBusy: string;
  fine: string;
  adviceHead: string;
  /** While thinking: small label, then the line in quotes. */
  thinkingKicker: string;
  /** Said before every single answer. House rule for each persona. */
  opener: string;
  /** Catch phrase tacked on after every answer. Optional. */
  closer?: string;
  examplesSub: string;
  examples: { icon: string; text: string }[];
  /** Rotate through the empty box. Hit Ask and the one showing gets asked. */
  suggestions: string[];
  emptyError: string;
  busyError: string;
  copyError: string;
  copyLabel: string;
  shareLabel: string;
  anotherLabel: string;
  footerLine: string;
  disclaimer: string;
  memoryKey: string;
};

const SAVED =
  "Questions are saved so we can laugh at them later, along with your IP address, rough location and device, so don\u2019t type anything private.";

export const PERSONAS: Record<PersonaKey, Persona> = {
  ryan: {
    key: "ryan",
    name: "Ryan",
    path: "/",
    tagline: "The advice you shouldn\u2019t take.",
    eyebrow: "Bad advice, from a husband",
    lede: "Life is complicated. Bad decisions aren\u2019t. Ask Ryan anything. He\u2019ll consult his computer, then tell you to do whatever you were going to do anyway.",
    statusIdle: "Bad ideas available",
    statusThinking: "Ryan is \u201clistening\u201d",
    buttonBusy: "Asking\u2026",
    fine: "Free advice. A suspiciously low success rate.*",
    adviceHead: "Your unofficial advice",
    thinkingKicker: "Ryan, to his computer",
    opener: "Computa, what should I do?",
    examplesSub: "Ryan\u2019s heard worse. Mostly from Ryan.",
    examples: [
      { icon: "\u{1F4FA}", text: "Should I buy the bigger TV?" },
      { icon: "\u{1F3AE}", text: "Should I buy a PS5?" },
      { icon: "\u{1F5D1}\uFE0F", text: "Did you take out the trash?" },
      { icon: "\u{1F355}", text: "What should we eat?" },
    ],
    suggestions: [
      "Should I buy it?",
      "Do I need a bigger TV?",
      "Should I tell her what the grill cost?",
      "Is it too late for a second dinner?",
      "Should I buy an Xbox?",
      "Can the trash wait until tomorrow?",
      "Do I really need to ask for directions?",
      "Is one more beer a good idea?",
      "Should I start the deck this weekend?",
      "Was I right, though?",
      "Should we just order pizza?",
      "Can I fix it myself?",
      "Do I need another hat?",
      "Should I text the group chat about Vegas?",
      "Where are my keys this time?",
      "Should I shave the beard?",
      "Should I buy GTA 6?",
      "Is a fourth cooler too many coolers?",
      "Should I mow, or does it look fine?",
      "Do I need a truck?",
    ],
    emptyError: "Ask an actual question. Ryan can\u2019t read minds. Ask anyone.",
    busyError:
      "Easy, tiger. Ryan does one bad idea at a time. Give him a minute.",
    copyError:
      "Couldn\u2019t copy. Ryan blames the browser. The browser blames Ryan.",
    copyLabel: "Copy advice",
    shareLabel: "Share advice",
    anotherLabel: "Another opinion",
    footerLine: "Ask, ignore, repeat.",
    disclaimer: `*For entertainment only. Ryan is not a professional anything. No wives were consulted, on purpose. ${SAVED}`,
    memoryKey: "ask-ryan-memory",
  },

  randi: {
    key: "randi",
    name: "Randi",
    path: "/randi",
    tagline: "She\u2019ll get to the bottom of it.",
    eyebrow: "A story, from Randi",
    lede: "Life is complicated. Randi\u2019s stories are longer. Ask her anything. She\u2019s already telling one about singing, the biscuit lady, or somebody at work.",
    statusIdle: "Stories available",
    statusThinking: "Randi is already talking",
    buttonBusy: "Here she goes\u2026",
    fine: "Free advice. Zero answers. One story. That\u2019s about it.*",
    adviceHead: "Your story, already in progress",
    thinkingKicker: "Randi, mid-sentence",
    opener: "Oh my gosh, okay, so",
    closer: "That\u2019s about it.",
    examplesSub: "It won\u2019t matter what you ask.",
    examples: [
      { icon: "\u{1F6CD}\uFE0F", text: "Should I buy it?" },
      { icon: "\u{1F3B6}", text: "How was choir?" },
      { icon: "\u{1F357}", text: "How was work today?" },
      { icon: "\u{1F64B}", text: "Can I ask you something quick?" },
    ],
    suggestions: [
      "Can I ask you a quick question?",
      "Yes or no?",
      "Did you get my text?",
      "Are you free Saturday?",
      "Is this a good idea?",
      "Do you have a minute?",
      "What time is it?",
      "Should I take the job?",
      "Which one do you like better?",
      "Can you just tell me yes or no?",
    ],
    emptyError: "Ask something. Anything. It truly will not matter.",
    busyError: "Hang on. Randi is still on the last story. Give her a minute.",
    copyError: "Couldn\u2019t copy. Randi will just tell it again.",
    copyLabel: "Copy story",
    shareLabel: "Share story",
    anotherLabel: "Another story",
    footerLine: "Ask, listen, keep listening.",
    disclaimer: `*For entertainment only. Said with love. Not affiliated with Chick-fil-A or any choir. ${SAVED}`,
    memoryKey: "ask-randi-memory",
  },
};
