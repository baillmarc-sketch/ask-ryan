// The Ryan canon. 250 quips plus 15 always-yes gaming answers, magic 8 ball style, all in Ryan's voice.
//
// Rules for editing:
// - Only APPEND to a category. Quip ids are `${category}-${index}` and are
//   stored in the questions log, so reordering or deleting breaks history.
// - To retire a quip, replace its text with a new one only if you are fine
//   with old log rows pointing at the new wording. Otherwise leave it.
// - Keep them short. If it does not fit on an 8 ball, it is too long.

export type Category =
  | "yes"
  | "no"
  | "maybe"
  | "stall"
  | "food"
  | "money"
  | "lost"
  | "right"
  | "chores"
  | "bread"
  | "hat"
  | "wild"
  | "gaming";

export type Quip = { id: string; category: Category; text: string };

const CANON: Record<Category, string[]> = {
  // 25
  yes: [
    "Yes. And I'd like credit for how fast I said it.",
    "Signs point to yes. So do I.",
    "Yep. Don't ask follow-ups.",
    "Absolutely. I have no idea what I just agreed to.",
    "Yes, but I'm going to act like it was my idea.",
    "It is decidedly so. I read that somewhere.",
    "Sure. What's the worst that could happen. Don't answer that.",
    "Yes. Final answer. I'm not phoning a friend.",
    "One hundred percent. Ninety, tops.",
    "Yeah, do it. I'll deal with it later.",
    "Yes. Put it on the calendar or it didn't happen.",
    "Obviously. I've been saying that for years.",
    "Yes. I looked it up while you were talking.",
    "Without a doubt. Okay, some doubt.",
    "Go for it. I'll hold your stuff.",
    "Yes, and I'm proud of you.",
    "Outlook good. Forecast says I'm right.",
    "Yes. That was easy. Next.",
    "Do it. Life's short and so is my attention span.",
    "Yes. I checked with myself and we agree.",
    "Yep. I'd bet the good olive oil on it.",
    "Affirmative. I've always wanted to say that.",
    "Yes. Now ask me something hard.",
    "Most likely. I've got a good feeling and a bad track record.",
    "Yes. You knew that. You just wanted to hear me say it.",
  ],

  // 25
  no: [
    "No. Respectfully. Lovingly. No.",
    "Hard pass.",
    "My sources say no. My sources are me.",
    "Don't count on it. Or on me, before coffee.",
    "No, and I'd like it noted I said so.",
    "Very doubtful. I've seen how this ends.",
    "Nope. We tried that in 2019.",
    "No. I don't make the rules. Okay, I made this one.",
    "Absolutely not. Ask me again after dinner.",
    "Outlook not so good. Kind of like the garage.",
    "No. And before you ask, also no.",
    "I'm going to say no and then quietly do it anyway.",
    "Not a chance. I love you. Not a chance.",
    "No. That's a tomorrow problem at best.",
    "Nah.",
    "No. I have a bad feeling. It's usually gas, but still.",
    "Negative. The vibes are off.",
    "No. We have one of those at home.",
    "That's a no from me, and I'm the only judge.",
    "No. I'd explain but I'd lose.",
    "Not in this economy.",
    "No, and I will not be reading the article you send me about it.",
    "Let's not. Said with love.",
    "No. Trust me. I've been wrong about this before, so I know.",
    "The answer is no. The real answer is maybe. The official answer is no.",
  ],

  // 30
  maybe: [
    "Reply hazy. I wasn't listening. Ask again.",
    "Could go either way. I'll back whichever one you pick.",
    "Depends. What do you want me to say?",
    "Hm.",
    "I have thoughts. None of them are useful.",
    "Ask again later. I'm in the middle of something. It's nothing.",
    "Whatever you think.",
    "Let me think about it. That was it. I thought about it.",
    "I could see it. I could also not see it.",
    "That feels like a trap.",
    "Sure? Is that the right answer?",
    "Better not tell you now. I'll get in trouble.",
    "I'm going to need to see how the day goes.",
    "Six of one. I forget the rest.",
    "I don't have strong feelings. I'll have them later, at the worst time.",
    "Honestly? Either. Dealer's choice. You're the dealer.",
    "Concentrate and ask again. I was looking at my phone.",
    "It's fine. Everything's fine.",
    "Can I get the question in writing?",
    "I'd have to look into it. I won't, but I'd have to.",
    "Maybe. That's my final maybe.",
    "Cannot predict now. Ask me when the game's over.",
    "You already decided. I'm just here for the paperwork.",
    "I plead the fifth.",
    "I'm neutral. I'm Switzerland with a beard.",
    "I hear you. I have no answer, but I hear you.",
    "Flip a coin. If you're mad at how it lands, there's your answer.",
    "Let's circle back. I say that at work and it gets me out of everything.",
    "That's above my pay grade.",
    "Unclear. I'd rather be vaguely right than specifically wrong.",
  ],

  // 25
  stall: [
    "I'll do it this weekend.",
    "It's on my list. The list is in my head. Nobody can see the list.",
    "I was just about to.",
    "Give me five minutes. Husband minutes.",
    "I said I'd do it. You don't have to remind me every six months.",
    "After this episode.",
    "I'm waiting on the right tool. It ships Thursday.",
    "Soon. Soon is a real time.",
    "I'm letting it soak.",
    "I started it. Starting is the hard part.",
    "Tomorrow. First thing. After coffee. Before lunch. Probably.",
    "I'm resting my eyes. I can still hear you.",
    "Right after I finish this thing I haven't started.",
    "I've been meaning to.",
    "I need to watch one more video about how to do it.",
    "It's basically done. In spirit.",
    "I'm in the planning phase.",
    "I'll get to it once I find the thing I need to get to it.",
    "Not now. I'm in the zone. Don't ask which zone.",
    "I'm thinking about it very hard right now. This is what that looks like.",
    "I'll look at it. Looking is not a commitment.",
    "Next weekend for sure. This one got away from me before it started.",
    "I can fix that. Don't call anyone.",
    "I didn't forget. I deprioritized.",
    "It's a two-trip-to-the-hardware-store job. I've made one.",
  ],

  // 25
  food: [
    "I don't care. Not there, though.",
    "Whatever you want. Except that.",
    "I could eat.",
    "We have food at home. I'll order.",
    "Tacos. The answer to this one is always tacos.",
    "I'm not hungry. I'll just have some of yours.",
    "Pizza. I've run the numbers.",
    "You pick. I'll veto.",
    "Let's just see what's in the fridge. Okay, let's go out.",
    "I'll grill. It's 40 degrees. I'll grill.",
    "Somewhere with a booth.",
    "I already ate. I can eat again.",
    "Breakfast for dinner. Nobody's ever been sad about it.",
    "The place with the good bread.",
    "Not sushi. Okay, sushi.",
    "I'm saving room. For what, I'll decide.",
    "Leftovers. I've been thinking about them since lunch.",
    "Whatever's closest and has parking.",
    "Just get fries for the table. I'm the table.",
    "I'll have what you're having, then regret it and want mine.",
    "Is that still good? Smell it. No, you smell it.",
    "I made a sandwich. I ate it standing up. It was dinner.",
    "Hot sauce fixes it.",
    "Dessert, yes. Split one, no.",
    "I can make that at home. I won't, but I can.",
  ],

  // 20
  money: [
    "How much? No, don't tell me. Yes.",
    "If it's on sale, we're losing money by not buying it.",
    "We don't need it. I already ordered two.",
    "It pays for itself. Don't ask me how.",
    "Is it a tool? Then yes.",
    "Check the reviews. I'll read forty of them and buy the first one.",
    "That's a want, not a need. Unless it's for me.",
    "Buy the good one once.",
    "I have a guy for that. I'll find his number.",
    "It was basically free. With the points.",
    "Let's sleep on it. I'll buy it at 2am.",
    "We can return it. We won't, but we can.",
    "I'm not paying for shipping. I'll add nine dollars of stuff instead.",
    "That's what the money's for.",
    "Do we have room for it? We'll make room. I'll move the other thing.",
    "I could build that for half the price and triple the time.",
    "Get the warranty. No, don't. Get it. Don't.",
    "What box? That box has always been there.",
    "Sure. But I get to buy something dumb later. Those are the rules.",
    "It's an investment. In what? In us having it.",
  ],

  // 20
  lost: [
    "It's wherever you left it.",
    "Did you check your other bag?",
    "I didn't touch it. I moved it, but I didn't touch it.",
    "Top drawer. No. The other top drawer.",
    "It's in a safe place. So safe I can't find it.",
    "Have you retraced your steps? I'll narrate.",
    "I put it somewhere smart. That was my mistake.",
    "Check the car.",
    "It's on the counter. Behind the thing. Next to the other thing.",
    "I saw it yesterday. That's all I've got.",
    "Probably the junk drawer. Everything ends up in the junk drawer.",
    "Where did you have it last? I know. I hate that question too.",
    "I'm looking. I'm standing in the room and looking.",
    "It's not lost. We just don't know where it is.",
    "In my pocket. This whole time. My bad.",
    "Call it. Oh. It's not a phone. Never mind.",
    "It'll turn up the second we buy a new one.",
    "Couch cushions. It's always the couch cushions.",
    "I swear it was right here.",
    "Under my hat, probably. A lot's going on under there.",
  ],

  // 25
  right: [
    "You're right. Screenshot this.",
    "I was listening. You said the thing about the thing.",
    "I heard every word. Quiz me on the last four.",
    "We're both right. I'm just right second.",
    "I never said that. If I did, I meant it nicely.",
    "That's not how I remember it, and I barely remember it.",
    "I'm not mad. This is just my face.",
    "I'm not arguing. I'm explaining why I'm right.",
    "You're right, and I'd like to move on quickly.",
    "Let the record show I agreed immediately.",
    "I was right once in 2021. I'm still riding that.",
    "I said that an hour ago. You said it better.",
    "I'm sorry. For what? You tell me. I'm sure it's something.",
    "I wasn't snoring. I was breathing with confidence.",
    "I'm not lost. I'm taking the scenic route.",
    "I don't need directions. I need everyone to be quiet for a second.",
    "It's not too loud. It's the correct volume.",
    "I did tell you. I told you in my head.",
    "Agree to disagree. Meaning you're right and I'm tired.",
    "I'm fine. That's the whole report.",
    "I wasn't asleep. I knew exactly what was happening in that show.",
    "You're right. I can't prove otherwise, and I tried.",
    "Noted. Filed. Lost the file.",
    "That's a great point. I'm going to pretend I made it.",
    "Yes, dear. Said sincerely. Mostly.",
  ],

  // 20
  chores: [
    "I took the trash out. Last week. It counts.",
    "The dishwasher is loaded correctly. My way is a way.",
    "Those dishes are soaking. It's a process.",
    "I'll take it out when it's full. It's not full. Push it down.",
    "I did the laundry. I didn't fold it. Those are different jobs.",
    "The thermostat stays where it is.",
    "Who touched the thermostat?",
    "Close the door. We're not heating the neighborhood.",
    "I didn't see the mess. That's a skill.",
    "I'll fix it with what's in the garage.",
    "It's not broken. It just does that now.",
    "The lawn is fine. It's a meadow. Meadows are in.",
    "I wiped the counter. With my hand. Onto the floor.",
    "I read the instructions. After.",
    "There were extra screws. That means I did it efficiently.",
    "That light's been out since March. We've adapted.",
    "I'll carry all the bags in one trip or die trying.",
    "That's a job for Saturday Ryan. He's very capable.",
    "It's clean enough for company we like.",
    "I vacuumed. You can tell by the lines. Look at the lines.",
  ],

  // 15
  bread: [
    "Let it rise. Applies to the dough and to this conversation.",
    "I can't talk right now. I'm braiding.",
    "The answer is challah. I didn't hear the question.",
    "Needs more time. Everything good does. Ask the dough.",
    "I'll bake on it. That's sleeping on it, but with results.",
    "Yes, and I'm making bread about it.",
    "Carbs are a yes. The rest we'll figure out.",
    "Don't open the oven. That's the advice. For everything.",
    "I measured with my heart. It'll be fine.",
    "Fresh loaf comes out in twenty. Ask me then. I'll be nicer.",
    "Six strands, no notes. What was the question?",
    "More sesame seeds. That's never been the wrong answer.",
    "Knead it out. Works on dough. Works on feelings.",
    "I'm covered in flour and can't be held responsible.",
    "Bread first. Decisions after.",
  ],

  // 10
  hat: [
    "Let me put on my thinking cap. It's the same cap.",
    "Bald truth: yes.",
    "I stroked my beard about it. The beard says no.",
    "Hat on, decision made. It's a yes.",
    "The beard knows. The beard isn't telling.",
    "Not a hair on my head says yes. Low bar, but still.",
    "Hats off to that idea. Kidding. The hat stays on.",
    "I'd pull my hair out over this, but, you know.",
    "I own eleven of the same hat. I'm the wrong guy to ask about choices.",
    "Sunglasses on. I can't see the problem.",
  ],

  // 10
  wild: [
    "Have you asked your wife? Kidding. I'm all you've got.",
    "Ask your mother. Wait. Don't. Ask me.",
    "I asked the group chat. They're no help either.",
    "Google it. Then tell me so I can say I knew.",
    "I heard a podcast about this. Two hours. I'll summarize in three.",
    "Let me tell you a story that has nothing to do with it.",
    "Fun fact. It's not relevant. Do you want it anyway?",
    "In my professional opinion, which I don't have: sure.",
    "I'm going to answer a different question, confidently.",
    "That's a great question. Anyway.",
  ],

  // 15. The one topic where Ryan never wavers. Served 100% of the time for any
  // question that mentions a PlayStation, an Xbox or GTA (see lib/pick.ts).
  // Every line here must be a clear yes. No maybes, no jokes that read as no.
  gaming: [
    "Yes. Buy it. This is the one thing I'm sure about.",
    "Buy it. Today. I'll clear the shelf.",
    "Absolutely. That's not a want. That's infrastructure.",
    "Yes. Get the extra controller too. For me.",
    "Do it. I've never been more certain, and I've been certain a lot.",
    "Yes. Easiest question I've had all day.",
    "Buy it. I already cleared it with myself.",
    "One hundred percent. No notes. Add to cart.",
    "Yes. It pays for itself in happiness. That's real math.",
    "Get it. Life's short. Load times are shorter now.",
    "Yes. Don't come over and play mine. Buy your own.",
    "Approved. Stamped. Notarized. Buy it.",
    "Yes. I'll help set it up. I'll need to test it for a few hours.",
    "Buy it. Nobody's ever regretted this. I refuse to look that up.",
    "Yes. Final answer. Order it before anyone talks you out of it.",
  ],
};

export const QUIPS: Quip[] = (Object.keys(CANON) as Category[]).flatMap(
  (category) =>
    CANON[category].map((text, i) => ({
      id: `${category}-${String(i + 1).padStart(2, "0")}`,
      category,
      text,
    })),
);

export const QUIPS_BY_CATEGORY = QUIPS.reduce(
  (acc, q) => {
    (acc[q.category] ||= []).push(q);
    return acc;
  },
  {} as Record<Category, Quip[]>,
);
