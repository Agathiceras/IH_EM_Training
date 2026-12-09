/* =====================================================================
   THE LESSON IN THE BO — TRAINING CONTENT (English)
   Engine: ../assets/engine.js · real lesson cards: content/cards-en.js
   - Translate ONLY the text inside quotes. Keep keys, ids, flags, links,
     file names, HTML tags and the numbers after  a:  (0 = first option).
   - Quizzes and the module check: all options of a question have about
     the SAME length. A wrong answer is only marked wrong: no explanation,
     and the right answer is never shown.
   - Each step has three parts: exp (Explanation) · ex (Example) · you (Your turn).
   - Locked path: the start survey opens step 1, and each step opens only
     when "Your turn" of the step before is solved.
   - Survey question ids (start / final) are NOT translated: they are the
     columns of the results.
   ===================================================================== */
window.EM2 = {
  id: "ih-em-model-v2",            // LMS training id
  lang: "en",
  title: "Teaching with the lesson in the BO",
  chip: "Tutor training · New lesson format",
  footer: "kodland · Teaching with the lesson in the BO",
  passPct: 75,
  // Web App URL (Google Apps Script) that receives the survey answers. Empty = the answers are
  // only sent to the LMS (postMessage event "survey") and kept in the browser.
  surveyUrl: "",

  ui: {
    stepOf: "Step {n} of {total}",
    nextUp: "Next up",
    finish: "Finish the training",
    back: "← Back",
    next: "Continue →",
    start: "Let’s start →",
    welcome: "Welcome",
    done: "Done",
    keyTakeaway: "Key takeaway:",
    howTitle: "Every step works the same way",
    outcomesTitle: "By the end you will:",
    secs: {
      exp: ["💡", "Explanation", "What you need to know"],
      ex:  ["👀", "Example", "See it in the real lesson"],
      you: ["✍️", "Your turn", "Try it yourself"]
    },
    viewTutor: "👩‍🏫 What you see",
    viewStudent: "🧒 What the student sees",
    tagStudent: "🧒 Student view",
    tagNotes: "👩‍🏫 Teacher notes",
    tagTutor: "👩‍🏫 Tutor view",
    realCard: "Real card:",
    cardOf: "{course} · Lesson {lesson} · card {n}.",
    lookHere: "👀 Look here",
    quizRight: "✅ Correct! ",
    quizWrong: "❌ Incorrect. Review the content above and try again.",
    wrongMark: "❌ Incorrect",
    checkAnswers: "Check my answers",
    answered: "{n}/{total} answered",
    retry: "↺ Try again",
    checkPass: "✅ {right}/{total} correct. Well done!",
    checkFail: "❌ {right}/{total} correct. Review the lesson in the simulator and try again.",
    checkLocked: "🔒 Find the lesson material in the simulator first.",
    surveyTag: "Your opinion · no wrong answer",
    lockRule: "Each step opens when you solve “Your turn” of the step before.",
    lockedNext: "Solve “Your turn” to open the next step.",
    lockedStep: "🔒 This step opens when you solve “Your turn” of the step before.",
    startLocked: "Answer the survey above to start the training.",
    simOpen: "▶ Open the simulator",
    simReopen: "↺ Open the simulator again",
    simDone: "✅ Simulator completed",
    simTodo: "○ Simulator pending",
    winTodo: "The simulator is open. When you finish, a message appears here.",
    winDone: "✅ Done! Close this window with ✕ Close and continue in the training.",
    zoom: "Zoom",
    surveyMulti: "Choose all that apply.",
    surveyWrite: "Write here…",
    surveyOptional: "optional",
    surveySend: "Send my answers",
    surveyMissing: "Please answer every question that isn’t optional.",
    surveyThanks: "✅ <b>Thank you!</b> Your answers have been sent.",
    finalTitle: "You’ve completed the training! 🎉",
    finalText: "Now go back to the <b>LMS platform</b> and continue with the next step.",
    close: "Close",
    videoOpen: "Open in a new tab ↗",
    devLink: "🛠 Developer",
    devAll: "Mark all done"
  },

  intro: {
    kicker: "Tutor training",
    title: "Teaching with the lesson in the BO",
    lead: "Courses with the new lesson format have no Wiki manual and no presentation: the whole lesson lives in the BO. In about 60 minutes you’ll learn where the lesson is, how to find it and prepare it, how to lead it in Classroom and how students work in Kodland Sparks — and you’ll practise in two simulators.",
    meta: ["⏱ About 60 min", "11 steps", "2 simulators", "1 module check", "2 short surveys"],
    outcomes: [
      "Understand what moved from the Wiki and the slides to the BO",
      "Find the material of any lesson in the BO",
      "Read the Teacher notes and find what you need in seconds",
      "Lead the group card by card in Classroom, without slides",
      "Know what to do when something goes wrong",
      "Know Kodland Sparks and how you and your students get in",
      "Make sure every student’s work is recorded",
      "Prepare every lesson with a clear routine"
    ]
  },

  /* The start survey (Welcome page): "Let’s start" opens when it is sent */
  surveys: {
    start: { id: "start", e: "👋", title: "Before you start: a quick check-in",
      intro: "Three short questions. There are no right or wrong answers: they help the team support you better.",
      questions: [
        { id: "feeling", type: "choice", q: "How do you feel about teaching with the new lesson format right now?",
          o: ["😟 Worried", "😐 Unsure", "🙂 Calm", "🤩 Excited"] },
        { id: "formats", type: "multi", q: "In which formats have you taught lessons?",
          o: ["📚 Traditional (Wiki + presentations)", "👥 Parallel", "🧩 New model (instructions in the platform)"] },
        { id: "confidence", type: "scale", q: "How confident do you feel about teaching with the new models?",
          low: "Not at all", high: "Completely" }
      ]}
  },

  steps: [
    /* ================= 1 ================= */
    { id: "bo", t: "From the Wiki to the BO", k: "5 min",
      bridge: "Let’s start with the biggest change: where the lesson lives, and why it moved.",
      exp: [
        { t: "html", html: "<p>In the courses you know, the lesson was in two places: the <b>manual in the Wiki</b> for you, and the <b>presentation</b> you shared on screen. Courses with the new format have <b>neither</b>. That’s by design: nothing is missing.</p>" },
        { t: "ba", before: ["Before", ["Manual in the Wiki, slides in a presentation", "The lesson split into blocks, each announced by a slide", "You share your screen; students watch", "Work done on screen isn’t recorded anywhere"]],
                   now: ["Now", ["The whole lesson is in the <b>BO</b>, as a list of cards", "Your guide is <b>inside each card</b>: the Teacher notes", "Students open the same card in <b>their own copy</b> and work in it", "Their answers and links are <b>saved</b> when they click Submit"]] },
        { t: "html", html: "<p><b>Why it matters</b></p><ul><li><b>One place, no switching.</b> The guide sits right next to the activity it describes.</li><li><b>Students do, not watch.</b> Every student works in the card, so the lesson is practice from the first minute.</li><li><b>The work counts.</b> What students do in the cards is recorded in their classwork and homework.</li><li><b>Always up to date.</b> When the course team improves a card, you see the new version at once.</li></ul>" }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "👆", html: "In the example, click <b>👩‍🏫 What you see</b> and <b>🧒 What the student sees</b>: compare how <b>you</b> see the content and how the <b>student</b> sees it in Classroom." },
        { t: "card", c: "card6", mode: "both", cap: "One card, two views: you see the Teacher notes on top, the student sees only the activity." }
      ],
      you: [
        { t: "quiz", qs: [
          { q: "You prepare a lesson of a course with the new format and can’t find the Wiki manual or the presentation. What’s going on?",
            o: ["They were lost, so you should write to support",
                "There are none: the guide is in the BO lesson",
                "You should use the manual of a similar course"],
            a: 1, why: "The guide lives in the BO, in the Teacher notes of each card." },
          { q: "Why do students work in their own copy of the card?",
            o: ["So the tutor never needs to talk during class",
                "So they practise and their work is recorded",
                "Because the presentation is too big to share"],
            a: 1, why: "Students do, not watch, and what they do is saved." }
        ]}
      ],
      key: "No Wiki, no slides: the lesson <b>is</b> the cards in the BO, and your guide is <b>inside</b> them." },

    /* ================= 2 ================= */
    { id: "find", t: "Find the lesson in the BO", k: "6 min",
      bridge: "So how do you find the manual to study the lesson? You don’t need one any more.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ So how do you find the manual to study the lesson?</p><p>Now you find the content of <b>every lesson in the BO</b>. Watch how:</p>" },
        { t: "callout", kind: "tip", e: "📝", html: "<b>Note:</b> the video uses the <b>Pixel Art</b> course as an example. The procedure is <b>the same for any course with the new format</b> that you will teach." },
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview",
          title: "How to find the lesson material in the BO",
          list: ["Open the course of your group in the BO.",
                 "Open the lesson: its cards <b>are</b> the lesson.",
                 "Card 1 opens with the notes for the whole lesson: the main result, the lesson route, “Short on time” and “If the tech fails”."] },
        { t: "callout", kind: "warn", e: "⚠️", html: "Always open the course of <b>your</b> group, in the language of your group." }
      ],
      you: [
        { t: "html", html: "<p>Three questions about <b>card 1</b>, the first card of every lesson:</p>" },
        { t: "quiz", qs: [
          { q: "Where do you find the plan of the whole lesson?",
            o: ["In card 1, in the notes “Before the lesson”",
                "In the last card, right after the homework",
                "In a Wiki page that is linked to the course",
                "In the group chat, sent on the day before"],
            a: 0, why: "Card 1 opens with “Before the lesson”: the plan of the whole lesson." },
          { q: "Time is running out. Where do you check what is never cut?",
            o: ["In the student part of the very last card",
                "In “Short on time”, in the notes of card 1",
                "Nowhere: you decide it during the lesson",
                "In the course description of the BO page"],
            a: 1, why: "“Short on time” gives one rule for the whole lesson and lists what is never cut." },
          { q: "A tool doesn’t open, and it’s needed for the whole lesson. Where is plan B?",
            o: ["In the description of the course in the BO",
                "In a support message you write after class",
                "In “If the tech fails”, in the notes of card 1",
                "In the homework card at the end of the lesson"],
            a: 2, why: "“If the tech fails” lists each problem and what to do, so the student keeps working." }
        ]}
      ],
      key: "The course of your group → the lesson → <b>card 1 first</b>, then every card." },

    /* ================= 3 ================= */
    { id: "practice", t: "Practice: find a lesson in the BO", k: "8 min",
      bridge: "Now it’s your turn. No guide this time: find the material of a lesson in the BO yourself.",
      exp: [
        { t: "html", html: "<p>The simulator is a copy of the BO, with the same menus and pages. It opens in a window inside the training. Your new group studies <b>Code &amp; Game. Level 1</b> in English.</p><div class=\"goal\">🎯 Your task: find the study material of <b>Lesson 1</b> and read its Teacher note.</div><ul><li>Use what you saw in the video of step 2. There is no guide this time.</li><li>When you open the right material, the simulator tells you.</li><li>Take a look at its Teacher note, close the window with <b>✕ Close</b> and answer the module check: two short questions about how you found it.</li></ul>" }
      ],
      you: [
        { t: "boSim", flag: "boFound", msg: "bo-lesson-found", src: "bo-sim/BO_Sim.html", e: "🗂️", badge: "Simulator",
          title: "BO: find the lesson material",
          text: "A copy of the BO. Find the material of Lesson 1 of Code & Game. Level 1 (English) and read its Teacher note: about 5 minutes.",
          doneText: "✅ You found the lesson material", todoText: "○ Find the lesson material in the simulator",
          winTodo: "🎯 Find the material of Lesson 1 and read its Teacher note. When you find it, a message appears here.",
          winDone: "✅ You found it! Take a look at the Teacher note, then close this window with ✕ Close and answer the module check." },
        { t: "check", id: "bo", needs: "boFound", title: "Module check: finding the lesson",
          intro: "Two short questions about how you found the material. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Think about the path you followed in the simulator and try again.",
          questions: [
            { survey: true, q: "Was it easy to find the lesson material in the BO?",
              o: ["Yes, I found it right away",
                  "Yes, after one or two tries",
                  "It took me a while to find it",
                  "No, it was hard to find it"] },
            { q: "Which path takes you to the material of a lesson in the BO?",
              o: ["The Wiki → the course manual → the lesson page",
                  "Courses → the course → Assignments → the activity",
                  "The group chat → the link sent by the coordinator",
                  "My profile → Settings → Downloads → the lesson file"],
              a: 1 }
          ]}
      ],
      key: "If you can find this lesson, you can find <b>any</b> lesson: Courses → the course → Assignments → the activity." },

    /* ================= 4 ================= */
    { id: "notes", t: "The notes of each card", k: "5 min",
      bridge: "After card 1, every card has its own short notes. Each line answers a question you’ll have in the middle of the lesson.",
      exp: [
        { t: "qa", items: [
          ["⏱ Time", "“Do I spend 5 minutes here, or 20?”"],
          ["🎯 Goal", "“What should the student get out of this card?”"],
          ["👀 Check-in question", "“What do I ask to see if they’ve got it?”"],
          ["🤝 If a student asks for help", "“They see this problem: what do I do?”"],
          ["✅ How to know it worked", "“Can we move on?” It’s the result, not the clock, that tells you."],
          ["⏩ If a student is behind", "“What can they skip, and what not?”"]
        ]}
      ],
      ex: [
        { t: "card", c: "card4", mode: "tutor", cap: "Read the notes on top: time, goal, check-in question. Then open the three sections." }
      ],
      you: [
        { t: "quiz", qs: [
          { q: "“How do I know this card worked before I move on?” Which part of the notes answers?",
            o: ["⏱ Time: how long to spend on it",
                "✅ How to know it worked: the result",
                "👀 Check-in question: what to ask",
                "🎯 Goal: what the card is there for"],
            a: 1, why: "It tells you what you should see: the result, not the clock." },
          { q: "A student keeps asking the same thing about a tool. Where do you look first?",
            o: ["🤝 If a student asks for help: what to do",
                "🎯 Goal: what the student should get from it",
                "⏱ Time: how many minutes the card should take"],
            a: 0, why: "It lists what students see and what to do." }
        ]}
      ],
      key: "Each card’s notes answer: <b>how long, what for, how to check, what if</b>." },

    /* ================= 5 ================= */
    { id: "lead", t: "In Classroom: Lead the group", k: "6 min",
      bridge: "Now that you know how to find the material, let’s see how it looks in Classroom.",
      exp: [
        { t: "html", html: "<p class=\"bigq\">❓ If all the material is now in the BO, how does it look in Classroom? Do I still use presentations?</p><p><b>No.</b> You don’t present the lesson with slides any more. You ask students to open the <b>Assignments</b> tab in Classroom: there they find the whole lesson — the cards with the explanations and the activities.</p><p>To make students follow you as if it were a presentation, Classroom has <b>Lead the group</b>. This is how it works:</p><ol class=\"do\"><li>Open the <b>Assignments</b> tab and open a card.</li><li>Turn on <b>Lead the group</b> next to the open card.</li><li>From now on, students move <b>automatically</b> to the card you open. Each one works in their own copy.</li></ol><ul><li>A student who joins late lands on the card you have open.</li><li>Next to each name you see who is following you and who is working alone.</li><li>A student can click <b>Work independently</b> and come back with <b>Return</b>.</li><li>Students never see your Teacher notes.</li></ul>" }
      ],
      ex: [
        { t: "callout", kind: "tip", e: "🎬", html: "In the video, the <b>right side is the tutor’s view</b> and the <b>left side is the student’s view</b>. When the tutor turns on <b>Lead the group</b>, the student moves automatically — without clicking or choosing anything — to the same activity as the tutor, at the tutor’s pace." },
        { t: "video", src: "https://www.youtube.com/embed/HDWga8ZROik?si=yFWzMLizQWV4tNO8", title: "Lead the group in action",
          open: "https://www.youtube.com/watch?v=HDWga8ZROik", openText: "Watch it on YouTube ↗" }
      ],
      you: [
        { t: "quiz", qs: [
          { q: "Lead the group is on. A student clicks “Work independently”. What happens?",
            o: ["They leave the lesson and must join again",
                "They work alone and see a “Return” button",
                "Their work stops being saved in the card"],
            a: 1, why: "Nobody is locked in or thrown out, and saving is not affected." },
          { q: "Do students see your Teacher notes when they follow you?",
            o: ["Yes, the notes come with every card",
                "No, they only see the card content",
                "Only when you share your screen too"],
            a: 1, why: "The notes are only for you." }
        ]}
      ],
      key: "No slides: students open <b>Assignments</b>, you turn on <b>Lead the group</b>, and everyone comes with you." },

    /* ================= 6 ================= */
    { id: "cards", t: "Leading the lesson card by card", k: "7 min",
      bridge: "Everyone is on the same card. How is the lesson built now, and what do you do on each card?",
      exp: [
        { t: "html", html: "<p>The lesson still has a structure: it just moved <b>into the cards</b>. No slide tells you “now it’s the summary”: <b>you</b> lead the rhythm, with the lesson route in card 1. Tap each part:</p>" },
        { t: "acc", items: [
          ["👋", "Warm-up → short", "2–4 minutes: hello, camera and microphone, a mood check. Mark attendance here, not at the end."],
          ["🔧", "Review → a quick check", "Does last lesson’s project open and work? You don’t explain everything again."],
          ["🎬", "Lesson goal → shown, not told", "Students see the finished result first: a video, a GIF or a project."],
          ["🔀", "Theory and practice → together", "Students try first; your explanation comes when they need it."],
          ["📋", "Summary → in the cards", "Short questions each student answers in the platform."],
          ["🏠", "Homework → the next step", "Often the next step of the same project."],
          ["🔮", "Next lesson → one sentence", "Use it to make students curious."]
        ]},
        { t: "html", html: "<p>On every card, follow the same small cycle:</p>" },
        { t: "cycle", items: [
          ["Show", "Show what to do, briefly. The card explains the rest."],
          ["Do", "Students work in their copy of the card."],
          ["Check", "Ask the check-in question, look at each student’s work, by name."],
          ["Feedback", "Name + what worked + one tip. Then the next card."]
        ]},
        { t: "html", html: "<p>Across the lesson it looks like this:</p>" },
        { t: "rhythm", label: "60 min", legend: ["All together: start, then the show and homework", "You show the card", "Students do it, you check"] }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/19lmD5drfCsvbXDvtanSNWH14bH0Fd0-9/preview",
          title: "A real lesson with the material in the BO",
          note: "A <b>Sound Design</b> lesson led with the cards and Lead the group. You don’t need to watch all of it: look at the opening, one card and the closing. Every course with the new format works the same way." }
      ],
      sub: { ex: "A real lesson" },
      you: [
        { t: "quiz", qs: [
          { q: "Students are working on a card. What do you do?",
            o: ["Wait in silence until everyone has finished",
                "Ask the check-in question and check each one",
                "Open the next card for the fastest students"],
            a: 1, why: "Students do, you check — by name." },
          { q: "How do students see the goal of the lesson at the start?",
            o: ["You read the goal aloud from your Teacher notes",
                "They see the finished result first: a video or GIF",
                "You share a slide where the goal of the day is written"],
            a: 1, why: "The goal is shown, not told: students see the result they will make." }
        ]}
      ],
      key: "Every card: <b>show → do → check → feedback</b>." },

    /* ================= 7 ================= */
    { id: "wrong", t: "When something goes wrong", k: "5 min",
      bridge: "Things will go wrong: a tool doesn’t open, a student gets stuck. You don’t need to improvise: the answers are already in the lesson.",
      exp: [
        { t: "qa", cols: 2, items: [
          ["🛠 Card 1 · for the whole lesson", "In the notes of <b>card 1</b>, “If the tech fails” lists the general technical problems (the sign-in, a tool that doesn’t open, no sound…) and what to do, so the student keeps working. “Short on time” tells you what to cut and what never to cut."],
          ["🧩 Every card · for its activity", "Every card has its own help. For you: “🤝 If a student asks for help” in the notes. For the student: “Something doesn’t work?” at the end of the card, so they can try it before calling you."]
        ]},
        { t: "html", html: "<p>When a student is stuck, ask first: <i>“What did you try?”</i> Then give one small hint. Don’t fix it for them.</p>" }
      ],
      ex: [
        { t: "card", c: "card1", mode: "notes", hl: ["If the tech fails"], cap: "Card 1: “If the tech fails” has the plan for the whole lesson." },
        { t: "card", c: "card4", mode: "both", hl: ["If a student asks for help", "Something doesn’t work?"], cap: "Any card: your help is in the notes, the student’s help is at the end of the card. Switch the views to see both." }
      ],
      you: [
        { t: "quiz", qs: [
          { q: "A tool doesn’t open at all for a student. Where do you find what to do?",
            o: ["In “If the tech fails”, in the notes of card 1",
                "In the description of the course in the BO",
                "In a message to support, after the lesson"],
            a: 0, why: "Card 1 has the tech fixes for the whole lesson." },
          { q: "A student is stuck on an activity while you help someone else. What can they open first?",
            o: ["Your Teacher notes, shared on their own screen",
                "The homework card, to look at the final answer",
                "“Something doesn’t work?” at the end of the card"],
            a: 2, why: "Every card has its own help for the student, at the end." }
        ]}
      ],
      key: "Card 1 for the <b>whole lesson</b>, each card for <b>its activity</b>." },

    /* ================= 8 · Kodland Sparks ================= */
    { id: "sparks", t: "Kodland Sparks: where students create", k: "7 min",
      bridge: "Many projects of the new format are built in Kodland Sparks. Before you teach, you need to know what it is and how everyone gets in.",
      exp: [
        { t: "html", html: "<p><b>Kodland Sparks</b> is the platform where students <b>build</b> their projects, <b>publish</b> them and get feedback from classmates and from an AI mentor. It is also where the portfolio they build across the course lives. The lesson cards tell students <b>when</b> to go to Sparks; the work itself happens there.</p>" },
        { t: "qa", cols: 2, items: [
          ["🧒 How students get in", "Students sign in with <b>Sign in with Kodland</b>, using <b>the login and password of their Kodland platform</b>. They don’t register separately. If a student doesn’t know them, <b>you</b> find them in the student’s profile in the <b>BO</b> (the 🔒 lock icon copies them) and send them in the chat."],
          ["👩‍🏫 How you get in", "Tutors use <b>separate credentials</b>, different from the BO. They are given by the <b>Operations or Teaching department</b>. Until you have them, the video below shows you what’s inside."]
        ]},
        { t: "html", html: "<p><b>What students do in Sparks</b></p><ul><li><b>📰 Feed:</b> they see and react to classmates’ projects, and read the AI mentor’s feedback.</li><li><b>📁 My projects:</b> everything they saved or published, in one place.</li><li><b>🎨 Studio:</b> where they build in class — games and web apps, Python, Scratch, pixel art, animation, music, skins.</li><li><b>🚀 Publish project:</b> they share a finished project and choose who can see it (private is fine).</li><li><b>🏆 Challenges:</b> structured tasks with automatic checking, and crystals as a reward.</li><li><b>🤖 AI helper:</b> tips, ideas and explanations. The AI proposes, the author decides.</li></ul><p>There are no classic likes: students leave <b>reactions</b> and short <b>reviews</b> (overall impression, strengths, what to improve). Reviews from a tutor are highlighted.</p>" },
        { t: "callout", kind: "warn", e: "🔗", html: "<b>Publishing in Sparks is not handing in.</b> Students publish their project, then paste the link in the lesson card and click <b>Submit</b>. Two different steps: remind them of both." }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview",
          title: "How Kodland Sparks works",
          note: "A short tour of the platform your students use. Watch how they <b>create in the Studio</b>, <b>publish</b> their work and build their <b>project page</b>." }
      ],
      you: [
        { t: "quiz", qs: [
          { q: "A student can’t sign in to Kodland Sparks: they don’t know their password. What do you do?",
            o: ["Ask the student to create a new account",
                "Copy it from their BO profile, send it in chat",
                "Give the student your own tutor credentials"],
            a: 1, why: "Students sign in with their Kodland platform login; you find it in their BO profile." },
          { q: "How do you, the tutor, get into Kodland Sparks?",
            o: ["With the same login and password as the BO",
                "With credentials from Operations or Teaching",
                "With the login of one of your own students"],
            a: 1, why: "Tutors have separate credentials, given by Operations or Teaching." },
          { q: "In the lesson, where do students build their project in Sparks?",
            o: ["In the Feed, next to their classmates’ work",
                "In the Challenges, to earn more crystals",
                "In the Studio, then they publish it there"],
            a: 2, why: "The Studio is where they build; then they publish." }
        ]}
      ],
      key: "Students: <b>Sign in with Kodland</b> (their login is in the BO). You: credentials from <b>Operations or Teaching</b>. Publish → link in the card → <b>Submit</b>." },

    /* ================= 8 ================= */
    { id: "submit", t: "Two types of activity", k: "6 min",
      bridge: "Last piece: making sure what students do is really saved.",
      exp: [
        { t: "html", html: "<p>The cards have <b>two types of activity</b>, and each one is saved in a different way:</p>" },
        { t: "ba", before: ["✅ Saved automatically", ["Choices, order, match, drag and drop, checklists", "Checked on its own: the result appears in the top-right corner", "No Submit needed"]],
                   now: ["📤 Needs Submit", ["Links, texts and files", "The student clicks <b>Submit</b>", "<b>No Submit, nothing is recorded</b>, even if the work is done on screen"]] },
        { t: "html", html: "<p>When students publish a project in Kodland Sparks, publishing is <b>not</b> handing in: they paste the link in the card and click <b>Submit</b>.</p>" }
      ],
      ex: [
        { t: "html", html: "<p><b>1. The real platform.</b> This is what students see in their cards:</p>" },
        { t: "clips", items: [
          { src: "media/result_good_EM.mp4", tag: "✅ Saved automatically", cls: "ok", cap: "Cards in the right place light up. The result appears in the top-right corner." },
          { src: "media/result_bad_EM.mp4", tag: "🔁 Checked on its own", cls: "ok", cap: "Every answer is checked on its own: the result updates by itself, no Submit." },
          { src: "media/send_bottom.mp4", tag: "📤 Needs Submit", cls: "ko", cap: "Texts, links and files: only the button (<b>Submit</b> or <b>Send</b>) hands them in: “Accepted”." }
        ]},
        { t: "html", html: "<p><b>2. Now you try it</b>, as a student, in a card like the real one:</p>" },
        { t: "acts" }
      ],
      sub: { ex: "The real platform first, then try it" },
      you: [
        { t: "quiz", qs: [
          { q: "Every student finished the activity on screen. The next day their classwork shows 0%. Why?",
            o: ["The activity in the card was broken",
                "Nobody clicked Submit to hand it in",
                "Lead the group was on during the task"],
            a: 1, why: "Only Submit records links, texts and files. Make it part of your closing." },
          { q: "A student published the project. Is it handed in?",
            o: ["Yes, publishing is the same as handing in",
                "Only if the project is visible to everyone",
                "Not yet: the link in the card, then Submit"],
            a: 2, why: "Publishing and handing in are two different steps." }
        ]}
      ],
      key: "Before you close: <b>“Did everyone click Submit?”</b>" },

    /* ================= 9 ================= */
    { id: "routine", t: "Your preparation routine", k: "5 min",
      bridge: "You know where everything is. Here is what to do before, and during, every lesson with this format.",
      exp: [
        { t: "html", html: "<p>You don’t need to learn the lesson by heart. You need to know <b>where</b> things are, and to have tried the main task yourself.</p>" },
        { t: "routine", items: [
          ["📅", "The day before", ["Open the course of your group in the BO, then the lesson.", "Read card 1 and the Teacher notes of every card.", "Do what “📋 Before the lesson” asks.", "<b>Do the main task yourself</b>, as a student would.", "Read the next lesson too, to make students curious at the end."]],
          ["⏰", "Just before the lesson", ["Open the lesson in the BO, with the Teacher notes in a second window.", "Open the finished result you’ll show at the start.", "Know where the ready solution or backup is."]],
          ["🎥", "In the lesson", ["Students open <b>Assignments</b>; you turn on <b>Lead the group</b>.", "Mark attendance during the warm-up.", "Every card: show → do → check → feedback.", "Before closing: everyone clicked <b>Submit</b>.", "Last minutes: the show, the homework, one sentence about next lesson."]]
        ]}
      ],
      ex: [
        { t: "card", c: "card1", mode: "notes", hl: ["Before the lesson"], cap: "In card 1, “📋 Before the lesson” tells you what to check the day before." }
      ],
      you: [
        { t: "check", id: "prep", sort: true, title: "Your checklist before the lesson",
          intro: "Which of these are part of your preparation before a lesson, and which have nothing to do with it? Sort every item, then check: you see the result at the end. You need {pct}%.",
          o: ["✅ Part of my preparation", "❌ Not part of it"],
          fail: "❌ {right}/{total} correct. Review the routine above and try again.",
          questions: [
            { q: "Open the course of my group in the BO, then the lesson", a: 0 },
            { q: "Prepare a slide presentation to show the lesson", a: 1 },
            { q: "Read card 1: main result, short-on-time rule, tech fixes", a: 0 },
            { q: "Look for the lesson manual in the Wiki", a: 1 },
            { q: "Read the Teacher notes of every card", a: 0 },
            { q: "Learn every card by heart, word by word", a: 1 },
            { q: "Do the main task myself, as a student would", a: 0 },
            { q: "Send the students the answers of the activities", a: 1 },
            { q: "Know where the backup or ready solution is", a: 0 },
            { q: "Read the next lesson, to make students curious", a: 0 }
          ]}
      ],
      key: "Read the notes, <b>do the task yourself</b>, know where the backup is." },

    /* ================= 10 ================= */
    { id: "sim", t: "Practise in the Classroom simulator", k: "15 min",
      bridge: "You’ve seen all the pieces. Now teach a lesson with the new format in Classroom and solve real situations. Nothing you do reaches a real student.",
      exp: [
        { t: "steps", items: [
          ["Part 1 · The guide", "A step-by-step tour of a new-format lesson in Classroom. It is your final review of everything in this training: don’t skip it."],
          ["Part 2 · Live situations", "Sofia talks (turn up the volume 🔊) and you have 30 seconds to solve it with the Classroom tools. Solve at least 2 of 3."],
          ["Back to the training", "When you finish, close the window with ✕ Close. Then answer the final survey below."]
        ]}
      ],
      you: [
        { t: "sim", flag: "classSim", msg: "mc-classroom-done", e: "🎥", badge: "Simulator",
          title: "Classroom: the guide + 3 real situations",
          text: "A live lesson with the new format: the material is in the cards, with no slides. First the guide, then solve what happens: about 15 minutes.",
          note: "The simulator opens in a window inside the training. Start with the <b>guide</b> (Part 1), then solve the <b>live situations</b> (Part 2).",
          winTodo: "Part 1: the guide · Part 2: live situations. When you finish both, a message appears here.",
          winDone: "✅ Simulator completed! Close this window with ✕ Close and answer the final survey.",
          src: "classroom-sim/Classroom_Sim.html?course=pixel" },
        { t: "survey", id: "final", needs: "classSim", e: "🏁", title: "Final survey: how do you feel now?",
          intro: "Last step. There are no right or wrong answers: your opinion helps us improve the training.",
          lockMsg: "🔒 Finish the Classroom simulator first.",
          questions: [
            { id: "feeling_now", type: "choice", q: "How do you feel now about teaching with the new lesson format?",
              o: ["😟 Worried", "😐 Unsure", "🙂 Calm", "🤩 Excited"] },
            { id: "confidence_now", type: "scale", q: "How confident do you feel now about teaching with the new models?",
              low: "Not at all", high: "Completely" },
            { id: "change", type: "open", optional: true, q: "Is there anything you would change in this training?" },
            { id: "contribution", type: "open", optional: true, q: "Anything else you would like to add? Any final contribution is welcome." }
          ]}
      ],
      key: "Practise once now, and your first lesson will feel familiar." }
  ],

  end: {
    title: "Training complete. Well done! 🎉",
    lead: "You know where the lesson lives, how to find and prepare it, and how to lead it in Classroom."
  },

  /* Step 8 · the interactive card (looks like the real platform) */
  acts: {
    crumb: "My courses",
    cardName: "07 · SAVE · Hand in your project",
    user: "student",
    title: "Hand in your project",
    bannerText: "Put the steps in order, then hand in the link of your project.",
    checkedLbl: "Checked:",
    orderChecked: "when the whole order is right. Mistakes on the way are free.",
    linkChecked: "when you press Submit.",
    result: "Result",
    orderTitle: "Task 1 · Put the steps in order",
    order: ["Finish your project in the Studio", "Click Publish", "Copy the link of your project", "Paste the link here and press Submit"],
    start: [2, 0, 3, 1],
    orderOk: "✅ Saved automatically: the result is in the top-right corner. No Submit needed.",
    linkTitle: "Task 2 · Your link",
    linkText: "Paste the link to your published project.",
    placeholder: "https://…",
    submit: "✔ Submit",
    accepted: "Accepted",
    empty: "Paste a link first.",
    sentMsg: "📤 Accepted: now the tutor can see it. Without Submit, nothing would be recorded.",
    assignments: "Assignments",
    pos: "7 of 9",
    cap: "Try both: <b>drag the steps</b> with the mouse into the right order, then paste any link and press <b>Submit</b>."
  }
};
