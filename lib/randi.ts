// Randi mode. Randi never answers the question. She is already in the middle
// of a story about choir or Chick-fil-A, and you have walked in on it.
//
// Editing rules:
// - "Headline|Kicker", one "|" per line, like lib/quips.ts.
// - Stories start mid-sentence ("...so", "...and", "...anyway").
// - Topics: choir, Chick-fil-A, or both. Nothing else.
// - Clean. No swearing (that is Ryan's side of the house). Affectionate.
// - Ids are `randi-NN` by position and are logged. Append only.
// - The last INTERRUPTED_COUNT lines are the ones where she half-notices the
//   question. Repeat askers get those more often. Keep them at the end of the
//   list, and bump the count if you add one.

import type { Quip } from "./quips";

export type RandiQuip = Omit<Quip, "category"> & { category: "randi" };

const STORIES: string[] = [
  // choir
  "...so the altos came in a full measure early.|Again. And Linda just looks at me. Like I'm the one holding the pencil.",
  "...and that's when the director said 'sopranos only.'|I'm a second soprano. That is still a soprano. I checked.",
  "...which is why we don't stand next to the tenors anymore.|One of them hums. Between songs. I can't prove which one.",
  "...so I said, I'll hold the folder, but I'm not turning pages.|That's a different job. There's a sign-up sheet for that.",
  "...and it turns out the robes were never dry cleaned.|Not once. Since 2009. I'm not saying anything. I'm just saying.",
  "...anyway, we hit the key change and half the room went with it.|The other half found God a different way.",
  "...so there we are, bar 32, and somebody's phone goes off.|It was 'Sweet Caroline.' Nobody claimed it. Everybody sang it.",
  "...and I told her, a descant is not a personality.|She took it well. She did not take it well.",
  "...so rehearsal runs long because of the Christmas medley.|It's nine songs. In what world is nine songs a medley.",
  "...and the accompanist just stops. Mid-phrase. Closes the lid.|We finished a cappella, out of fear.",
  "...which is how I ended up with the solo.|I didn't audition. The other girl got strep. I've been drinking tea since Tuesday.",
  "...so we line up by height and I'm in the back. Me.|I've been the same height since ninth grade. Somebody grew.",
  "...and he says 'from the top' like we have nowhere to be.|It was 9:40. I have a family. Well. I have a dog.",
  "...anyway, that's the last time I bring snacks for the whole section.|Somebody took four. I counted. Altos can count.",
  "...so the risers shift. Just a little. And nobody says a word.|We all just sang quieter. Like that helps.",
  "...and 'breathe from the diaphragm,' he says. Every week.|I am. This is the diaphragm. This is what it does.",
  // Chick-fil-A
  "...so I get to the window and they say 'my pleasure.'|And I said 'no, MY pleasure.' And then we both just sat there.",
  "...and that's when I realized it was Sunday.|In the parking lot. Blinker on. I sat there a minute.",
  "...so the drive-thru has two lanes now, and I picked wrong.|The other lane moved eleven cars. I counted them. I named a few.",
  "...anyway, he forgot the Chick-fil-A sauce.|I didn't go back. I'm not that person. I thought about it for two days.",
  "...and the young man with the iPad remembered my name.|I've been going there six years. My dentist doesn't know my name.",
  "...so I ordered the eight count and there were nine.|I didn't say anything. I ate it in the car like evidence.",
  "...which is why I only get the waffle fries well done now.|You can ask for that. Nobody tells you. I'm telling you.",
  "...so I'm behind a minivan ordering for a whole soccer team.|Fourteen lemonades. I turned the car off. I found peace.",
  "...and the lemonade was half and half, which, fine.|But I said sweet tea. I know what I said. I heard me say it.",
  "...anyway, they brought it out to the car in the rain.|With an umbrella. For the bag. I almost cried. I did cry.",
  "...so I had a coupon for a free sandwich, from the calendar.|It expired in March. He took it anyway. That's a ministry.",
  "...and that's the thing about the spicy deluxe.|It's not that spicy. But I respect that it's trying.",
  "...so I asked for extra pickles and he said 'how many?'|Nobody's ever asked me that. I panicked. I said twelve.",
  "...which is when the cow walked in. The mascot. At 7 a.m.|It waved at me. I waved back. We've both moved on.",
  "...and they were out of the cookies and cream milkshake.|I said that's fine. It was not fine. I got a fruit cup like a liar.",
  // both at once
  "...so after rehearsal the whole alto section goes to Chick-fil-A.|Fourteen of us. One booth. We harmonized the order. They clapped.",
  "...and I'm warming up in the drive-thru, like you do.|Window down. Full scales. The speaker said 'ma'am.'",
  "...anyway, we catered the spring concert with nugget trays.|There were none left for the basses. That's on the basses.",
  "...so I sang 'my pleasure' back to him, a third above.|He did not join in. It's fine. It was a lot.",
  // she half-notices the question (keep these last, see INTERRUPTED_COUNT)
  "Oh, good question. Hold that thought.|...so anyway, the nugget tray shows up and it's the wrong size.",
  "Wait, did you ask me something?|Sorry. Anyway. So the director moves me to the end of the row.",
  "Mm-hm. Mm-hm. Totally.|...which reminds me. Did I tell you what happened at the drive-thru Tuesday?",
  "I'll get to that. I will.|But first you need to know about the folder situation. In choir. It's a situation.",
  "Yes. No. Hang on.|...so the tenor, the one who hums, he shows up at MY Chick-fil-A.",
  "You asked that already. I think. I was talking.|...anyway, where was I. The robes.",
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
