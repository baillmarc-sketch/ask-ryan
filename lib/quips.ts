// The Ryan canon. 250 quips, magic 8 ball style, all in Ryan's voice, plus
// 15 always-yes gaming answers and 24 escalation lines.
//
// Format: "Headline|Subline". The headline is the big serif line on the answer
// card, the subline is the smaller kicker under it. The subline is optional.
//
// Rules for editing:
// - Only APPEND to a category. Quip ids are `${category}-${index}` and are
//   stored in the questions log, so reordering or deleting breaks history.
// - Keep headlines short. If it does not fit on an 8 ball, it is too long.
// - "Bruh", never "bro". The site italicizes every "bruh" automatically
//   (see `withBruh` in components/AskRyan.tsx), so write it plain here.
// - Voice: the devil on your shoulder. Enabling, bro-y, and witty in a deadpan,
//   mock-pompous way (think comedian one-liners). Swearing is welcome, f-bombs
//   included, in roughly one line in twelve. Original jokes only: never lift a
//   real comedian's line.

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
  | "hat"
  | "wild"
  | "bro"
  | "gaming"
  | "again";

export type Quip = {
  id: string;
  category: Category;
  title: string;
  sub: string;
  /** Headline and subline joined. This is what gets logged and copied. */
  text: string;
};

/** Escalation lines per tier inside the `again` category. */
export const AGAIN_TIER_SIZE = 8;

const CANON: Record<Category, string[]> = {
  // 25
  yes: [
    "Fuck yes.|And I want credit for how fast I said it.",
    "Signs point to yes.|So do I.",
    "Yep.|No follow-ups. I peaked at 'yep.'",
    "Absolutely.|No idea what I just agreed to. Never felt more alive.",
    "Yes.|I'll be telling people it was my idea. I've already started.",
    "It is decidedly so.|I read that on a ball. The ball has a better record than I do.",
    "Sure.|What's the worst that could happen. Don't answer that.",
    "Yes. Final answer.|I'd phone a friend, but they've all stopped picking up.",
    "Hundred percent.|Ninety, tops.",
    "Fuck it, send it.|Future me can deal with it. That guy's had it too easy.",
    "Yes.|Put it on the calendar or it didn't happen.",
    "Obviously.|I've been saying that for years. Mostly to the dog. He agrees.",
    "Yes.|I googled it while you were talking. Then I googled a boat. Two wins.",
    "Without a doubt.|Okay, some doubt. A normal, handsome amount of doubt.",
    "Go for it.|I'll hold your stuff.",
    "Yes, and I'm proud of you, you beautiful idiot.",
    "Outlook good.|Forecast says I'm right.",
    "Yes.|That was easy. Next.",
    "Do it.|Life's short and so is my attention span.",
    "Yes.|I held a meeting with myself. It ran long, but we got there.",
    "Yep.|I'd bet my left nut on it.",
    "Affirmative.|Always wanted to say that.",
    "Yes.|Now ask me something hard.",
    "Most likely.|Great feeling. Fucking terrible track record.",
    "Yes.|You knew that. You just wanted to hear me say it.",
  ],

  // 25
  no: [
    "No.|Respectfully. Lovingly. Fuck no.",
    "Hard pass, bruh.|Not even with your money.",
    "My sources say no.|My sources are me.",
    "Don't count on it.|Or on me, before coffee.",
    "No, and I'd like it on the record that I said so.",
    "Very doubtful.|I've seen how this shit ends.",
    "Nope.|We tried that in 2019. There's still a stain.",
    "No.|I don't make the rules. Okay, I made this one.",
    "Absolutely not.|Ask me again after dinner.",
    "Outlook not so good.|Kind of like the garage.",
    "No.|And before you ask, also no.",
    "I'm going to say no and then quietly do it anyway.",
    "Not a chance.|Love you. Not a fucking chance.",
    "No.|That's a tomorrow problem at best.",
    "Nah.",
    "No.|I have a bad feeling. It's usually gas, but still.",
    "Negative.|The vibes are ass.",
    "No.|We have one at home. It's in a box. The box is also at home.",
    "That's a no from me, and I'm the only judge.",
    "No.|I'd explain, but then you'd know how little I know.",
    "Not in this economy.|Not in the next one either.",
    "No, and I'm not reading the article you're about to send me.",
    "Let's not.|Said with love.",
    "No.|Trust me. I've screwed this up before, so I know.",
    "Official answer: no.|Real answer: maybe. Don't quote me.",
  ],

  // 30
  maybe: [
    "Reply hazy.|I wasn't listening. Run it back.",
    "Could go either way.|I'll back whichever one you pick.",
    "Depends.|What do you want me to say?",
    "Hm.|That's it. That's all the hm I've got.",
    "I have thoughts.|None of them are useful. Several are about sandwiches.",
    "Ask again later.|I'm in the middle of something. It's nothing.",
    "Whatever you think.|I mean that. I've thought nothing.",
    "Let me think about it.|That was it. I thought about it.",
    "I could see it.|I could also not see it.",
    "That feels like a trap.|I'm not stepping in it.",
    "Sure?|Is that the right answer?",
    "Better not tell you now.|I'll get my ass handed to me.",
    "I need to see how the day goes.|So far it's going 'couch.'",
    "Six of one.|I forget the rest.",
    "No strong feelings.|I'll have them later, at the worst possible time.",
    "Honestly?|Either. Dealer's choice. You're the dealer.",
    "Concentrate and ask again.|I was on my phone.",
    "It's fine.|Everything's fine. I say that the way pilots say it.",
    "Can I get the question in writing?",
    "I'd have to look into it.|I won't, but I'd have to.",
    "Maybe.|That's my final maybe.",
    "Cannot predict now.|Ask me when the game's over.",
    "You already decided.|I'm just here for the paperwork.",
    "I plead the fifth.|And the sixth, if that's the one about naps.",
    "I'm neutral.|I'm Switzerland with a beard.",
    "I hear you.|I've got nothing, but I hear you.",
    "Flip a coin.|If you're pissed at how it lands, there's your fucking answer.",
    "Let's circle back.|I say that at work and it gets me out of everything.",
    "Above my pay grade, chief.",
    "Unclear.|I'd rather be vaguely right than specifically wrong.",
  ],

  // 25
  stall: [
    "I'll do it this weekend.|I didn't say which weekend. That's on you.",
    "It's on my list.|The list is in my head. Nobody can see the list.",
    "I was literally just about to.|Now you've ruined it. It has to be my idea.",
    "Give me five minutes.|Husband minutes.",
    "I said I'd do it.|You don't have to fucking remind me every six months.",
    "After this episode.|There are nine seasons.",
    "I'm waiting on the right tool.|It ships Thursday.",
    "Soon.|Soon is a real time.",
    "I'm letting it soak.|It's a ladder, but the principle holds.",
    "I started it.|Starting is the hard part.",
    "Tomorrow.|First thing. After coffee. Before lunch. Probably.",
    "I'm resting my eyes.|I can still hear you.",
    "Right after I finish this thing I haven't started.",
    "I've been meaning to.|Meaning to is the first step. There are forty steps.",
    "I need to watch one more video of a guy doing it.",
    "It's basically done.|In spirit.",
    "I'm in the planning phase.|The planning phase is a nap.",
    "I'll get to it once I find the thing I need to get to it.",
    "Not now.|I'm in the zone. Don't ask which zone.",
    "I'm thinking about it very hard right now.|This is what that looks like.",
    "I'll look at it.|Looking is not a commitment.",
    "Next weekend for sure.|This one's already shot.",
    "I can fix that.|Do not call a guy. I am a guy.",
    "I didn't forget.|I deprioritized.",
    "It's a two-trip-to-the-hardware-store job.|I've made one.",
  ],

  // 25
  food: [
    "I don't care.|Not there, though.",
    "Whatever you want.|Except that.",
    "I could eat.|I could always eat. It's my one reliable feature.",
    "We have food at home.|I'll order.",
    "Tacos.|It's always tacos. Why do we keep asking.",
    "I'm not hungry.|I'll just eat half of yours.",
    "Pizza.|I've run the numbers. The numbers were also pizza.",
    "You pick.|I'll veto.",
    "Let's see what's in the fridge.|Okay, nothing. Let's go out.",
    "I'll grill.|It's 40 degrees. I'll grill.",
    "Somewhere with a booth.|I contain multitudes, and they'd all like a booth.",
    "I already ate.|I can eat again. I'm an athlete.",
    "Breakfast for dinner.|Nobody's ever been sad about it.",
    "Wings.|And I'm not sharing the flats.",
    "Not sushi.|Okay, sushi.",
    "I'm saving room.|For what, I'll decide.",
    "Leftovers.|I've been thinking about them since lunch.",
    "Whatever's closest and has parking.",
    "Just get fries for the table.|I'm the table.",
    "I'll have what you're having, then regret it and want mine.",
    "Is that still good?|Smell it. No, you smell it.",
    "I ate a sandwich standing over the sink.|That was dinner.",
    "Hot sauce fixes it.|Hot sauce fixes everything. I put it on my taxes.",
    "Dessert, yes.|Splitting one? Get the fuck out of here.",
    "I can make that at home.|I won't, but I can.",
  ],

  // 20. Devil on the shoulder: when in doubt, he says buy it.
  money: [
    "How much?|No, don't tell me. Yes.",
    "If it's on sale, we're losing money by not buying it.|That's not a joke. That's math.",
    "We don't need it.|I already ordered two.",
    "It pays for itself.|I can't show you the math. The math is a feeling.",
    "Is it a tool?|Then yes.",
    "Check the reviews.|I'll read forty of them and buy the first one.",
    "That's a want, not a need.|Buy it anyway. Needs are boring.",
    "Buy the good one once.|Cheap shit costs double. I've done the research twice.",
    "I have a guy for that.|I'll find his number.",
    "It was basically free.|With the points.",
    "Let's sleep on it.|I'll buy it at 2am.",
    "We can return it.|We won't. We have never once returned a fucking thing.",
    "I'm not paying for shipping.|I'll add nine dollars of crap instead.",
    "That's what the money's for.|You can't take it with you. I fucking checked.",
    "Do we have room for it?|We'll make room. I'll move the other thing.",
    "I could build that for half the price.|And triple the time. Just buy it.",
    "Get the warranty.|No, don't. Get it. Don't.",
    "What box?|That box has always been there. Stick to the story.",
    "Sure.|But I get to buy something dumb later. Those are the rules.",
    "It's an investment.|In what? In us having it.",
  ],

  // 20
  lost: [
    "It's wherever the fuck you left it.|That's not rude. That's physics.",
    "Did you check your other bag?|You have a lot of bags. I stopped counting. I got scared.",
    "I didn't touch it.|I moved it, but I didn't touch it.",
    "Top drawer.|No. The other top drawer.",
    "It's in a safe place.|So safe I can't find it.",
    "Have you retraced your steps?|I'll narrate.",
    "I put it somewhere smart.|That was my mistake.",
    "Check the car.|Then check it again, angrier.",
    "It's on the counter.|Behind the thing. Next to the other thing.",
    "I saw it yesterday.|That's all I've got.",
    "Junk drawer.|Everything ends up in the junk drawer.",
    "Where did you have it last?|I know. I hate that question too.",
    "I'm looking.|I'm standing in the room and looking.",
    "It's not lost.|We just don't know where it is.",
    "In my pocket.|This whole time. My bad.",
    "Call it.|Oh. It's not a phone. Never mind.",
    "It'll turn up the second we buy a new one.",
    "Couch cushions.|It's always the damn couch cushions.",
    "I swear to God it was right here.|God's not answering either.",
    "Under my hat, probably.|A lot's going on under there.",
  ],

  // 25
  right: [
    "You're right.|Screenshot this.",
    "I was listening.|You said the thing about the thing.",
    "I heard every word.|Quiz me on the last four.",
    "We're both right.|I'm just right second.",
    "I never said that.|If I did, I meant it nicely.",
    "That's not how I remember it, and I barely remember it.",
    "I'm not mad.|This is just my face.",
    "I'm not arguing.|I'm explaining why I'm right.",
    "You're right, and I'd like to move on quickly.",
    "Let the record show I agreed immediately.",
    "I was right once, in 2021.|There's a plaque. I made the plaque.",
    "I said that an hour ago.|You said it better.",
    "I'm sorry.|For what? You tell me. I'm sure I did something.",
    "I wasn't snoring.|I was breathing with confidence.",
    "I'm not lost.|I'm taking the scenic route.",
    "I don't need directions.|I need everybody to shut the fuck up for one second.",
    "It's not too loud.|It's the correct volume.",
    "I did tell you.|I told you in my head.",
    "Agree to disagree.|Meaning you're right and I'm tired.",
    "I'm fine.|That's the whole report. It was peer reviewed by me.",
    "I wasn't asleep.|I knew exactly what was happening in that show.",
    "You're right.|I tried to prove otherwise and ate shit.",
    "Noted.|Filed. Lost the file.",
    "Great point.|I'm going to pretend I made it.",
    "Yes, dear.|Said sincerely. Mostly.",
  ],

  // 20
  chores: [
    "I took the trash out.|Last week. It counts.",
    "The dishwasher is loaded correctly.|My way is a way. Yours is a cry for help.",
    "Those dishes are soaking.|It's a process.",
    "I'll take it out when it's full.|It's not full. Push it down.",
    "I did the laundry.|I didn't fold it. Different job.",
    "The thermostat stays where it is.|It's 68. It's been 68 since my father.",
    "Who the fuck touched the thermostat?|I'll find out. I have a list. It's one name.",
    "Close the door.|We're not heating the neighborhood.",
    "I didn't see the mess.|That's a gift.",
    "I'll fix it with whatever's in the garage.",
    "It's not broken.|It just does that now. Don't fucking touch it.",
    "The lawn's fine.|It's a meadow. Meadows are in.",
    "I wiped the counter.|With my hand. Onto the floor.",
    "I read the instructions.|After.",
    "There were extra screws.|That means I did it efficiently.",
    "That light's been out since March.|We've adapted.",
    "I'll carry every bag in one trip.|Or die trying. Tell my story.",
    "That's a job for Saturday Ryan.|That guy's a beast.",
    "It's clean enough for company we like.",
    "I vacuumed.|Look at the lines. Look at those damn lines.",
  ],

  // 10
  hat: [
    "Let me put on my thinking cap.|It's the same cap.",
    "Bald truth: yes.|I've been waiting years to use that.",
    "I stroked my beard about it.|The beard says no.",
    "Hat on, decision made.|It's a yes.",
    "The beard knows.|The beard isn't telling.",
    "Not a hair on my head says yes.|Low bar, but still.",
    "Hats off to that idea.|Kidding. The hat stays on.",
    "I'd pull my hair out over this.|But, you know. Supply issues.",
    "I own eleven of the same hat.|Don't ask me about choices.",
    "Shades on.|Can't see the problem.",
  ],

  // 10
  wild: [
    "Have you asked your wife?|Don't. That's how you end up not doing it.",
    "Ask your mother.|Wait. Don't. Ask me.",
    "I asked the group chat.|Fourteen replies. All gifs. No help. Great guys.",
    "Google it.|Then tell me so I can say I knew.",
    "I heard a podcast about this.|Two hours. I'll summarize in three.",
    "Let me tell you a story.|It has nothing to do with this. There's a boat in it, though.",
    "Fun fact.|It's not relevant. You want it anyway?",
    "In my professional opinion: sure.|I'm not a professional. The opinion's real, though.",
    "I'm going to answer a different question, confidently.",
    "Great question.|Anyway.",
  ],

  // 15. Pure sass. Part of the general pool, so these can land on anything.
  bro: [
    "Bruh.|Come on.",
    "Dude.|You know the answer. Don't make me say it.",
    "Who's asking?|Because the answer changes.",
    "Ask forgiveness, not permission.|It's cheaper and the paperwork's shorter.",
    "I'm the devil on your shoulder.|The angel left. Said you were exhausting.",
    "I don't know, man.|I just live here. Barely. I'm mostly in the garage.",
    "Skill issue.",
    "Sounds like a you problem.|Said with love.",
    "Not my circus.|Okay, it's my circus. Still no clue.",
    "I have two brain cells.|They're both watching the game. One's losing.",
    "Ask me after a beer.|Different guy. Better answers.",
    "Trust your gut.|Mine says nachos, so maybe not mine.",
    "Bold move.|Dumb as fuck, but bold. I respect it.",
    "Sack up and do it.|That's not advice. That's a lifestyle.",
    "I'll be honest, I zoned out.|Say it again but shorter.",
  ],

  // 15. The one topic where Ryan never wavers. Served 100% of the time for any
  // question that mentions a PlayStation, an Xbox or GTA (see lib/pick.ts).
  // Every line here must be a clear yes. No maybes, no jokes that read as no.
  // Not counted in the 250.
  gaming: [
    "Fuck yes.|Buy it. This is the one thing I'm sure about.",
    "Buy it.|Today. I'll clear the shelf.",
    "Absolutely.|That's not a want. That's infrastructure.",
    "Yes.|Get the extra controller too. For me.",
    "Do it.|I've never been more certain, and I'm certain a lot.",
    "Yes.|Easiest fucking question I've had all day.",
    "Buy it.|I already cleared it with the boys.",
    "Hundred percent.|No notes. Add to cart.",
    "Yes.|It pays for itself in happiness. That's real math. I checked with a guy.",
    "Get it.|Life's short. Load times are shorter now.",
    "Yes.|Don't come over and play mine. Buy your own.",
    "Approved. Stamped. Notarized.|Buy the damn thing.",
    "Yes.|I'll help set it up. I'll need to test it for a few hours.",
    "Buy it.|Nobody's ever regretted this. I refuse to look that up.",
    "Yes, bruh.|Order it before anyone talks you out of it.",
  ],

  // 24. Escalation, served when the same question keeps getting asked
  // ("Another opinion"). ORDER MATTERS: three tiers of 8, mild -> annoyed -> done
  // with you. See AGAIN_TIER_SIZE. Not counted in the 250.
  again: [
    "You again?|Same question. Same guy. Same answer, probably.",
    "Another opinion?|I've got opinions for days, bruh. None of them are better.",
    "Asked and answered.|But sure. Let's run it back.",
    "You're shopping for a different answer.|I respect the hustle.",
    "Second opinion, same idiot.|That's me. I'm the idiot.",
    "Computa says: still no clue.|I say: do it anyway.",
    "Bruh. I just told you.|Were you even listening? Now you know how it feels.",
    "Still here?|Go do the thing. I'll take the blame.",
    "We have escalated your request.|To me. It was already with me. Now I'm annoyed.",
    "You've been upgraded to Premium Ryan.|Same Ryan. He's had a beer.",
    "Your case has been assigned a reference number.|It's 'JUST-DO-IT-ALREADY.'",
    "This is the devil on your shoulder speaking.|Stop asking. Start doing.",
    "I tried saying it louder.|DO WHAT YOU WANT. There. Better?",
    "The complaints department is closed.|It's also me. I'm on the couch.",
    "How many times, man.|Ask once more and I'm sending an invoice.",
    "An ancient artifact has been unearthed.|It's this question. Bury it.",
    "FINAL NOTICE.|Do it. Ask forgiveness later. That's the whole fucking playbook.",
    "Dude. Go the fuck outside.|The answer's not in here. Neither am I, emotionally.",
    "I'm calling your wife.|Kidding. She scares the shit out of me too.",
    "You've hit the bottom of Ryan.|There's nothing down here but hats.",
    "Okay, now you're just pissing me off.|Lovingly. But still.",
    "The answer hasn't changed.|Neither have I. Ask literally anyone.",
    "This is an intervention.|Close the tab. Make the bad call. Report back.",
    "I'm out of answers.|I've got one left and it's 'send it.'",
  ],
};

export const QUIPS: Quip[] = (Object.keys(CANON) as Category[]).flatMap(
  (category) =>
    CANON[category].map((line, i) => {
      const [title, sub = ""] = line.split("|");
      return {
        id: `${category}-${String(i + 1).padStart(2, "0")}`,
        category,
        title,
        sub,
        text: sub ? `${title} ${sub}` : title,
      };
    }),
);

export const QUIPS_BY_CATEGORY = QUIPS.reduce(
  (acc, q) => {
    (acc[q.category] ||= []).push(q);
    return acc;
  },
  {} as Record<Category, Quip[]>,
);

/** The 250: everything except the two special-purpose sets. */
export const CORE_COUNT = QUIPS.filter(
  (q) => q.category !== "gaming" && q.category !== "again",
).length;
