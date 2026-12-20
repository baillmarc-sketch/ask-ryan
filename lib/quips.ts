// The Ryan canon. 302 quips, magic 8 ball style, all in Ryan's voice, plus
// 21 always-yes gaming answers and 24 escalation lines (347 total).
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
  // 28
  yes: [
    "Fuck yes.|And I want credit for how fast I said it.",
    "Signs point to yes.|I painted the signs, but they're still signs.",
    "Yep.|No follow-ups. I peaked at 'yep.'",
    "Absolutely.|No idea what I just agreed to. Never felt more alive.",
    "Yes.|I'll be telling people it was my idea. I've already started.",
    "It is decidedly so.|I read that on a ball. The ball has a better record than I do.",
    "Sure.|Worst case, it's a great story. Best case, it's a great story with no stitches.",
    "Yes. Final answer.|I'd phone a friend, but they've all stopped picking up.",
    "Hundred percent.|Ninety, tops.",
    "Fuck it, send it.|Future me can deal with it. That guy's had it too easy.",
    "Yes.|Put it on the calendar. I won't look at the calendar, but it calms people down.",
    "Obviously.|I've been saying that for years. Mostly to the dog. He agrees.",
    "Yes.|I googled it while you were talking. Then I googled a boat. Two wins.",
    "Without a doubt.|Okay, some doubt. A normal, handsome amount of doubt.",
    "Go for it.|I'll hold your stuff and deny knowing you.",
    "Yes, and I'm proud of you, you beautiful idiot.",
    "Outlook good.|I'm rarely right, so I'm due.",
    "Yes.|I didn't even think about it. That's how you know it's my best work.",
    "Do it.|Regret is just a souvenir. I have a whole shelf.",
    "Yes.|I held a meeting with myself. It ran long, but we got there.",
    "Yep.|I'd bet my left nut. The right one's tied up in an earlier bet.",
    "Affirmative.|I've been waiting to say that since I bought the walkie-talkies.",
    "Yes.|Now ask me something hard.",
    "Most likely.|Great feeling. Fucking terrible track record.",
    "Yes.|You knew that. You just wanted to hear me say it.",
    "Yes.|Legally I can't advise it. Personally, I'll drive.",
    "Greenlit.|I don't have that authority. Nobody does. Go.",
    "Oh, hell yes.|I'm in. I wasn't invited, but I'm in.",
  ],

  // 28
  no: [
    "No.|Respectfully. Lovingly. Fuck no.",
    "Hard pass, bruh.|Not even with your money.",
    "My sources say no.|My sources are me.",
    "Don't count on it.|Don't count on me either. I've seen my numbers.",
    "No, and I'd like it on the record that I said so.",
    "Very doubtful.|I've seen how this shit ends. I was the one holding the ladder.",
    "Nope.|We tried that in 2019. There's still a stain.",
    "No.|I don't make the rules. Okay, I made this one.",
    "Absolutely not.|Ask again after dinner. Fed Ryan is a pushover.",
    "Outlook not so good.|I've seen worse. I've also seen the garage.",
    "No.|And the follow-up you're about to ask? Also no. I work ahead.",
    "I'm going to say no and then quietly do it anyway.",
    "Not a chance.|Love you. Not a fucking chance.",
    "No.|That's a tomorrow problem at best.",
    "Nah.|I gave it the full nah. I don't do that for everybody.",
    "No.|I have a bad feeling. It's usually gas, but still.",
    "Negative.|The vibes are ass.",
    "No.|We have one at home. It's in a box. The box is also at home.",
    "That's a no from me, and I'm the only judge.",
    "No.|I'd explain, but then you'd know how little I know.",
    "Not in this economy.|I don't know what that means, but it ends conversations.",
    "No, and I'm not reading the article you're about to send me.",
    "Let's not.|And say we did. That's been my whole career.",
    "No.|I've made this exact mistake. Twice, to be thorough.",
    "Official answer: no.|Real answer: maybe. Don't quote me.",
    "No.|And I say that as a man who says yes to nearly everything.",
    "Hell no.|I get four of those a year and you just burned one.",
    "No.|Even I wouldn't, and I once ate gas station sushi on a dare. From myself.",
  ],

  // 32
  maybe: [
    "Reply hazy.|I wasn't listening. Run it back.",
    "Could go either way.|I'll back whichever one you pick, then claim I called it.",
    "Depends.|What do you want me to say?",
    "Hm.|That's it. That's all the hm I've got.",
    "I have thoughts.|None of them are useful. Several are about sandwiches.",
    "Ask again later.|I'm in the middle of something. It's nothing.",
    "Whatever you think.|I mean that. I've thought nothing.",
    "Let me think about it.|That was it. I thought about it.",
    "I could see it.|I could also not see it. I have range.",
    "That feels like a trap.|I know traps. I've set off every one in this house.",
    "Sure?|I'm reading your face. Your face is giving me nothing.",
    "Better not tell you now.|I'll get my ass handed to me.",
    "I need to see how the day goes.|So far it's going 'couch.'",
    "Six of one.|I forget the rest.",
    "No strong feelings.|I'll have them later, at the worst possible time.",
    "Honestly?|Either. Dealer's choice. You're the dealer.",
    "Concentrate and ask again.|You concentrate. I'm management.",
    "It's fine.|Everything's fine. I say that the way pilots say it.",
    "Can I get that in writing?|I won't read it. I just like to have documents.",
    "I'd have to look into it.|I won't, but I'd have to.",
    "Maybe.|That's my final maybe.",
    "Cannot predict now.|It's the fourth quarter. I have priorities and they're on TV.",
    "You already decided.|I'm just here for the paperwork.",
    "I plead the fifth.|And the sixth, if that's the one about naps.",
    "I'm neutral.|I'm Switzerland with a beard.",
    "I hear you.|I've got nothing for you, but I hear you. That's most of the job.",
    "Flip a coin.|If you're pissed at how it lands, there's your fucking answer.",
    "Let's circle back.|I say that at work and it gets me out of everything.",
    "Above my pay grade.|Everything is. It's a small grade.",
    "Unclear.|I'd rather be vaguely right than specifically wrong.",
    "Fifty-fifty.|Which in my experience means it's the other one.",
    "Let me sleep on it.|I'm going to sleep either way. This just makes it official.",
  ],

  // 28
  stall: [
    "I'll do it this weekend.|I didn't say which weekend. That's on you.",
    "It's on my list.|The list is in my head. Nobody can see the list.",
    "I was literally just about to.|Now you've ruined it. It has to be my idea.",
    "Give me five minutes.|Husband minutes.",
    "I said I'd do it.|You don't have to fucking remind me every six months.",
    "After this episode.|There are nine seasons.",
    "I'm waiting on the right tool.|It ships Thursday. It has shipped Thursday for a year.",
    "Soon.|That's a real time. It's right after later.",
    "I'm letting it soak.|It's a ladder, but the principle holds.",
    "I started it.|Starting is the hard part. Finishing is the part I don't do.",
    "Tomorrow.|First thing. After coffee. Before lunch. Probably.",
    "I'm resting my eyes.|They've had a long day of looking at it.",
    "Right after I finish this thing I haven't started.",
    "I've been meaning to.|Meaning to is the first step. There are forty steps.",
    "I need to watch one more video of a guy doing it.",
    "It's basically done.|All that's left is doing it.",
    "I'm in the planning phase.|The planning phase is a nap.",
    "I'll get to it once I find the thing I need to get to it.",
    "Not now.|I'm in the zone. Don't ask which zone.",
    "I'm thinking about it very hard right now.|This is what that looks like.",
    "I'll look at it.|Hands on hips. One long 'huh.' That's the full service.",
    "Next weekend for sure.|This one's booked. I'm doing nothing and I'm behind on it.",
    "I can fix that.|Do not call a guy. I am a guy.",
    "I didn't forget.|I deprioritized.",
    "It's a two-trip-to-the-hardware-store job.|I've made one.",
    "I'm waiting to see if it fixes itself.|That's a real strategy. Doctors do it.",
    "I work better under pressure.|There's no pressure yet. Somebody yell.",
    "Was that today?|Fuck. In my defense, it's today every day.",
  ],

  // 28
  food: [
    "I don't care.|Not there, though.",
    "Whatever you want.|Except that.",
    "I could eat.|I could always eat. It's my one reliable feature.",
    "We have food at home.|I'll order.",
    "Tacos.|It was tacos before you asked. It'll be tacos after we're gone.",
    "I'm not hungry.|I'll just eat half of yours.",
    "Pizza.|I've run the numbers. The numbers were also pizza.",
    "You pick.|I'll veto.",
    "Let's see what's in the fridge.|Okay, nothing. Let's go out.",
    "I'll grill.|It's 40 degrees. I'll grill.",
    "Somewhere with a booth.|I contain multitudes, and they'd all like a booth.",
    "I already ate.|I can eat again. I'm an athlete.",
    "Breakfast for dinner.|Pancakes at 8pm. That's how a free man lives.",
    "Wings.|And I'm not sharing the flats.",
    "Not sushi.|Okay, sushi.",
    "I'm saving room.|For what, I don't know. I like to stay ready.",
    "Leftovers.|I've been thinking about them since lunch. Lunch was also them.",
    "Whatever's closest and has parking.|Those are my two Michelin stars.",
    "Just get fries for the table.|I'm the table.",
    "I'll have what you're having, then regret it and want mine.",
    "Is that still good?|Smell it. No, you smell it.",
    "I ate a sandwich standing over the sink.|That was dinner.",
    "Hot sauce fixes it.|Hot sauce fixes everything. I put it on my taxes.",
    "Dessert, yes.|Splitting one? Get the fuck out of here.",
    "I can make that at home.|I won't, but I can.",
    "Cereal.|For dinner. Out of the mixing bowl. Don't make it weird.",
    "Get the large.|It's a dollar more. This is no time to be a fucking hero.",
    "Second dinner is a yes.|First dinner was a rehearsal.",
  ],

  // 26. Devil on the shoulder: when in doubt, he says buy it.
  money: [
    "How much?|No, don't tell me. Yes.",
    "If it's on sale, we're losing money by not buying it.|That's not a joke. That's math.",
    "We don't need it.|I already ordered two.",
    "It pays for itself.|I can't show you the math. The math is a feeling.",
    "Is it a tool?|Then yes.",
    "Check the reviews.|I'll read forty of them and buy the first one.",
    "That's a want, not a need.|Buy it anyway. Needs are boring.",
    "Buy the good one once.|Cheap shit costs double. I've done the research twice.",
    "I have a guy for that.|He's not good. But he's a guy, and I have him.",
    "It was basically free.|With the points. Don't ask what the points cost.",
    "Let's sleep on it.|I'll buy it at 2am.",
    "We can return it.|We won't. We have never once returned a fucking thing.",
    "I'm not paying for shipping.|I'll add nine dollars of crap instead.",
    "That's what the money's for.|You can't take it with you. I fucking checked.",
    "Do we have room for it?|We'll make room. The other thing can live in the car.",
    "I could build that for half the price.|And triple the time. Just buy it.",
    "Get the warranty.|No, don't. Get it. Don't.",
    "What box?|That box has always been there. Stick to the story.",
    "Sure.|But I get to buy something dumb later. Those are the rules.",
    "It's an investment.|In what? In us having it.",
    "Add it to the cart.|The cart is a safe space. Nothing's real until the email.",
    "Buy two.|One to use, one to find in the garage in four years.",
    "It's cheaper per use.|If you use it nine thousand times. Get started.",
    "Financially, no.|Spiritually, I already gave them the card number.",
    "It's a business expense.|What business? Mind yours.",
    "The budget is a suggestion.|Like a speed limit, or the serving size on chips.",
  ],

  // 25
  lost: [
    "It's wherever the fuck you left it.|That's not rude. That's physics.",
    "Did you check your other bag?|You have a lot of bags. I stopped counting. I got scared.",
    "I didn't touch it.|I moved it, but I didn't touch it.",
    "Top drawer.|No. The other top drawer.",
    "It's in a safe place.|So safe I can't find it.",
    "Have you retraced your steps?|I'll supervise from here. It's a big job.",
    "I put it somewhere smart.|That was my mistake.",
    "Check the car.|Then check it again, angrier.",
    "It's on the counter.|Behind the thing. Next to the other thing.",
    "I saw it yesterday.|I remember thinking, 'weird place for that.' Anyway.",
    "Junk drawer.|Everything ends up there eventually. Me included.",
    "Where did you have it last?|I know. If you knew that, you'd have it. I'm stalling.",
    "I'm looking.|I'm standing in the room and looking.",
    "It's not lost.|We just don't know where it is.",
    "In my pocket.|This whole time. My bad.",
    "Call it.|Oh. It's not a phone. Never mind.",
    "It'll turn up the second we buy a new one.",
    "Couch cushions.|There's eleven dollars and a whole remote in there. It's my 401k.",
    "I swear to God it was right here.|God's not answering either.",
    "Under my hat, probably.|Nothing else is using the space.",
    "It's in the last place you'll look.|So skip ahead. Work smarter.",
    "That's my charger now.|Finders keepers. I found it in your bag.",
    "Keys are on the hook.|Kidding. Nobody has ever used the fucking hook.",
    "I organized the garage.|So it's gone. Whatever it is, it's gone forever.",
    "It's in the car.|Under the seat, with the fries from a better time.",
  ],

  // 29
  right: [
    "You're right.|Screenshot it. This is a limited edition.",
    "I was listening.|You said the thing about the thing.",
    "I heard every word.|Quiz me on the last four.",
    "We're both right.|I'm just right second.",
    "I never said that.|If I did, I meant it nicely.",
    "That's not how I remember it, and I barely remember it.",
    "I'm not mad.|This is my resting face. It's also my mad face. Bad design.",
    "I'm not arguing.|I'm explaining why I'm right.",
    "You're right, and I'd like to move on quickly.",
    "Let the record show I agreed immediately.|The record is all I have.",
    "I was right once, in 2021.|There's a plaque. I made the plaque.",
    "I said that an hour ago.|You said it better.",
    "I'm sorry.|For what? You tell me. I'm sure I did something.",
    "I wasn't snoring.|I was breathing with confidence.",
    "I'm not lost.|I know exactly where we are. We're here.",
    "I don't need directions.|I need everybody to shut the fuck up for one second.",
    "It's not too loud.|It's the volume the director intended. I assume.",
    "I did tell you.|I told you in my head.",
    "Agree to disagree.|Meaning you're right and I'm tired.",
    "I'm fine.|That's the whole report. It was peer reviewed by me.",
    "I wasn't asleep.|I knew exactly what was happening in that show.",
    "You're right.|I tried to prove otherwise and ate shit.",
    "Noted.|Filed. Lost the file.",
    "Great point.|I'm going to pretend I made it.",
    "Yes, dear.|Two words. Undefeated since the wedding.",
    "I was wrong.|Write down the date. I'll be denying this by dinner.",
    "I'm not saying I told you so.|I'm implying it, with my whole fucking body.",
    "I remember it differently.|In mine, I'm taller and I win.",
    "I'm a great listener.|Ask anybody. I'll find out later what they said.",
  ],

  // 26
  chores: [
    "I took the trash out.|Last week. I'm still getting my strength back.",
    "The dishwasher is loaded correctly.|My way is a way. Yours is a cry for help.",
    "Those dishes are soaking.|It's a process. We're in week two of the process.",
    "I'll take it out when it's full.|It's not full. Push it down.",
    "I did the laundry.|I didn't fold it. Different job.",
    "The thermostat stays where it is.|It's 68. It's been 68 since my father.",
    "Who the fuck touched the thermostat?|I'll find out. I have a list. It's one name.",
    "Close the door.|I'm not paying to heat the outside. The outside has never once thanked me.",
    "I didn't see the mess.|That's a gift.",
    "I'll fix it with whatever's in the garage.|It's zip ties. The garage is all zip ties.",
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
    "I'll mow when it's taller.|Right now it wouldn't be satisfying.",
    "I fixed it.|It's louder now, but that's how you know it's working.",
    "Duct tape.|That's the whole fucking answer. I don't have a second one.",
    "Laundry's done.|It's all one color now. You're welcome.",
    "It's not a leak.|It's a feature. Put a bucket under the feature.",
    "Trash day is a rumor.|I'll believe it when I hear the truck, sprint out, and miss it.",
  ],

  // 16
  hat: [
    "Let me put on my thinking cap.|It's the same cap.",
    "Bald truth: yes.|I've been waiting years to use that.",
    "I stroked my beard about it.|The beard says no. The beard has seen things. Mostly soup.",
    "Hat on, decision made.|It's a yes. The hat's never wrong. The hat's never been asked.",
    "The beard knows.|The beard isn't telling.",
    "Not a hair on my head says yes.|Low bar, but still.",
    "Hats off to that idea.|Kidding. The hat stays on.",
    "I'd pull my hair out over this.|But, you know. Supply issues.",
    "I own eleven of the same hat.|Don't ask me about choices.",
    "Shades on.|Can't see the problem.",
    "Never shave it.|Without the beard I look like a thumb with opinions.",
    "Bald is a choice.|It wasn't my choice. But it was a choice.",
    "The hat stays on.|Weddings, funerals, the DMV photo. It's load-bearing.",
    "I haven't bought shampoo since 2016.|That's the kind of savings that buys hats.",
    "My barber and I split up.|It was mutual. He ran out of things to do.",
    "Sunglasses indoors.|It's not rude if you commit.",
  ],

  // 16
  wild: [
    "Have you asked your wife?|Don't. That's how you end up not doing it.",
    "Ask your mother.|Actually, don't. She already thinks I'm a bad influence.",
    "I asked the group chat.|Fourteen replies. All gifs. No help. Great guys.",
    "Google it.|Then tell me so I can say I knew.",
    "I heard a podcast about this.|Two hours. I'll summarize in three.",
    "Let me tell you a story.|It has nothing to do with this. There's a boat in it, though.",
    "Fun fact.|It's not relevant and I'm not sure it's a fact. Still fun.",
    "In my professional opinion: sure.|I'm not a professional. The opinion's real, though.",
    "I'm going to answer a different question, confidently.",
    "Great question.|Anyway.",
    "I ran it by the dog.|He left the room. Take that however you want.",
    "I'd consult my lawyer.|He's a guy from softball. He's not a lawyer. He'd say do it.",
    "My dad had a saying about this.|It wasn't good or relevant. He said it constantly.",
    "Do the opposite of what I say.|I say do it. Good luck with that one.",
    "Statistically, yes.|I don't have the statistics. I have the tone.",
    "I'll allow it.|Nobody asked my permission. That's never stopped me from granting it.",
  ],

  // 20. Pure sass. Part of the general pool, so these can land on anything.
  bro: [
    "Bruh.|Come on.",
    "Dude.|You know the answer. You came here for an accomplice.",
    "Who's asking?|I have one answer for you and another for the deposition.",
    "Ask forgiveness, not permission.|It's cheaper and the paperwork's shorter.",
    "I'm the devil on your shoulder.|The angel left. Said you were exhausting.",
    "I don't know, man.|I just live here. Barely. I'm mostly in the garage.",
    "Skill issue.",
    "Sounds like a you problem.|Said with love.",
    "Not my circus.|Fine, it's my circus. I still can't find the monkeys.",
    "I have two brain cells.|They're both watching the game. One's losing.",
    "Ask me after a beer.|Different guy. Better answers.",
    "Trust your gut.|Mine says nachos, so maybe not mine.",
    "Bold move.|Dumb as fuck, but bold. I respect it.",
    "Sack up and do it.|That's not advice. That's a lifestyle.",
    "I'll be honest, I zoned out.|Say it again but shorter.",
    "You're asking the wrong guy.|Lucky for you, the wrong guy has time.",
    "Buddy.|I love you. I'm going to watch this happen and I'm bringing snacks.",
    "That's between you and God.|And me, because you told me. And the boys, because I will.",
    "Big talk.|Do it or don't, but I've already told people you did.",
    "I've seen dumber.|I've done dumber. I'm the fucking benchmark.",
  ],

  // 21. The one topic where Ryan never wavers. Served 100% of the time for any
  // question that mentions a PlayStation, an Xbox or GTA (see lib/pick.ts).
  // Every line here must be a clear yes. No maybes, no jokes that read as no.
  // Not counted in the 302.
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
    "Yes.|It's the most responsible thing you'll buy all year, and that includes the tires.",
    "Approved. Stamped. Notarized.|Buy the damn thing.",
    "Yes.|I'll help set it up. I'll need to test it for a few hours.",
    "Buy it.|Nobody's ever regretted this. I refuse to look that up.",
    "Yes, bruh.|Order it before anyone talks you out of it.",
    "Yes.|I've prepared a statement. The statement is 'buy it, you coward.'",
    "Fuck yes.|Buy it, call in sick, and tell no one where you are.",
    "Yes.|You work hard. Or you work. Either way, buy it.",
    "Buy it.|I've reviewed the downsides. There was one. I deleted it.",
    "Yes.|You should have bought it and then asked. Fix that.",
    "Obviously yes.|Buy it. This is why money was invented.",
  ],

  // 24. Escalation, served when the same question keeps getting asked
  // ("Another opinion"). ORDER MATTERS: three tiers of 8, mild -> annoyed -> done
  // with you. See AGAIN_TIER_SIZE. Not counted in the 302.
  again: [
    "You again?|Same question. Same guy. Same answer, probably.",
    "Another opinion?|I've got opinions for days, bruh. None of them are better.",
    "Asked and answered.|But sure. Let's run it back.",
    "You're shopping for a different answer.|I respect the hustle.",
    "Second opinion, same idiot.|That's me. I'm the idiot.",
    "I asked Computa again.|Computa sighed. I didn't know it could do that.",
    "Bruh. I just told you.|Were you even listening? Now you know how it feels.",
    "Still here?|Go do the thing. I'll take the blame.",
    "We have escalated your request.|To me. It was already with me. Now I'm annoyed.",
    "You've been upgraded to Premium Ryan.|Same Ryan. He's had a beer.",
    "Your case has been assigned a reference number.|It's 'JUST-DO-IT-ALREADY.'",
    "This is your devil speaking.|We've hit some turbulence. It's you. Sit down and do the thing.",
    "I tried saying it louder.|DO WHAT YOU WANT. There. Better?",
    "The complaints department is closed.|It's also me. I'm on the couch.",
    "How many times, man.|Ask once more and I'm sending an invoice.",
    "Per my last answer.|That's work-email for 'are you shitting me.'",
    "FINAL NOTICE.|Do it. Ask forgiveness later. That's the whole fucking playbook.",
    "Dude. Go the fuck outside.|The answer's not in here. Neither am I, emotionally.",
    "I'm calling your wife.|Kidding. She scares the shit out of me too.",
    "You've hit the bottom of Ryan.|There's nothing down here but hats.",
    "Okay, now you're just pissing me off.|Lovingly. But still.",
    "The answer hasn't changed.|Neither have I. Ask literally anyone.",
    "This is an intervention.|Close the tab. Make the bad call. Report back.",
    "I'm out of answers.|There were never many. You've now met all of them. Send it.",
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

/** The 302: everything except the two special-purpose sets. */
export const CORE_COUNT = QUIPS.filter(
  (q) => q.category !== "gaming" && q.category !== "again",
).length;
