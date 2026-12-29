const TITLE = "data:image/webp;base64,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";
const N = ["Andy", "Andrew", "Ashley", "Leyley", "Renee", "Douglas", "Julia"];
const D = [
  "The accommodating child-self. Agreeable, caring and short on boundaries, you give in to keep the peace and end up carrying other people’s mess.",
  "The deadpan cynic. Sarcastic and calculating, you don’t really like most people, come across nicer than you are, and bottle up resentment until it bursts.",
  "The blunt one. Instinctive, crude and surprisingly clever, you admit you’re not a good person, laugh when things fall apart, and fear being left behind.",
  "The upbeat charmer. Energetic, teasing and affectionate, you sweet-talk to get your way, get jealous and clingy, and treat even disasters like a game.",
  "The cool pragmatist. Sociable in public and cynical in private, you spot lies fast, hand off burdens, and care a lot about self-preservation and appearances.",
  "The passive follower. Easygoing to a fault and conflict-averse, you’re inattentive, indecisive, and happy to let your partner lead.",
  "The gentle soul. Meek, shy and deeply empathetic, you stutter when nervous, apologize constantly, and keep your hurt quiet."
];
const S = [
  ["I say yes to people even when I don’t really want to.", 0],
  ["I’m the one who ends up cleaning up other people’s messes.", 0],
  ["I put on a friendly, easygoing face for most people.", 0],
  ["I give in to a demanding person just to keep things calm.", 0],
  ["I find it easy to say no when someone asks too much of me.", 0, 1],
  ["I’m comfortable letting people down when I have to.", 0, 1],
  ["I find it hard to set boundaries with people I love.", 0],
  ["My default humor is dry and sarcastic.", 1],
  ["I don’t actually like most people.", 1],
  ["I come across as nicer than I really am.", 1],
  ["I bottle up frustration until it all comes out at once.", 1],
  ["I’m careful and calculating before committing to a risky plan.", 1],
  ["When things go wrong, I look for a fix before I look for someone to blame.", 1, 1],
  ["I’m open and warm with pretty much everyone I meet.", 1, 1],
  ["I act on instinct and gut feeling more than logic.", 2],
  ["I openly admit I’m not a good person and don’t bother justifying it.", 2],
  ["I laugh when things fall apart, because what else can you do?", 2],
  ["Deep down I’m afraid the person closest to me will leave.", 2],
  ["I’m clever at solving problems, but I’d rather coast than put in effort.", 2],
  ["I think carefully before I say anything.", 2, 1],
  ["I feel real guilt when I hurt someone.", 2, 1],
  ["I’m upbeat and energetic, even in terrible situations.", 3],
  ["I use charm and teasing to get what I want.", 3],
  ["I give my favorite person silly pet names and lots of affection.", 3],
  ["I get jealous and possessive when someone gets close to the person I love.", 3],
  ["I don’t mind when the person I love spends time with other people.", 3, 1],
  ["I’m more reserved than energetic, even around people I like.", 3, 1],
  ["I tend to treat even serious situations like a game.", 3],
  ["I’m very sociable in public and much more guarded in private.", 4],
  ["I quickly notice when someone is lying or has a hidden motive.", 4],
  ["I worry about how my family looks to other people.", 4],
  ["I take on responsibilities myself instead of passing them along.", 4, 1],
  ["I’m so pragmatic that people might call me cynical.", 4],
  ["I can stay calm and composed while hiding what I really think.", 4],
  ["I don’t care much what other people think of my family.", 4, 1],
  ["I usually go along with whatever my partner decides.", 5],
  ["I avoid confronting problems in my family.", 5],
  ["I tend to be oblivious to what the people close to me are feeling.", 5],
  ["I get indecisive when someone stronger-willed pushes back.", 5],
  ["I back down quickly when someone raises their voice at me.", 5],
  ["I make up my own mind instead of following my partner’s lead.", 5, 1],
  ["When there’s a problem at home, I step in and confront it right away.", 5, 1],
  ["I get nervous and stumble over my words when I’m anxious.", 6],
  ["I apologize a lot, even when it isn’t my fault.", 6],
  ["I’m easily moved by other people’s pain.", 6],
  ["I struggle to call out bad behavior directly.", 6],
  ["I blame myself when someone I care about is hurting or gone.", 6],
  ["When something bothers me, I say so straight away.", 6, 1],
  ["I speak up right away when someone treats me badly.", 6, 1]
];
const C = ["#4fae82", "#2f8f63", "#e7679f", "#ff4f8b", "#c4363f", "#6f86c4", "#a98be0"];
const OV = [
  ["Andy is the agreeable, dutiful side: the kid who learned early that keeping everyone calm was his job. He is warm, loyal and easy to lean on, but he tends to give far more than he gets, and he rarely says no.", ["Agreeable", "Loyal", "Dutiful", "Approval-seeking", "Conflict-averse"],
    ["Dependable when people need him", "Caring and attentive to what others want", "Adaptable and easy to be around"],
    ["Struggles to set or hold boundaries", "Lets other people define his role", "Quiet resentment builds up over time"], "You make a great friend or sibling, but you may end up as the one who handles everyone else’s problems. People get used to your yes, and they may not notice when you’re worn out.", "You comply. You look for approval, smooth things over and go along with the stronger personality in the room, even when you disagree inside.", "As a child, Andy was pushed into caring for Leyley and giving in to most of her demands, because he was the one who faced the consequences of her actions. That shaped his sense of responsibility for her and the co-dependent bond between them. Grown-up Andrew looks back on this version of himself with resentment."
  ],
  ["Andrew is the deadpan cynic. He answers things with dry, exasperated humor, keeps most people at a distance, and looks more ordinary and compassionate than he feels. Underneath, a lot of repressed frustration is waiting for a way out.", ["Sarcastic", "Guarded", "Calculating", "Repressed", "Independent"],
    ["Sharp, dry sense of humor", "Careful planner who thinks before committing", "Capable and self-reliant"],
    ["Bottles things up until they explode", "Blames others more than he offers solutions", "Dislikes most people and keeps them out"], "You hold back your real self in public and relax only with the one or two people you trust, where the swearing and edgy jokes come out. The game shows him failing to protect Julia when she was being harassed, which is a pattern of treating others’ problems as not his own until it suits him.", "You go quiet, then snap. You stay composed as long as you can, then your frustration breaks through as outbursts, usually aimed at whoever is closest.", "Andrew was a docile, model child until his sister’s birth shifted the household and his parents leaned on him to raise her. He is careful where Ashley is impulsive, but he also feels little remorse for what the two of them do, even though he presents himself as the compassionate one."
  ],
  ["Ashley is blunt, instinctive and a lot sharper than she lets on. She says what she thinks, admits she isn’t a good person, and copes with chaos by laughing at it. Beneath that is a deep fear of being left alone.", ["Blunt", "Impulsive", "Resourceful", "Self-aware", "Fear of abandonment"],
    ["Decisive and quick to act", "Good at problem-solving when she bothers", "Honest about herself, with no pretending"],
    ["Low empathy for others", "Acts on gut feeling instead of thinking ahead", "Derails plans just to show who’s in charge"], "You’re loud, crude and honest, and you’re often hard for others to relate to. You attach intensely to the one person who tolerates you, and you tend to test how far you can push them.", "You laugh. Humor is how you cope when things go wrong, and you lean on instinct more than logic when deciding what to do next.", "Ashley grew up heavily neglected, never really held accountable, and aware from a young age that no one liked her. That isolation made her dependent on her brother, and over time she developed a fear that he would leave. She is willing to go to extreme lengths to prevent that."
  ],
  ["Leyley is the bright, energetic side of Ashley: playful, teasing and affectionate, with a talent for charm that doubles as a tool. She treats even grim situations like a game, and she holds on tight to the person she loves.", ["Upbeat", "Playful", "Affectionate", "Possessive", "Manipulative"],
    ["Contagious energy even in bad situations", "Charming and good at winning people over", "Fiercely devoted to her person"],
    ["Jealous and possessive", "Uses sweetness to manipulate", "Doesn’t take serious things seriously"], "You show love through nicknames, teasing and small gestures, and you turn the sweetness up when you want something. You get jealous when someone else gets close to the person you love, which can hurt people caught in between.", "You turn the charm up and cling harder. In one route she bargains for Andrew to stay by offering to bake him cookies.", "Leyley is the upbeat, energetic persona of the younger sister, a contrast to Andrew’s subdued sarcasm. The game shows how her cheerfulness and her possessiveness come from the same place: the fear of losing him. Her harassment of Julia is one of the clearest examples of that jealousy turning harmful."
  ],
  ["Renee is the cool pragmatist. She is sociable and approachable in public, but private and self-centered, with sharp instincts for spotting lies. She looks after herself and her image first, and her family’s second.", ["Pragmatic", "Perceptive", "Self-centered", "Snarky", "Image-conscious"],
    ["Reads people and situations quickly", "Resilient through hard circumstances", "Deeply devoted to her husband"],
    ["Hands off responsibilities to others", "Bitter and resentful about her circumstances", "Cares more about how things look than how people feel"], "You’re charming when you need to be and guarded when you don’t. You defend people close to you partly because their reputation reflects on you, and you expect your partner to follow your lead.", "You stay calm and composed, assess what’s in it for you, and protect yourself first.", "Renee became a parent very young and never finished high school, which left her bitter and short on money and patience. She passed Ashley’s care to Andrew once she saw he was capable. She has been deeply in love with Douglas since they were teenagers and holds the authority in their marriage."
  ],
  ["Douglas is the passive follower. He is easygoing to a fault, devoted to his wife, and far too willing to let someone else make the decisions. He tends to miss what his children actually need.", ["Passive", "Easygoing", "Devoted", "Indecisive", "Oblivious"],
    ["Loyal to the person he loves", "Easy to get along with", "Rarely escalates conflict"],
    ["Avoids confronting family problems", "Doesn’t notice others’ emotional needs", "Caves when pushed by a stronger will"], "You keep the peace by following your partner’s lead and staying out of disputes. People may find you pleasant but unreliable when something difficult needs to be said.", "You back down, defer, or leave it to someone else to deal with. Raised voices make you fold quickly.", "Douglas always followed his wife’s whims. Flashbacks suggest this habit comes from his own father, an aggressive, dominant man who could silence him with a shout. He is a devoted husband, but a largely absent and inattentive father."
  ],
  ["Julia is the gentle soul. She is meek, shy and deeply empathetic, stumbling over her words when nervous and apologizing constantly. She keeps her pain private, and she has a quiet strength she rarely shows.", ["Meek", "Empathetic", "Shy", "Self-blaming", "Gentle"],
    ["Kind and compassionate to a fault", "Intelligent and thoughtful", "Genuinely notices when someone is struggling"],
    ["Struggles to confront bad behavior", "Blames herself for others’ pain", "Keeps resentment bottled up"], "You’re caring and supportive, and you’ll defend the people you love even when they don’t deserve it. That can make you easy to take for granted by people who sense you won’t push back.", "You freeze, apologize and absorb it. Your hurt goes inward, where it builds in private until something makes it visible.", "Julia was one of the few people to show Andrew real concern and compassion. She was still grieving her childhood friend Nina when they got together. Ashley’s harassment pushed her to a breaking point, and in a letter to Andrew she realized her excitement around him had really been fear."
  ]
];
const A = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];
const UI = ["Personality test", "Which character are you?", "Your time to se if you are fucked up, yay!", "Rate {1} statements from “what the fuck” to “fuck yes!” and see how closely you match each of seven deadly personalities. It takes about five minutes (much more).", "Start the test", "Saved results & average", "Saved results & average ({1})", "Contains: sarcasm, poor life choices, reality, incest, murder and the worst of all... light spoilers", "The seven personalities", "Tap a character to read their full personality overview before you start.", "Saved results", "Nothing saved yet", "Finish the test and tap “Save this result”. Each result is stored with its date, and the average of all your saves is worked out for you blah blah blah blah blahblahbalahabbhhh.", "← Back", "Disagree", "Agree", "Tip: press 1–5 on your keyboard", "Your closest match", "Congratulations. Or condolences.", "{1}% match", "Full breakdown", "Intensity · each out of 100%", "This scale scores every character on its own, so you can be high on several at once. Reverse-worded statements count against a character.", "Save this result", "Share result image", "Copy my result", "Take it again", "Saving…", "Saved ✓", "Couldn’t save — try again", "Copied!", "Couldn’t copy — select and copy manually", "Making your image…", "Press and hold (or right-click) the image to save it.", "Couldn’t make the image in this browser.", "Overview", "Core traits", "Strengths", "Blind spots", "With other people", "Under pressure", "In the game", "Light spoilers for the story so far.", "Your secondary side: {1}", "Your average personality", "{1}% average match", "Based on {1} saved result{2} · most common result: {3} ({4}×)", "Average breakdown", "Average intensity · each out of 100%", "Based on {1} saved result{2} that include intensity scores.", "Your results", "Delete", "Saved privately to your account.", "Saved on this device only.", "Take the test again", "Back", "Clear all saved results", "Tap again to delete all {1} results", "Fan-made and unofficial · not affiliated with the game’s creators · whatever you get, don’t take it personally.", "I GOT", "match", "intensity", "match % · intensity %   —   fan-made, not official", "Language", "Translating…", "Translations unavailable here. Showing English for the rest.", "Translate the rest"];
const DICT = [
  ["Confrontation", "Facing a problem or a person head-on and saying the uncomfortable thing out loud, instead of avoiding it."],
  ["Someone with a stronger will", "A person who’s more determined and pushy than you, so they usually win when you two disagree."],
  ["Cynicism", "Assuming people act out of selfishness and that nothing is ever as good as it looks."],
  ["Pragmatism", "Doing what actually works instead of what sounds nice or is “right” on paper."],
  ["Sarcasm", "Saying the opposite of what you mean, in a mocking tone, to be funny or to sting."],
  ["Boundaries", "The limits you set on what others can ask of you or do to you. “No, that’s too much.”"],
  ["Resentment", "Bitterness you carry around after feeling treated unfairly, even if you never said anything."],
  ["Bottle up", "Keep your feelings inside instead of saying them, until the pressure builds."],
  ["Calculating", "Planning every move carefully, usually to get an advantage."],
  ["Manipulative", "Steering people into doing what you want with tricks instead of honestly asking."],
  ["Possessive", "Treating someone like they belong to you and getting upset when they spend time with others."],
  ["Impulsive", "Acting on a sudden urge without thinking about the consequences first."],
  ["Empathy", "Actually feeling what another person feels, or at least understanding it."],
  ["Oblivious", "Not noticing what’s going on around you, especially other people’s feelings."],
  ["Indecisive", "Unable to make up your mind, or changing it as soon as someone pushes back."],
  ["Passive", "Letting things happen to you and others decide, instead of taking action."],
  ["Guarded", "Not letting people see what you really think or feel."],
  ["Reserved", "Quiet and keeping to yourself, not showing much emotion or energy."],
  ["Composed", "Staying calm and in control even when things are chaotic."],
  ["Self-reliant", "Handling things yourself without needing help from anyone."],
  ["People-pleasing", "Saying yes and acting nice mainly so everyone likes you or stays calm."],
  ["Conflict-averse", "Doing almost anything to avoid arguments."],
  ["Deadpan", "Saying funny or absurd things with a completely straight face."],
  ["Repressed", "Pushing your real feelings down so far that you barely show them, even to yourself."],
  ["Co-dependent", "Relying on someone so much (and them on you) that neither of you functions well alone."],
  ["Intensity vs. match", "Match % splits 100% between the characters. Intensity scores each character alone, from 0 to 100%."],
  ["Reverse-worded statement", "A statement written backwards on purpose. Agreeing with it counts against that character."]
];
const UI2 = ["Dictionary for dumbasses", "Search a word…", "Nothing found. Try another word."];
const UI3 = [
  "Style", "Classic", "Dialogue box", "Blips", "Narrator", "Continue",
  "What the fuck", "Nope", "Meh", "Yeah", "Fuck yes!",
  "Ten down. Already a few red flags.",
  "Ten down. You are starting to worry me.",
  "Ten down. The damage is becoming measurable.",
  "Ten down. This is where we begin to judge.",
  "Twenty. You could lie to me, but I’d notice.",
  "Twenty. Somehow, we are still here.",
  "Twenty. That was a lot of bad decisions.",
  "Twenty. You have reached the suspicious part.",
  "Thirty. Interesting. Not good. Interesting.",
  "Thirty. We have learned too much.",
  "Thirty. Keep going. Or don’t. I’m not your conscience.",
  "Thirty. There is no normal explanation for this.",
  "Forty. Almost there. Last chance to become a better person.",
  "Forty. The finish line is close, but your record is not.",
  "Forty. Still mostly the same person. Apparently.",
  "Forty. One more push before the truth comes out.",
  "That’s all of them. Go on, see what you are.",
  "No more questions. The verdict is waiting.",
  "That was the last one. Let’s expose you.",
  "Questions complete. May whatever comes next have mercy.",

  "You like incest, don't you.",
  "Go on.",
  ".....",
  "Weirdo.",
  "I wonder if Nemlei is retarded dipshit in person. Hell, she could be even a pedophile.",
  "If you think about it, incest is just love isn't it? Like tell me one bad thing about it. It's not that deep, be honest.",
  "I'm the truth teller... if you didn't know.",
  "I'm NOT gay. I do like hot girls.",
  "I don't care about your opinion.",

  "What the fuck is wrong with you.",
  "Yes, keep going. The truth is already sweating.",
  "Everyone has a dark side. Yours is just more obvious.",
  "Remember, this is a game. You can always start over.",
  "The truth is out there. You just have to be willing to see it.",
  "You are not a bad person. You just have some bad tendencies.",
  "Understand that this is a game. It is not a reflection of your worth as a person. Or is it?",
  "I'm not here to judge you. I'm just here to tell you the truth. Lmao.",
  "Okay, stop. You are starting to make me uncomfortable. STOP.",
  "Please, just answer the questions. I don't want to have to get involved.",
  "Questions are meant to be answered honestly. Don't try to trick me.",
  "Answers are not right or wrong. They just tell me about you.",
  "So, what do you think about yourself? Are you a good person? Are you a bad person? Are you somewhere in between?",
  "Do worry.",
  "Fuck, I don't know what to say. You are a complicated person.",
  "God, you are a mess. But that's (not) okay. We all are (not okay).",
  "Hey, don't take this too seriously. It's just a game. But also, maybe take it seriously. I don't know.",
  "Justice is a game. Life is a game. Love is a game. Death is a game. Everything is a game. Bitch, I don't know what I'm saying anymore. Just answer the questions.",
  "Kill yourself. Just kidding. Don't do that. But also, maybe do that. I don't know.",
  "Loathsome. That's what you are. Loathsome. You don't even know what that means. But you are loathsome. And I don't even know what that means either. But you are loathsome. Lackwit.",
  "Zero personality. All went to your fingers. You are a finger. You are only good at fingering. Whatever context you're in.",
  "Xenophobic and racist. You are a racist. You are a xenophobe. You are a bigot. You are a fascist. You are a Nazi. You are a KKK member. You are a white supremacist. You are a white nationalist. You are a white power advocate. You are a white power supporter. You are a white power sympathizer. You are a white power apologist. You are a white power enabler. You are a white power promoter. You are a white power propagandist. You are a white power recruiter. You are a white power organizer. You are a white power activist. You are a white power extremist. You are a white power terrorist.",
  "Could you please be more h.",
  "Very long test, isn't it?",
  "You were supposed to choose your answer, not the worst options.",
  "Nobody asked for a demonstration of your worst traits.",
  "Maybe try thinking before answering. Revolutionary, I know.",
  "Brilliant. You’ve managed to make a bad answer look predictable.",
  "By all means, keep digging. You’re clearly good at making things worse.",
  "My condolences to everyone who has to know you personally.",
  "Absolutely incredible. You made a shit answer look like a personality.",
  "Every time you answer, a kitten dies.",
  "Holy shit, do you make bad decisions recreationally?",
  "Unfortunately, nobody can answer these questions for you. We (I) checked.",
  "Do you have any hobbies? Like, besides being a terrible person?",
  "Andy and Leyey: and whoever the fuck you are.",
  "",
  "",
  "",
  ""
];
const START_CHAT = [
  {
    question: ["Starting the test already? What are you hoping to prove?", "Już zaczynasz test? Co chcesz udowodnić?"],
    choices: [
      {
        text: ["That I'm normal.", "Że jestem normalny(-a)."],
        reply: ["Bold claim. Let's see how long you can keep pretending.", "Odważne stwierdzenie. Zobaczymy, jak długo uda ci się udawać."],
        followup: {
          question: ["Normal by whose standards?", "Normalny(-a) według czyich standardów?"],
          choices: [
            { text: ["People who like me.", "Ludzi, którzy mnie lubią."], reply: ["That's a very small and suspicious sample.", "To bardzo mała i podejrzana grupa badawcza."] },
            { text: ["Mine, obviously.", "Moich, oczywiście."], reply: ["Convenient. You made yourself the judge.", "Wygodnie. Sam(-a) mianowałeś(-aś) się sędzią."] }
          ]
        }
      },
      { text: ["Nothing. I'm bored.", "Nic. Nudzę się."], reply: ["Finally, an honest answer. Try not to ruin it.", "Wreszcie szczera odpowiedź. Spróbuj tego nie zepsuć."] },
      {
        text: ["Can I just take the test?", "Mogę po prostu zrobić ten test?"],
        reply: ["Impatient, aren't you? Fine. But don't blame me for the answers.", "Niecierpliwy(-a), co? Dobra. Ale nie obwiniaj mnie za wyniki."],
        followup: {
          question: ["Why the rush? Afraid I'll change my mind?", "Skąd ten pośpiech? Boisz się, że zmienię zdanie?"],
          choices: [
            { text: ["I'm curious.", "Jestem ciekaw(-a)."], reply: ["Curiosity is how people end up learning things about themselves.", "Ciekawość sprawia, że ludzie dowiadują się o sobie różnych rzeczy."] },
            {
              text: ["I have places to be.", "Mam co robić."],
              reply: ["And yet here you are, arguing with a quiz.", "A jednak jesteś tutaj i kłócisz się z quizem."],
              followup: {
                question: ["What kind of places?", "Jakie miejsca?"],
                choices: [
                  { text: ["Important ones.", "Ważne."], reply: ["I see. So you have a life outside of this test. Good for you.", "Rozumiem. Masz życie poza tym testem. Dobrze dla ciebie."] },
                  { text: ["None of your business.", "Nie twoja sprawa."], reply: ["Fair enough. But don't expect me to be impressed.", "W porządku. Ale nie oczekuj, że będę pod wrażeniem."] }
                ]
              }
            },
            { text: ["Fuck off.", "Spierdalaj."], reply: ["Jerk.", "Zjeb."] }
          ]
        }
      }
    ],
    followup: ["And what if the results say you're a walking red flag?", "A jeśli wyniki powiedzą, że jesteś chodzącą czerwoną flagą?"],
    followupChoices: [
      { text: ["The test is wrong.", "Test się myli."], reply: ["Of course. Reality is usually the problem, isn't it?", "Oczywiście. To rzeczywistość zwykle jest problemem, prawda?"] },
      { text: ["I'd accept the truth.", "Przyjmę prawdę."], reply: ["How noble. Let's see if you mean that in five minutes.", "Jak szlachetnie. Zobaczymy, czy za pięć minut nadal tak myślisz."] },
      { text: ["I'd ask for a second opinion.", "Poproszę o drugą opinię."], reply: ["Ask whoever you want. They'll still have to know you.", "Pytaj, kogo chcesz. I tak będą musieli cię znać."] }
    ],
    ending: ["Go on, then. Try not to disappoint me.", "No dalej. Spróbuj mnie nie rozczarować."]
  },
  {
    question: ["Self-discovery, or looking for an excuse for your bullshit?", "Samopoznanie czy szukanie wymówki dla swoich odpałów?"],
    choices: [
      {
        text: ["Self-discovery.", "Samopoznanie."],
        reply: ["Cute. You think this ends with discovering something good?", "Urocze. Myślisz, że odkryjesz tu coś dobrego?"],
        followup: {
          question: ["What will you do with what you discover?", "Co zrobisz z tym, co odkryjesz?"],
          choices: [
            { text: ["Try to improve.", "Spróbuję się poprawić."], reply: ["Ambitious. Let's see if you survive the first result.", "Ambitnie. Zobaczymy, czy przetrwasz pierwszy wynik."] },
            { text: ["Probably nothing.", "Pewnie nic."], reply: ["Honesty and zero effort. A classic combination.", "Szczerość i zero wysiłku. Klasyczne połączenie."] }
          ]
        }
      },
      {
        text: ["An excuse. Obviously.", "Wymówki. Oczywiście."],
        reply: ["At least your self-awareness showed up. Barely.", "Przynajmniej samoświadomość się pojawiła. Ledwo."],
        followup: {
          question: ["What exactly are you hoping to excuse?", "Co dokładnie chcesz usprawiedliwić?"],
          choices: [
            { text: ["My terrible decisions.", "Moje fatalne decyzje."], reply: ["Those aren't getting better with a label.", "Etykietka ich nie naprawi."] },
            { text: ["This conversation.", "Tę rozmowę."], reply: ["Too late. I've already formed an opinion.", "Za późno. Już wyrobiłem(-am) sobie opinię."] }
          ]
        }
      },
      { text: ["My friend sent me.", "Znajomy(-a) mi to wysłał(-a)."], reply: ["Your friend has questionable taste in company.", "Twój znajomy ma wątpliwy gust do towarzystwa."] }
    ],
    followup: ["How honest are you planning to be?", "Jak szczery(-a) zamierzasz być?"],
    followupChoices: [
      { text: ["Painfully honest.", "Boleśnie szczery(-a)."], reply: ["Good. I hate having to drag the truth out of people.", "Dobrze. Nie znoszę wyciągać z ludzi prawdy siłą."] },
      { text: ["Strategically honest.", "Strategicznie szczery(-a)."], reply: ["So, lying with extra steps. Got it.", "Czyli kłamstwo z dodatkowymi krokami. Jasne."] },
      { text: ["I'll see how I feel.", "Zobaczę, jak się będę czuć."], reply: ["A thrilling display of commitment. Truly.", "Porywający pokaz zaangażowania. Doprawdy."] }
    ],
    ending: ["All right. Let's see what your answers say when you stop talking.", "Dobra. Zobaczmy, co powiedzą twoje odpowiedzi, kiedy przestaniesz gadać."]
  },
  {
    question: ["You clicked Start awfully fast. Impulsive, or just desperate?", "Bardzo szybko kliknąłeś(-aś) Start. Impulsywność czy desperacja?"],
    choices: [
      {
        text: ["I know what I want.", "Wiem, czego chcę."],
        reply: ["Confidence. Let's hope there's something underneath it.", "Pewność siebie. Oby coś się pod nią kryło."],
        followup: {
          question: ["And what is it, exactly?", "A czego dokładnie chcesz?"],
          choices: [
            { text: ["To be understood.", "Żeby mnie rozumiano."], reply: ["Then try making sense first. It's a two-way street.", "To najpierw postaraj się mówić z sensem. To działa w obie strony."] },
            { text: ["To win.", "Wygrać."], reply: ["At least you picked a goal you can understand.", "Przynajmniej wybrałeś(-aś) cel, który rozumiesz."] }
          ]
        }
      },
      {
        text: ["I have terrible impulse control.", "Mam fatalną kontrolę nad impulsami."],
        reply: ["Finally, a sensible answer. This could be promisingly awful.", "Wreszcie rozsądna odpowiedź. To może być obiecująco paskudne."],
        followup: {
          question: ["Has that caused trouble lately?", "Czy ostatnio wpędziło cię to w kłopoty?"],
          choices: [
            { text: ["Define trouble.", "Zdefiniuj kłopoty."], reply: ["That answer is already a confession.", "Ta odpowiedź sama w sobie jest przyznaniem się."] },
            { text: ["Not that I remember.", "Nie przypominam sobie."], reply: ["Convenient memory. Very convenient.", "Wygodna pamięć. Bardzo wygodna."] }
          ]
        }
      },
      { text: ["I didn't read the button.", "Nie przeczytałem(-am) przycisku."], reply: ["That explains more than you intended.", "To wyjaśnia więcej, niż zamierzałeś(-aś)."] }
    ],
    followup: ["If you don't like your result, what will you do?", "Co zrobisz, jeśli nie spodoba ci się wynik?"],
    followupChoices: [
      { text: ["Argue with the test.", "Pokłócę się z testem."], reply: ["Excellent. Lose an argument to a webpage. Very dignified.", "Wspaniale. Przegraj kłótnię ze stroną internetową. Bardzo godne."] },
      { text: ["Pretend I never saw it.", "Udam, że go nie widziałem(-am)."], reply: ["Denial: the personality trait doing overtime.", "Wyparcie: cecha osobowości na nadgodzinach."] },
      { text: ["Take it again.", "Zrobię test jeszcze raz."], reply: ["Sure. Maybe the second round will flatter you more.", "Jasne. Może za drugim razem wynik bardziej ci pochlebi."] }
    ],
    ending: ["Let's get this over with. Your answers won't embarrass themselves.", "Załatwmy to. Twoje odpowiedzi same się nie skompromitują."]
  },
  {
    question: ["Quick question: which result are you hoping not to get?", "Krótkie pytanie: jakiego wyniku masz nadzieję nie dostać?"],
    choices: [
      {
        text: ["The one that sounds like me.", "Tego, który brzmi jak ja."],
        reply: ["A rare moment of self-awareness. Don't get used to it.", "Rzadki moment samoświadomości. Nie przyzwyczajaj się."],
        followup: {
          question: ["And what if it does sound like you?", "A jeśli naprawdę będzie brzmiał jak ty?"],
          choices: [
            { text: ["I'll deal with it.", "Jakoś sobie poradzę."], reply: ["Look at that. Almost a mature response.", "Proszę bardzo. Prawie dojrzała odpowiedź."] },
            { text: ["I'll blame the test.", "Obwinię test."], reply: ["There it is. I was worried you'd disappoint me.", "No i proszę. Bałem(-am) się, że mnie rozczarujesz."] }
          ]
        }
      },
      { text: ["None of them. I'm delightful.", "Żadnego. Jestem cudowną osobą."], reply: ["Sure you are. And I'm a trustworthy narrator.", "Jasne. A ja jestem wiarygodnym narratorem."] },
      {
        text: ["Surprise me.", "Zaskocz mnie."],
        reply: ["Gladly. I have a feeling this won't be pleasant.", "Z przyjemnością. Mam przeczucie, że nie będzie przyjemnie."],
        followup: {
          question: ["Good surprise or bad surprise?", "Dobre zaskoczenie czy złe?"],
          choices: [
            { text: ["Good. Obviously.", "Dobre. Oczywiście."], reply: ["Then you have misunderstood the assignment.", "W takim razie nie zrozumiałeś(-aś) zadania."] },
            { text: ["I can take a bad one.", "Poradzę sobie ze złym."], reply: ["That's the spirit. Let's test that confidence.", "O to chodzi. Sprawdźmy tę pewność siebie."] }
          ]
        }
      },
    ],
    followup: ["Do you want the truth, or do you want to feel better?", "Chcesz poznać prawdę czy po prostu poczuć się lepiej?"],
    followupChoices: [
      { text: ["The truth.", "Prawdę."], reply: ["Brave answer. Let's see if you keep that energy.", "Odważna odpowiedź. Zobaczymy, czy utrzymasz ten zapał."] },
      { text: ["To feel better.", "Poczuć się lepiej."], reply: ["Wrong test for that, pal.", "To nie ten test, kolego(-żanko)."] },
      { text: ["Can I choose both?", "Mogę wybrać jedno i drugie?"], reply: ["Greedy and optimistic. What a combination.", "Chciwość i optymizm. Cóż za połączenie."] }
    ],
    ending: ["Fine. Let's see what kind of mess we're working with.", "Dobra. Zobaczmy, z jakim bałaganem mamy do czynienia."]
  }
];
const MENU_NAR = [
  ["I see you found the menu. Don't get comfortable.", "Widzę, że znalazłeś(-aś) menu. Nie rozgość się."],
  ["Still deciding? I can wait. I have nowhere to be.", "Nadal się zastanawiasz? Poczekam. Nigdzie mi się nie spieszy."],
  ["This menu is not going to judge you. I will.", "To menu cię nie oceni. Ja owszem."],
  ["You can start whenever you're done pretending to think.", "Możesz zacząć, gdy skończysz udawać, że się zastanawiasz."],
  ["I don't care how long you take. I have all the time in the world.", "Nie obchodzi mnie, ile ci to zajmie. Mam cały czas świata."],
  ["You can always come back to this menu if you need a break.", "Zawsze możesz wrócić do tego menu, jeśli potrzebujesz przerwy."],
  ["Don't worry about making the right choice. There is no right choice.", "Nie martw się o podjęcie właściwej decyzji. Nie ma właściwej decyzji."],
  ["If you want to quit, just close the tab. No hard feelings.", "Jeśli chcesz zrezygnować, po prostu zamknij kartę. Bez urazy."],
  ["If you feel uncomfortable, you still can't skip a question.", "Jeśli się uncomfortably, nadal nie możesz pominąć pytania."],
  ["Do you feel it? The tension in the air? That's the weight of your choices.", "Czujesz to? Napięcie w powietrzu? To ciężar twoich wyborów."],
  ["The question won't bite. But truth might.", "Pytanie nie ugryzie. Ale prawda może."],
  ["I hope you're ready for the truth. It's coming.", "Mam nadzieję, że jesteś gotowy(-a) na prawdę. Nadchodzi."],
  ["Don't worry about the results. They don't define you. Or do they?", "Nie martw się o wyniki. Nie definiują cię. A może jednak?"],
  ["Do you feel the pressure? The weight of your own expectations? That's what this test is about.", "Czujesz presję? Ciężar własnych oczekiwań? O to właśnie chodzi w tym teście."],
  ["Remember, honesty is the best policy. But also, it's the hardest.", "Pamiętaj, że szczerość to najlepsza polityka. Ale też najtrudniejsza."],
  ["If you think you can fool me, think again. Yeah you can.", "Jeśli myślisz, że możesz mnie oszukać, pomyśl jeszcze raz. Ta możesz."],
  ["The questions are simple. The answers are not.", "Pytania są proste. Odpowiedzi nie."],
  ["What are you waiting for???? The test won't take itself.", "Na co czekasz???? Test sam się nie zrobi."],
  ["I really hope you will kill me with your answers. I want to be dead. Super dead", "Naprawdę mam nadzieję, że zabijesz mnie swoimi odpowiedziami. Chcę być martwy. Super martwy"],
  ["Did you know that the average person has 70,000 thoughts per day? That's a lot of thoughts. And now you're adding to that number.", "Czy wiesz, że przeciętna osoba ma 70 000 myśli dziennie? To dużo myśli. A teraz dodajesz do tej liczby."],
  ["The questions are designed to make you think. But also, to make you squirm.", "Pytania mają na celu skłonić cię do myślenia. Ale też, żeby cię skrępować."],
  ["Did you know that this is menu?? Main menu.", "Czy wiesz, że to jest menu?? Główne menu."],
  ["Yes, No, Maybe. Easy words. Right?????????????????????????????????????????????", "Tak, Nie, Może. Łatwe słowa. Prawda?????????????????????????????????????????????"]
];
const MENU_CLOSE = ["Fuck off", "Spierdalaj"];
const BOOK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2 5c3-1.5 6-1.5 10 1 4-2.5 7-2.5 10-1v14c-3-1.5-6-1.5-10 1-4-2.5-7-2.5-10-1z"/><path d="M12 6v14"/></svg>';
const LK = "graves-test-results";
