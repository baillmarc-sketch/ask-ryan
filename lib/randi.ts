// Randi mode. Randi never answers the question. She is already in the middle
// of a story, and you have walked in on it.
//
// Who she is: she works at Chick-fil-A and sings in every choir that will have
// her. She has three subjects and only three:
//   1. Singing. Different places, different choirs. She just likes to sing.
//   2. The biscuit lady at Chick-fil-A, who she loves.
//   3. Complaining about customers and about her other coworkers.
//
// Editing rules:
// - "Headline|Kicker", one "|" per line, like lib/quips.ts.
// - Stories start mid-sentence ("...so", "...and", "...anyway").
// - Plain words. Short sentences. NO music or choir terms (no soprano, alto,
//   tenor, solo, descant, harmony, key, a cappella, rehearsal, director).
//   She says "sing", "choir", "the choir lady", "loud". That is the whole kit.
// - Clean. No swearing (that is Ryan's side of the house). Affectionate.
// - Do not end a line with her catch phrase. The site adds "That's about it."
//   after every story (see `closer` in lib/personas.ts).
// - Ids are `randi-NN` by position and are logged. Append only.
// - The last INTERRUPTED_COUNT lines are the ones where she half-notices the
//   question. Repeat askers get those more often. Keep them at the end of the
//   list, and bump the count if you add one.

import type { Quip } from "./quips";

export type RandiQuip = Omit<Quip, "category"> & { category: "randi" };

const STORIES: string[] = [
  // singing, different places and choirs
  "...so I sang at the nursing home on Thursday.|They clapped before I was done. I just kept going.",
  "...and that's the third choir I'm in now.|Church choir, the other church choir, and the one at the rec center.",
  "...so I sang at my cousin's wedding. Nobody asked me to.|I just stood up. People liked it. I think they liked it.",
  "...anyway, the Baptist choir sings louder than the Methodist one.|I'm in both. I don't tell them about each other.",
  "...so we sang at the mall, by the pretzel place.|Nobody stopped. One man stopped. He wanted the pretzel place.",
  "...and I sang the anthem at the ball game Saturday.|Little league. But still. They had a microphone and everything.",
  "...so the choir lady put me in the back row again.|I sing just as loud from the back. She knows that.",
  "...and I sing in the car on the way to work.|And at work. And on the way home. I sing a lot. I like singing.",
  "...so we're singing at the county fair this year.|Right next to the goats. Last year the goats were louder.",
  "...anyway, I tried out for the Christmas show at church.|I got 'crowd.' I'm singing anyway. They can't stop me.",
  "...so I sang at the gas station. Just a little.|The man said I had a nice voice. Then he said 'pump four.'",
  "...and the new choir is on Tuesdays, which is my other choir night.|So I go to one, then I drive real fast to the other one.",
  "...so I sang happy birthday at work and everybody stopped.|In a good way. I think in a good way.",
  // the biscuit lady
  "...so the biscuit lady saved me one this morning.|She didn't have to do that. She's the best one there.",
  "...and the biscuit lady gets there at four in the morning.|Four. Every day. Nobody else does that. I told her she's my favorite.",
  "...anyway, I love the biscuit lady.|She calls me 'baby.' She calls everybody 'baby.' But she means it with me.",
  "...so the biscuit lady was off today, and you could tell.|The biscuits were fine. They weren't hers, though.",
  "...and the biscuit lady hums while she works.|I asked her to join my choir. She said 'which one.' That's fair.",
  "...so I made the biscuit lady a card.|It wasn't her birthday. I just like her. She put it by the oven.",
  "...and the biscuit lady never complains. Not one time.|I complain all day. She just makes biscuits. I want to be like her.",
  "...so I told the biscuit lady I'm singing at the fair.|She said 'that's nice, baby.' She was busy. But she said it.",
  "...anyway, the biscuit lady gives me the ones that come out funny.|They taste the same. I've had a lot of them.",
  "...and if the biscuit lady ever quits, I'm quitting.|I told my manager that. He said 'okay.' I meant it though.",
  // customers
  "...so this man orders a number one and says 'what comes on it.'|It's on the board. It's a big board. It lights up.",
  "...and she wanted nuggets, but 'not the small ones.'|They're all the same size. I looked. I gave her the same ones.",
  "...so this lady asks for a burger. At Chick-fil-A.|I said we have chicken. She said 'that's all?' That's all.",
  "...and he got mad that we were closed Sunday.|It was Monday. He was still mad about it on Monday.",
  "...so a man asked for twelve sauces for one sandwich.|I gave him twelve. I'm not the sauce police. But twelve.",
  "...and this lady says 'my pleasure' back at me. Like it's funny.|It's not funny. I have to say it. I say it like forty times.",
  "...so the drive-thru man says he 'didn't want ice.' After.|After I made it. I made a new one. I said my pleasure.",
  // the other coworkers
  "...and the new boy on fries doesn't salt them.|I told him. I told him again. He says he 'forgets.' Every time.",
  "...so somebody took my drink out of the cooler in the back.|It had my name on it. In marker. I know who did it.",
  "...anyway, the girl at the window talks too much.|I can't even get a word in. And I have things to say.",
  "...so he got the Saturday off. I asked for that Saturday first.|I had choir. He had 'a thing.' What thing.",
  "...and nobody refills the lemonade but me.|I've watched. I stood there one time and just watched. Nobody.",
  // she half-notices the question (keep these last, see INTERRUPTED_COUNT)
  "Oh, good question. Hold on.|...so anyway, the biscuit lady comes in this morning.",
  "Wait, did you ask me something?|Sorry. Anyway. So I'm singing at the nursing home again.",
  "Mm-hm. Yeah. Mm-hm.|...that reminds me. This man at the drive-thru today.",
  "I'll tell you in a second.|First I have to tell you what the new boy did to the fries.",
  "Yes. No. Hang on.|...so I joined another choir.",
  "You asked me that already. I think. I was talking.|...anyway, where was I. The biscuit lady.",
];

const INTERRUPTED_COUNT = 6;

export const RANDI_QUIPS: RandiQuip[] = STORIES.map((line, i) => {
  const [title, sub = ""] = line.split("|");
  return {
    id: `randi-${String(i + 1).padStart(2, "0")}`,
    category: "randi",
    title,
    sub,
    text: sub ? `${title} ${sub}` : title,
  };
});

const INTERRUPTED = RANDI_QUIPS.slice(-INTERRUPTED_COUNT);
const STORY_ONLY = RANDI_QUIPS.slice(0, -INTERRUPTED_COUNT);

// The question is ignored on purpose. `round` is how many times this visitor
// has asked the same thing before: from the third ask on, she half-notices.
export function pickRandi(avoid: string[] = [], round = 0): RandiQuip {
  const pool =
    round >= 2 && Math.random() < 0.6
      ? INTERRUPTED
      : round === 0
        ? STORY_ONLY
        : RANDI_QUIPS;
  const fresh = pool.filter((q) => !avoid.includes(q.id));
  const from = fresh.length ? fresh : pool;
  return from[Math.floor(Math.random() * from.length)];
}
