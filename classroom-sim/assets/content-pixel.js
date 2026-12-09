/* ============================================================
   Mini-courses Classroom simulator · PIXEL ART · Lesson 1 · ENGLISH
   Source: Mini Cursos/Pixel Art.txt (Lesson 1 “Coin reward animation”).
   The Teacher notes are shortened and the parallel-format lines were removed.
   Translate only the text inside quotes / backticks. Keep HTML tags, ${...} placeholders,
   keys, ids, file names and URLs unchanged.
   ============================================================ */
window.CONTENT = { lang: 'en' };

/* =========================================================
   INTERFACE STRINGS
   ========================================================= */
CONTENT.ui = {
  title: 'Classroom Simulator · New lesson format',
  headerTitle: 'Lesson in the new format · Classroom',
  online: '2 online',
  guideChip: 'Part 1 · Lesson guide',
  freeChip: 'Free exploration',
  leave: 'Leave',
  classroom: 'Classroom',
  assignments: 'Assignments',
  prevTask: 'Previous task',
  nextTask: 'Next task',
  leadGroup: 'Lead the group',
  endSession: 'End session',
  student: 'Sofia',
  tutorInitial: 'T',
  tutorYou: 'Tutor (you)',
  following: 'Following the teacher',
  platformLang: 'EN ˅',
  platformUser: 'Tutor',
  teacherNotes: 'Teacher notes',
  submit: '✔ Submit',
  check: '✔ Check',
  sent: '✓ Sent',
  choose: 'Choose…',
  upload: 'Drop a file here or click to upload',
  coachStep: (n, total) => `Lesson guide · ${n}/${total}`,
  next: 'Next →',
  skip: 'Next →',
  back: '← Back',
  replay: '↺ Replay the guide',
  clickHint: '👆 Click the highlighted element (or use Next)',
  openSections: (opened, total) => `Open every section (${opened}/${total})`,
  scrollEndNotes: 'Scroll to the end of the notes',
  scrollEndCard: 'Scroll to the end of the card'
};

/* Start card (the introduction is in the training, above the simulator) */
CONTENT.start = {
  kicker: 'Classroom simulator · Part 1',
  title: 'A lesson in the new format',
  text: 'Sofia has joined a lesson with the <b>new format</b>: the whole lesson is in the cards, with no slides. Follow the guide to see how you teach it in Classroom, from the tutor’s view. Then, in Part 2, you’ll solve three live situations.',
  btn: 'START THE GUIDE →'
};

/* =========================================================
   LESSON CARDS — Pixel Art, Lesson 1 “Coin reward animation”
   ========================================================= */
CONTENT.activities = ({ M, tnotes, spoiler, media, banner, ul, ol, test, group, example, checklist, order, choice, dnd, input, fileBox, cols, purple, video, table }) => {
  // The notes of one card: time, goal, check-in question and the three usual sections
  const cn = (title, time, goal, ask, calls, worked, behind) => tnotes(
    `<h2>Card “${title}”</h2><p><strong>⏱ ${time}</strong></p><p><strong>🎯</strong> ${goal}</p><p><strong>👀 Check-in question:</strong> ${ask}</p>` +
    spoiler('🤝 If a student asks for help', table(['What the student sees', 'What to do'], calls)) +
    spoiler('✅ How to know it worked', `<p>${worked}</p>`) +
    spoiler('⏩ If a student is behind', `<p>${behind}</p>`));
  const H = M('f90151a0-0f8c-4e89-ba29-26406a61f366.png'), H2 = M('c1f3d633-03d1-43e0-b536-93508980ce4c.png');
  const stuck = extra => spoiler('Something doesn’t work?', extra + '<p>Still stuck? Raise your hand and call your tutor.</p>');
  const waiting = txt => purple(`⏳ <strong>Waiting for your tutor?</strong> ${txt}`);

  return [
  /* ---------- 1 ---------- */
  { title:'Ready to go? Your first pixel mission! 👾', html:
    tnotes(`
      <h1>Before the lesson: Coin reward animation</h1>
      <p><strong>Lesson 1 of 5 · 60 minutes · 10 cards and homework</strong></p>
      <p><strong>How the lesson goes:</strong></p>
      ${ol(['<b>Opening (00–05):</b> hello, the goal, students sign in to Sparks.','<b>Main work:</b> a 16×16 project and a warm-up → outline → gold and a symbol → light and shadow → the spin 🏁 → check → GIF, publish, link.','<b>Closing (55–60):</b> the show, coins, homework.'])}
      <p><strong>🏁 Main result:</strong> the student’s own 16×16 coin in Pixel Studio: a stepped outline, gold, a symbol, light from the top left and a shadow. The coin spins: 🟢 4 frames, copying the silhouettes from the scheme in card 7; 🟡 4 frames by the widths only; 🔴 6 frames, the highlight moves with the turn. The GIF is published in Sparks (private is fine), saved on the computer, and the link is in card 9.</p>
      ${spoiler('🗺 Lesson route', table(['Time','Card'], [['00–05','1 · Your first pixel mission'],['05–12','2 · First pixels'],['12–15','3 · Simple shape, clear character'],['15–20','4 · The outline'],['20–28','5 · Design and gold'],['28–35','6 · Light and depth'],['35–47','7 · Bring your coin to life 🏁'],['47–50','8 · Check your animation'],['50–55','9 · Save and publish'],['55–60','10 · Coins and next time']]) + '<p>Students check their work with check lists, a picture to compare with and short tests. The minutes are for a beginner.</p>')}
      ${spoiler('⏳ Short on time: one rule for the whole lesson', '<p>In card 1, say a clock time: the start + 45 minutes. At that time students finish the frame they are drawing and go to card 8. Two spin frames (the coin and the narrow coin) already play as a turn, so frame 2 is never cut. Only one frame? The student publishes a PNG instead of a GIF. <b>Never cut:</b> frame 2, publishing, the coins, the homework.</p>')}
      ${spoiler('🧑‍🎨 While a student waits', table(['Where','What the student does'], [['Sparks does not let them in (card 1)','Draws a 4×4 coin on squared paper.'],['You are helping another student (cards 2–9)','In the Draft (slot 0): a crystal or a heart for the runner.'],['Finished early (cards 7–9)','⭐ The next animation level, or a second reward item in the same style.']]))}
      ${spoiler('📋 Before the lesson', ul(['Sign in to Sparks with the test student and open Pixel Studio once: check that the Studio opens and a 16×16 canvas can be made.','A student has 3 Studio slots for all programs plus the Draft. This lesson needs one slot and the Draft.','<b>Slots, one rule for the course:</b> a work that is published and downloaded can leave its slot. Never clear a work that is not published.']))}
      ${spoiler('🛠 If the tech fails', table(['What happened','What to do'], [['Sparks shows the sign-in page again','Refresh once, then <b>Sign in with Kodland</b>. Still a loop? The student draws on paper (card 1 tells them) while you fix the sign-in.'],['All Studio slots are full','The student clears the slot of a work that is published and downloaded. Never clear a work that is not published.'],['Pixel Studio does not open at all','The student draws the coin on squared paper and uploads a photo in card 9. The Sparks project is made with you after the lesson.']]))}`, 'tn-first') +
    tnotes(`<h2>Card “Your first pixel mission”</h2><p><strong>⏱ 00–05 · opening, with you</strong></p>${ol(['Check sound and video. Ask the mood number.','Say the goal: “Today you draw your own coin for a game and make it spin.”','Say how the lesson goes: students work through the cards step by step, and they raise their hand when they need you.','Say the clock time for the last cards: the start + 45 minutes. “At 17:45, go to card 8 with what you have.”','Students sign in to Sparks with the button.'])}<p>Sparks still not open after 5 minutes? The student draws the paper coin from the purple block, and you help as soon as you can.</p>`) +
    banner(M('137a6776-301b-4017-98f7-7c9875d26ead.jpg')) +
    `<h1>Ready to go? Your first pixel mission! 👾</h1><p>Today you draw a game coin and make it spin.</p>
     <h2>1. Say hi</h2><p>Turn on your camera and microphone. Tell your tutor a number: <strong>1</strong> 🚀 ready · <strong>2</strong> 👀 curious · <strong>3</strong> 🤔 a bit nervous.</p>
     <h2>2. How the lesson works</h2><p>You work with these cards, step by step. Raise your hand when you need your tutor.</p><p>⏰ Remember the time your tutor gives you for the last cards.</p>
     <h2>3. What you’ll make in this course</h2>` +
    cols([`<img src="${M('866551a8-495d-4804-8715-e01fb5e8cf89.gif')}" alt=""><strong>Lesson 1</strong> · a reward coin`, `<img src="${M('eca108fe-d403-45f6-a9ef-19dcb65b596d.gif')}" alt=""><strong>Lessons 2–3</strong> · your hero`, `<img src="${M('545ebd00-e4eb-43fe-8902-d3f6a4742ddd.gif')}" alt=""><strong>Lessons 4–5</strong> · enemies and your project page`]) +
    `<h2>4. Sign in to Sparks</h2>` + `<p style="text-align:center"><span class="link-btn2">Kodland Sparks</span></p><p>Click <strong>Sign in with Kodland</strong>, then come back here.</p>` +
    purple('⏳ <strong>Sparks doesn’t let you in?</strong> Draw a 4×4 coin on squared paper.') +
    spoiler('🎬 Watch what you’ll make in this course', video(M('c0ff5ab6-b4a8-4b2a-b277-7e0abf2fc31d.mp4'))) +
    stuck(`<p><strong>Sparks shows the sign-in page again.</strong> Refresh the page once. Sign in with <strong>Sign in with Kodland</strong>. Meanwhile, draw the paper coin.</p><p><strong>I can’t find the microphone or camera.</strong> Look at the bottom bar of the lesson window. Click the 🎙️ or 🎥 icon.</p><img src="${M('1021f4a8-1f6e-48fd-ac1c-1fc18847ab9a.png')}" alt="" style="max-width:50%">`)
  },

  /* ---------- 2 ---------- */
  { title:'First pixels 🧪', html:
    cn('First pixels', '05–12 · students on their own',
      'The student makes a 16×16 Pixel Art project and draws a star and an apple. The point: a few pixels are enough for a clear shape. Mistakes are fine here.',
      'look at the star and ask: “Would a friend know it is a star without a label?”',
      [['No empty slot in the Studio','Clear the slot of a work that is published and downloaded. Never clear a work that is not published.'],['The canvas is not 16×16','Make a new project and choose 16×16.'],['Can’t find a tool','The cheat sheet toggle in the card.'],['Pixel Studio does not open','The student draws on squared paper. The coin photo goes to card 9.']],
      'A 16×16 canvas is open. A star (up to 3 colours) and an apple (up to 4 colours) are clear without a label. The shapes can be rough.',
      'At minute 12, the star is enough. The apple and the dinosaur can wait.') +
    banner(H) +
    `<h1>First pixels 🧪</h1><p class="lead-line">⏱ 7 minutes · 🎨 Pixel path: 1 of 8</p><p>Two quick drawings to warm up. Mistakes are fine.</p><p>🖍 <strong>No Pixel Studio?</strong> Draw on squared paper.</p>
     <h2>1. Create a project</h2>` +
    media(M('6f288680-efee-4df4-9f6d-73ba1382cc24.png'), '<p>In Sparks, click <strong>Studio</strong> at the top.</p>') +
    media(M('435504f0-31c3-4abe-88b1-661c764fc777.png'), '<p>Choose an empty slot → <strong>Pixel Art</strong> → <strong>16 × 16</strong>.</p>') +
    `<h2>2. Draw a star ⭐</h2><p>Take the <strong>Pencil</strong>. Draw a star, up to 3 colours.</p>` +
    spoiler('Open after your first try', '<p>Start with a centre pixel or a small diamond, then add the points. Points don’t fit? Make them shorter.</p>') +
    `<h2>3. Draw an apple 🍎</h2><p>Clear the canvas. Draw an apple with a stem and a leaf, up to 4 colours.</p>` +
    spoiler('Open after your first try', '<p>First draw a simple round shape. Remove a few pixels at the top and bottom. Then add a stem and a leaf.</p>') +
    `<h2>✅ Check yourself</h2>` + checklist(['A friend would know my star without a label','My apple has a stem and a leaf']) +
    waiting('Draw a crystal or a heart in the Draft (slot 0).') +
    spoiler('⭐ Finished early?', '<p>Draw a little dinosaur: head, body, tail, two legs and one feature of your choice.</p>') +
    spoiler('🧰 Editor cheat sheet', ul(['<strong>Pencil</strong> adds pixels by hand.','<strong>Eraser</strong> removes what you don’t need.','<strong>Fill</strong> fills a closed area.','<strong>Eyedropper</strong> picks a colour from the picture.','<strong>Line, square and circle</strong> help you make neat shapes.','<strong>Light and shade</strong> make the colour lighter or darker.','<strong>Grid</strong> shows the single pixels.','Undo: 🪟 Ctrl + Z, 🍎 Cmd + Z.','Mirror mode helps with things that are the same on both sides, like a coin.']) + `<img src="${M('9c724534-29dd-40c4-89c1-74dbca616559.gif')}" alt="" style="max-width:75%"><img src="${M('43b3078d-a2f5-4085-8e7a-d183a0fcbd47.png')}" alt="" style="max-width:50%">`) +
    stuck('<p><strong>No empty slot?</strong> Find a work you published and downloaded. Clear its slot.</p><p><strong>My canvas is not 16 × 16.</strong> Make a new project and choose <strong>16 × 16</strong>.</p><p><strong>Pixel Studio doesn’t open.</strong> Draw on squared paper. You will upload a photo of your coin in card 9.</p>')
  },

  /* ---------- 3 ---------- */
  { title:'Simple shape, clear character ✨', html:
    cn('Simple shape, clear character', '12–15 · students on their own',
      'The student learns the rule of the course: a simple shape, but the character is still clear. Then puts the coin steps in order.',
      '“Which 2–3 features make your apple an apple?”',
      [['The order test says “wrong”','Ask: “What do you need before you can fill? What do you need before light and shadow?”']],
      'The order is right: outline → gold and a symbol → shadow → highlight.',
      'The student reads the three rules and does the test. One minute is enough.') +
    banner(H) +
    `<h1>Simple shape, clear character ✨</h1><p class="lead-line">⏱ 3 minutes · 🎨 Pixel path: 2 of 8</p>
     <img class="center-img" src="${M('623a08f5-ed39-4a2b-87cf-08e38fecccb8.jpg')}" alt="">
     <h2>Three rules</h2>` +
    ol(['<strong>Simplify the silhouette.</strong> Keep 2–4 main features.','<strong>Build diagonals with steps</strong> of single pixels.','<strong>Use few colours</strong> that match.']) +
    `<h2>✅ Put the coin steps in order</h2>` +
    order(['Add dark pixels on the shadow side.','Draw a stepped outline.','Add light pixels on the side where the light comes from.','Fill the coin with a base colour and add a symbol.']) +
    stuck('<p><strong>The test says the order is wrong.</strong> Think: what do you need before you can fill? Try again.</p>')
  },

  /* ---------- 4 ---------- */
  { title:'The outline ⬛', html:
    cn('The outline', '15–20 · students on their own',
      'The student draws a closed round outline on a clean 16×16 canvas: steps on the diagonals, space inside for a symbol.',
      'ask the student to zoom out: “Does it look round from far away?”',
      [['The circle is uneven','Compare the left and right halves. Mirror mode, or erase one half and draw it again.'],['The Circle tool gives a too smooth or too thin shape','Fine. Fix single pixels by hand with the Pencil.']],
      'The outline is closed (no gaps), dark, round. The diagonals are steps, no single pixels stick out. There is space for a symbol inside.',
      'The Circle tool or mirror mode is fine: a closed outline matters more than drawing by hand.') +
    banner(H) +
    `<h1>The outline ⬛</h1><p class="lead-line">⏱ 5 minutes · 🎨 Pixel path: 3 of 8</p>
     <img class="center-img" src="${M('19e6b412-ec0d-4bf1-91a2-b3b560022a1b.png')}" alt="" style="max-width:240px;image-rendering:pixelated">
     <h2>1. Pick a dark colour</h2><p>Clear your canvas. Choose a dark colour.</p>
     <h2>2. Draw a circle</h2><p>Draw it by hand, with the <strong>Circle</strong> tool or with mirror mode (cheat sheet: card 2).</p>
     <h2>✅ Check yourself</h2>` +
    checklist(['The outline is closed, with no gaps','The diagonals are made of steps','There is space inside for a symbol']) +
    waiting('Work on your crystal or heart.') +
    stuck('<p><strong>The outline looks uneven.</strong> Compare the left and right halves. Look for single pixels that stick out. Turn on mirror mode, or erase one half and draw it again.</p>')
  },

  /* ---------- 5 ---------- */
  { title:'Design and gold 🟡', html:
    cn('Design and gold', '20–28 · students on their own',
      'The student chooses a symbol and a gold style, does the palette test, fills the coin with gold and draws the symbol.',
      '“Why this symbol? What does your coin give in the game?”',
      [['The fill covered the whole canvas','There is a gap in the outline. Undo, find the gap, add the pixel, fill again.'],['The symbol doesn’t fit','A simpler symbol: 3–5 pixels high is enough.'],['Can’t choose a symbol','Star, lightning, heart or the first letter of the nickname.']],
      'The coin is filled with the main gold shade. The symbol is in the centre and clear when the student zooms out. The palette has at least three shades: dark, main, light.',
      'A star or the first letter as the symbol. The palette test can wait for the end of the lesson.') +
    banner(H) +
    `<h1>Design and gold 🟡</h1><p class="lead-line">⏱ 8 minutes · 🎨 Pixel path: 4 of 8</p>
     <h2>1. Choose your design</h2><p><strong>Symbol:</strong> a star, lightning, a heart, your first letter or your own idea.</p><p><strong>Gold:</strong> shiny, old or magic, in three shades: dark, main, light. Tool: <strong>Light and shade</strong>, card 2.</p>
     <h2>2. Drag each name to its palette</h2>` +
    dnd(['Gold coin','Ice crystal','Forest amulet'], [M('b3a9e6e6-43e6-4799-a72b-42675c586c14.jpg'), M('9b975230-3d50-49d1-9f87-dc07cddd9a54.jpg'), M('b75a2d1f-a4cb-4f3d-a126-1ed088ef5148.jpg')]) +
    `<h2>3. Fill with gold</h2>` + media(M('2ae68c74-e86c-47d7-8993-ce0a9348e050.png'), '<p>Take <strong>Fill</strong> and your main gold shade. Click inside the outline.</p>', 'narrow') +
    `<h2>4. Add your symbol</h2><p>Draw your symbol in the centre with the <strong>Pencil</strong>.</p>
     <h2>✅ Check yourself</h2>` + checklist(['Only the coin is gold, not the background','Zoomed out, I still see my symbol']) +
    waiting('Give your crystal or heart three shades.') +
    stuck('<p><strong>The fill covered the whole canvas.</strong> There is a gap in the outline. Undo (🪟 Ctrl + Z, 🍎 Cmd + Z), find the gap, add the missing pixel and fill again.</p><p><strong>My symbol doesn’t fit.</strong> Make it simpler: 3–5 pixels high is enough.</p>')
  },

  /* ---------- 6 ---------- */
  { title:'Light and depth 💡', html:
    cn('Light and depth', '28–35 · students on their own',
      'The student adds a shadow and a highlight. <strong>Light comes from the top left in every lesson of the course</strong>: the highlight is at the top left of the coin, the shadow at the bottom right. The same rule goes to the hero, the enemies and the background.',
      '“Where is your light coming from? Show me with your finger.”',
      [['The coin looks flat','The shadow and the main gold are too close. A darker shadow shade.'],['The highlight is a big white spot','Two or three light pixels are enough.'],['The AI mentor does not open','The three ideas in the toggle of the card.']],
      'A darker shade on the bottom and right sides inside the outline. A few light pixels at the top left. The test is done.',
      'A short shadow line on the bottom right and 2 light pixels at the top left are enough.') +
    banner(H) +
    `<h1>Light and depth 💡</h1><p class="lead-line">⏱ 7 minutes · 🎨 Pixel path: 5 of 8</p><p>☀️ In this course, light always comes from the <strong>top left</strong>.</p>
     <h2>1. Add a shadow</h2><p>Use your dark gold on the bottom and right sides, inside the outline.</p>
     <h2>2. Add a highlight</h2><p>Add 2–3 light pixels at the top left, not a big white spot.</p>
     <h2>✅ What does each one do?</h2>` +
    group([['Stepped outline','makes the shape neat'],['Shadow','shows the side that gets less light'],['Highlight','shows the part that gets the most light']]) +
    waiting('Give your crystal or heart a shadow and a highlight.') +
    spoiler('🤖 Stuck? Ask the AI mentor', '<p>Try alone first. Then open the <strong>AI mentor</strong> in the Studio. It sees your drawing and explains, but it does not draw for you.</p>' + example('Example', '“I’m drawing a 16 × 16 gold coin. Light comes from the top left. My coin looks flat. Tell me 3 things to check.”') + '<p><strong>The AI mentor doesn’t open?</strong> Check these 3 things: Is the shadow much darker than the main gold? Is the highlight only 2–3 pixels? Are the shadow and the highlight on opposite sides?</p>') +
    stuck('<p><strong>My coin still looks flat.</strong> Make the shadow shade darker.</p><p><strong>I painted over the outline.</strong> Undo (🪟 Ctrl + Z, 🍎 Cmd + Z) and paint only inside.</p>')
  },

  /* ---------- 7 ---------- */
  { title:'Bring your coin to life 🏁', html:
    cn('Bring your coin to life 🏁', '35–47 · the main work, students on their own',
      'The coin spins. Everyone makes 4 frames: the coin → narrow → the edge → narrow. 🟢 copies the silhouettes pixel by pixel from the scheme. 🟡 draws them from the widths only. 🔴 makes 6 frames, and the highlight moves with the turn. <strong>Spin widths:</strong> 🟢 and 🟡 your coin → 8 → 2 → 8 pixels wide, the height stays. 🔴 your coin → 10 → 6 → 2 → 6 → 10. Frame 4 is a copy of frame 2.',
      'at about minute 40, press Play with the student: “Does the height stay the same? Is the light still at the top left?”',
      [['Can’t find how to copy a frame','The duplicate frame button under the canvas, next to the frames.'],['Can’t move a frame to the end','Drag it in the frame strip. Doesn’t drag? Duplicate frame 2 when frame 3 is done: the copy goes after it.'],['The coin jumps up or down when it plays','The height changed in one frame. Compare the top and bottom rows with frame 1.'],['The spin looks like the coin gets thin, not turns','Keep the shadow on the right side in every frame. On the edge frame, a gold line with a dark side.'],['🟢 copying the scheme takes too long','Frames 1 and 2 already play as a turn. Finish frame 2, then card 8.']],
      '🟢 and 🟡 4 frames with the same height, the loop has no jump. 🔴 6 frames, the highlight is on the lit side of the coin in every frame. Short on time: 2 frames are enough.',
      'At the clock time you gave, the student finishes frame 2 and goes to card 8. Only one frame? The student publishes a PNG in card 9.') +
    banner(H) +
    `<h1>Bring your coin to life 🏁</h1><p class="lead-line">⏱ 12 minutes · 🎨 Pixel path: 6 of 8</p><p>Your coin spins: <strong>narrow, edge, narrow</strong>. The height stays.</p>
     <h2>Choose your level</h2>` +
    choice([['🟢 Copy the scheme','Copy each frame from the scheme, pixel by pixel. Then colour it like your coin.'],['🟡 Widths only','Don’t look at the scheme. Frame 2 is 8 pixels wide, frame 3 is 2 pixels. Find the shape yourself.'],['🔴 Spin in 6 frames','Widths: your coin → 10 → 6 → 2 → 6 → 10 pixels. The highlight moves with the turn.']]) +
    `<img class="center-img" src="${M('e616b4f1-6629-41d0-ab21-e60c275a874e.png')}" alt="Spin scheme">
     <h2>1. Duplicate the frame</h2>` + media(M('9a08c77d-6673-48c9-b985-0fffd72c6af7.png'), '<p>Click <strong>Duplicate frame</strong>. Now you have frame 2.</p>') +
    `<h2>2. Frame 2: the narrow coin</h2><p>Erase the sides. Draw the outline <strong>8 pixels wide</strong>, same height. Shadow on the right, light at the top left.</p><p>⏰ Is it the time your tutor gave you? Finish frame 2, then go to card 8.</p>
     <h2>3. Frame 3: the edge</h2><p>Duplicate frame 2. Make it <strong>2 pixels wide</strong>: a gold line with a dark right side.</p>
     <h2>4. Frame 4 and play</h2><p>Duplicate frame 2 and drag the copy to the end. Click <strong>Play</strong> and set the speed.</p>` +
    purple('⏳ <strong>Finished early?</strong> Try the next level or draw a sparkling crystal.') +
    `<img class="center-img" src="${M('8c4d1ccc-8a8d-435d-bc5a-696112734647.gif')}" alt="" style="max-width:120px;image-rendering:pixelated">` +
    stuck('<p><strong>I can’t find Duplicate frame.</strong> Look under the canvas, next to the frames.</p><p><strong>The coin jumps up or down.</strong> The height changed in one frame. Compare the top and bottom rows with frame 1.</p><p><strong>It looks thin, not turning.</strong> Keep the shadow on the right side in every frame.</p>')
  },

  /* ---------- 8 ---------- */
  { title:'Check your animation ✅', html:
    cn('Check your animation', '47–50 · students on their own',
      'The student plays the animation and checks it with the list. Fixes one thing if needed.',
      '“Which point was the hardest to tick?”',
      [['The coin jumps in the loop','The height changed in one frame. Compare the top and bottom rows with frame 1.'],['Only one frame','Fine, short on time. Card 9: publish a PNG.']],
      'All points are ticked, or the student knows which one is not and why.',
      'One Play and the list. Fixes only for a jump up or down.') +
    banner(H) +
    `<h1>Check your animation ✅</h1><p class="lead-line">⏱ 3 minutes · 🎨 Pixel path: 7 of 8</p>` +
    media(M('f3a19d95-0878-4094-9a4b-093186042076.gif'), '<p>Click <strong>Play</strong>. Watch it 3 times and tick what is true.</p>', 'narrow') +
    checklist(['It’s clearly a gold coin','The height is the same in every frame','The shadow is on the right in every frame','The speed feels right','The loop has no sudden jump']) +
    stuck('<p><strong>The coin jumps up or down.</strong> Compare the top and bottom rows of each frame with frame 1 and fix them.</p><p><strong>I have only one frame.</strong> That’s OK. In card 9, save and publish a PNG.</p>')
  },

  /* ---------- 9 ---------- */
  { title:'Save and publish 💾', html:
    cn('Save and publish', '50–55 · students on their own',
      'The student saves the GIF on the computer, publishes the coin in Sparks (private is fine) and pastes the link here. <strong>Why the file:</strong> a published Pixel Studio drawing does not open in the Studio again. To change it later, the student imports the saved file into a new canvas.',
      'open the link the student pasted.',
      [['Can’t find the GIF on the computer','The Downloads folder. Already published? Open the coin in Sparks and download it from its page.'],['Doesn’t know which audience to choose','Private is fine. You see it anyway.'],['Only one frame','Save a PNG instead of a GIF, then publish.'],['Pixel Studio never opened','The student uploads a photo of the paper coin.']],
      'The link opens the coin in Sparks. The GIF (or PNG) is on the computer: ask the student to show the file.',
      'Publishing is never cut. If time is out, finish publishing in the show, card 10.') +
    banner(H2) +
    `<h1>Save and publish 💾</h1><p class="lead-line">⏱ 5 minutes · 🎨 Pixel path: 8 of 8</p>
     <h2>1. Save the GIF on your computer</h2>` +
    media(M('993b55f8-6f64-410d-a5c9-28b5825a09fd.png'), '<p>Click the download button at the top. Choose <strong>GIF</strong> and save it in <strong>Downloads</strong>. Only one frame? Choose <strong>PNG</strong>.</p>') +
    `<p>Keep this file: a published coin doesn’t open in the Studio again.</p><h2>2. Publish in Sparks</h2>` +
    media(M('abaf9cc9-5940-4631-b366-3621d12e3c6e.png'), '<p>Click <strong>Publish</strong> at the top right. Write one line about your coin. <strong>Private</strong> is fine. Click <strong>Publish</strong>.</p>') +
    `<h2>3. Paste the link to your coin</h2><p>Open your coin in Sparks. Copy the address from the browser.</p>` +
    input('Paste the link to your coin in Sparks') + `<p>Click <strong>Submit</strong>!</p><p>🖍 <strong>No Pixel Studio today?</strong> Upload a photo of your paper coin instead.</p>` + fileBox() +
    stuck('<p><strong>I can’t find my GIF.</strong> Look in <strong>Downloads</strong>. Already published? Open your coin in Sparks and download it from its page.</p><p><strong>Which audience?</strong> Choose <strong>Private</strong>. Your tutor can still see it.</p>')
  },

  /* ---------- 10 ---------- */
  { title:'Coins and next time 🪙', html:
    tnotes(`<h2>Card “Coins and next time”</h2><p><strong>⏱ 55–60 · closing, with you</strong></p>${ol(['<strong>55–57 · The show.</strong> Watch the coin with the student. Feedback: name + what worked + one tip. “Alex, your lightning symbol is clear even when small. Tip: make the shadow one shade darker.” Don’t compare students.','<strong>57–58 · Coins.</strong> Ask how many coins the student has.','<strong>58–59 · Reflection.</strong> “Which step went best? What would you change in your next game asset?”','<strong>59–60 · Homework and next time</strong> in one sentence each.'])}<p><strong>Success:</strong> the coin is clear, it spins, the work is published and the file is saved.</p>`) +
    banner(H2) +
    `<h1>Coins and next time 🪙</h1><p>Show your tutor your coin.</p><h2>Take a coin for each step you did</h2>` +
    checklist(['🪙 I made a 16 × 16 canvas','🪙 I drew a stepped outline','🪙 I added gold, a symbol, a shadow and a highlight','🪙 My coin spins','🪙 I saved and published my coin']) +
    media(M('76f8f901-e3eb-4530-85ca-9bcf13cc0ab3.gif'), '<p>💬 Tell your tutor: which step went best?</p>', 'narrow') +
    `<h2>🚀 What’s next?</h2>` + cols(['<h3>🔭 Next time</h3>Your own anime hero on a 64 × 64 canvas.', '<h3>⚡ Homework</h3>A cloud or a bush for your game. About 20 minutes.'])
  },

  /* ---------- 11 ---------- */
  { title:'Homework: a background element ⛅', html:
    tnotes(`<h2>Card “Homework”</h2><p><strong>🎯</strong> A 32×32 cloud or bush for the runner, with the lesson’s steps: outline, fill, shadow, highlight, light from the top left. Published in Sparks (private is fine), PNG saved on the computer.</p><p><strong>Check:</strong> the link opens. The silhouette is clear without a label. At least one dark and one light shade, light from the top left. 🟡 both objects. 🔴 a 2-frame GIF.</p><p><strong>Feedback:</strong> name + what worked + one tip.</p>`) +
    banner(H2) +
    `<h1>Homework: a background element ⛅</h1><p>Make one small part of your game world, not a whole background.</p>` +
    media(M('e2c57e0a-1318-4cc7-b547-f3c5eac1b09f.jpg'), '<p>A cloud or a bush, on a <strong>32 × 32</strong> canvas. Use the same steps as for your coin: outline, fill, shadow, highlight. Light from the top left!</p>') +
    `<h2>1. Choose your level</h2>` +
    choice([['🟢 One object','A cloud or a bush.'],['🟡 Two objects','A cloud and a bush, with the same outline colour and the same light.'],['🔴 It moves','Add a second frame: the bush moves in the wind, or the cloud floats 1 pixel. Save it as a GIF.']]) +
    `<h2>2. Save and publish</h2><p>Save a <strong>PNG</strong> on your computer (a GIF for 🔴). Then <strong>Publish</strong> in Sparks, <strong>Private</strong> is fine.</p>
     <h2>3. Paste the link</h2>` + input('Paste the link to your work in Sparks') + `<p>Click <strong>Submit</strong>!</p>
     <h2>✅ Check yourself</h2>` + checklist(['The shape is clear without a label','It has a dark shade and a light shade','Light comes from the top left','The file is saved on my computer'])
  }
  ];
};

/* =========================================================
   GUIDED TOUR STEPS
   Translate title, text and btn. Keep target / accept / read / side / wide / next / last as they are.
   ========================================================= */
CONTENT.guide = [
  { title:'Welcome to the classroom', next:true,
    text:'This is <b>Classroom</b>, from your view as the tutor. Sofia has joined a lesson with the <b>new format</b>.<br><br>Everything you need to teach the lesson lives <b>inside the lesson cards</b>. Let’s open them.<br><br><small>Use <b>← Back</b> and <b>Next →</b> to move through the guide at any time.</small>' },
  { title:'Open the lesson materials', target:'.tb-group', accept:['openTasks','toggleDropdown'],
    text:'The lesson materials are in <b>Assignments</b>. Click <b>Assignments</b>.' },
  { title:'Choose the first card', target:'#dd-0', accept:['pickActivity:0'],
    text:'This is the list of cards of the lesson, in order: 10 cards and the homework.<br><br>Click the <b>first card</b>.' },
  { title:'Two views of the same card', next:true, wide:true,
    text:'Before you go on: you and Sofia are on the same card, but you don’t see the same thing.' +
      `<div class="views">
        <div class="view"><div class="vh">👩‍🏫 What <b>you</b> see</div>
          <div class="mock"><div class="m-tn">Teacher notes<small>only for you</small></div><div class="mk-c">Card content</div></div></div>
        <div class="view"><div class="vh">👧 What <b>Sofia</b> sees</div>
          <div class="mock"><div class="mk-c">Card content</div></div></div>
      </div>` +
      '<ul class="c-list"><li>The boxes with the <b>orange dashed border</b> are the <b>Teacher notes</b>. In this course they are at the <b>top</b> of each card.</li><li>Only you see them. Sofia sees only the card content.</li><li>Every card has its own notes: read them before the lesson.</li></ul>' },
  { title:'The notes for the whole lesson', target:'#taskScroll', side:true, read:{ scope:'#tn-first' },
    text:'The first card starts with the notes for the <b>whole lesson</b>: how it goes, the <b>main result 🏁</b> and five sections — the <b>lesson route</b> with the minutes, what to do when you’re <b>short on time</b>, what a student does <b>while waiting</b>, what to check <b>before the lesson</b> and what to do <b>if the tech fails</b>.<br><br><b>Open every section</b> and <b>scroll to the end of the notes</b>.' },
  { title:'The opening and what Sofia sees', target:'#taskScroll', side:true, read:{},
    text:'Next come the notes of <b>this card</b>: the opening, step by step — sound and video, the goal, the clock time and the sign-in to Sparks.<br><br>Below is the card as <b>Sofia</b> sees it. Scroll through the <b>whole card</b>.' },
  { title:'Lead the group', target:'#leadToggle', accept:['toggleLead'],
    text:'Now turn on <b>Lead the group</b>. Only you have this switch.' +
      `<div class="lead-demo">
        <div><span class="ld-sw"></span><b>OFF</b> — you move to another card, and Sofia stays where she was.</div>
        <div><span class="ld-sw on"></span><b>ON</b> — every card you open and every scroll you make, Sofia sees at the same time.</div>
      </div>` +
      'Click the switch.' },
  { title:'Sofia is following you', target:'.vt.student', next:true,
    text:'<b>Lead the group</b> is on ✅ Sofia’s picture now says <b>Following the teacher</b>.<br><br>Use it whenever you go through a card together, so Sofia always sees the same card as you.' },
  { title:'Next card', target:'#btnNext', accept:['nextTask'],
    text:'The arrow pointing right takes you to the <b>next card</b>. Click it.' },
  { title:'Notes in every card', target:'#taskScroll', side:true, read:{},
    text:'Every card’s notes have the same shape:<ul class="c-list"><li>⏱ the <b>time</b> of the card,</li><li>🎯 its <b>goal</b>,</li><li>👀 a <b>check-in question</b> to ask,</li><li>and three sections: <b>If a student asks for help</b> · <b>How to know it worked</b> · <b>If a student is behind</b>.</li></ul>Read the card to the end.' },
  { title:'Keep going', target:'#btnNext', accept:['nextTask'],
    text:'Click <b>Next task</b> to go to the next card.' },
  { title:'An interactive activity', target:'#taskScroll', side:true, read:{},
    text:'This card has an interactive activity: <b>put the steps in order</b>. Activities like this — tests, ordering, matching, drag and drop — <b>save the result automatically</b> on Sofia’s platform.<br><br>Remember: Sofia must do them on <b>her own</b> platform. Scroll to the end of the card.' },
  { title:'Jump to any card', target:'#btnList', accept:['toggleDropdown'],
    text:'You can jump straight to any card. Click the <b>list icon</b> next to Assignments.' },
  { title:'Open “Save and publish”', target:'#dd-8', accept:['pickActivity:8'],
    text:'Click <b>“Save and publish”</b>, card 9.' },
  { title:'Publish, paste the link, Submit', target:'#taskScroll', side:true, read:{}, last:true, btn:'Finish Part 1 ✓',
    text:'Here Sofia saves her work, publishes it in Sparks and pastes the link.<br><br>A <b>link field needs Submit</b>: if Sofia doesn’t click it, the link never reaches you. Publishing in Sparks and pasting the link are <b>two different steps</b> — remind her of both.<br><br>Scroll to the end of the card to finish Part 1.' }
];

/* =========================================================
   FINISH SCREEN
   ========================================================= */
CONTENT.finish = {
  kicker: 'Part 1 complete',
  title: '🎓 This is a new-format lesson in Classroom',
  intro: 'You’ve seen how a lesson with the new format looks from the tutor’s view:',
  steps: [
    'The lesson is a series of <b>cards</b> in <b>Assignments</b>.',
    'The <b>Teacher notes</b> are inside each card and only <b>you</b> see them. The first card has the notes for the whole lesson.',
    'Every card’s notes: ⏱ time, 🎯 goal, 👀 a check-in question, and what to do if a student needs help or is behind.',
    '<b>Lead the group</b> makes the students follow the card you open.',
    'Interactive activities save automatically; <b>links and files need Submit</b>.'
  ],
  tip: '<b>Part 2:</b> three live situations. Sofia will ask for help — you have <b>30 seconds</b> to solve each one.',
  explore: 'Explore the classroom freely →'
};
