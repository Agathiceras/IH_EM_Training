/* ============================================================
   Classroom simulator · PART 2 (live situations) · ENGLISH texts
   Shared by every course. The engine is assets/game.js.
   Translate only the text inside quotes / backticks. Keep {placeholders}, HTML tags,
   file names and the credentials unchanged.
   ============================================================ */
window.GAME_TEXT = {
  startPart2: 'Start Part 2: live situations →',
  backCourses: '← Choose another course',
  shareTip: 'Share screen',
  annotTip: 'Annotate',
  chatTip: 'Chat',
  part: 'Part 2 · Situation {n}/{total}',
  score: '⭐ {n}/{total}',
  timer: '⏱ {s}s',
  goBo: '🗂️ Go to the BO',
  boHint: '💡 <b>Hint:</b> Sofia’s login and password are in her profile in the <b>BO</b>. Click <b>Go to the BO</b> ↗',

  intro: {
    kicker: 'Part 2',
    title: '🎮 Live situations',
    text: 'Now the lesson is live. Sofia will ask you for help <b>three times</b>. Listen to her and solve each situation with the tools of Classroom.',
    rules: [
      '🔊 <b>Turn up the volume</b> and listen carefully: Sofia speaks.',
      '⏱ You have <b>30 seconds</b> for each situation. The time starts when she finishes speaking.',
      '🧰 Use what you’d use in a real lesson: the <b>chat</b>, <b>screen sharing</b> and the <b>annotation</b> tool, <b>Lead the group</b>… and the <b>BO</b> when you need it.',
      '⭐ Each situation you solve gives you one point. You need <b>at least 2 of 3</b> to finish the simulator.'
    ],
    btn: 'Start situation 1 →'
  },

  alert: '🔔 <b>Sofia needs help!</b> You have <b>30 seconds</b> to solve it.',
  sharing: '🔴 You are sharing your screen',
  stopShare: 'Stop sharing',
  annotOn: '✏️ Annotation on: click on the screen to point at something.',
  annotNeedsShare: 'Share your screen first to use the annotation tool.',
  chatTitle: 'Chat',
  chatPh: 'Write a message…',
  send: 'Send',
  you: 'You',

  situations: [
    { audio: 'audio/Situation_1.mp3',
      says: 'I need help, please! I can’t find where to see the activities. I can only see your camera.',
      badge: '📷 Classroom view',
      reply: 'Oh, I see it now! I’m in Assignments. Thank you! 😊',
      win: { title: 'Great choice!', text: 'Sofia was still in the <b>Classroom</b> view, where she only sees the cameras. The activities are in the <b>Assignments</b> tab, and now she’s there.' },
      fail: { title: 'Good try!', text: 'Sofia was still in the <b>Classroom</b> view, so she only saw the cameras. What you could have done:',
        options: ['💬 <b>Write in the chat</b> that she should open the <b>Assignments</b> tab.', '🖥️ <b>Share your screen</b> and, with the <b>annotation</b> tool, point at the <b>Assignments</b> tab.'] } },
    { audio: 'audio/Situation_2.mp3',
      says: 'I need help! I’m trying to log in to my Kodland Sparks account, but I don’t know my password.',
      badge: '🖥️ Sharing her screen',
      reply: 'It worked! I’m in Kodland Sparks! 🎉',
      win: { title: 'Great choice!', text: 'You found Sofia’s credentials in her <b>BO profile</b>, copied them and sent them in the <b>chat</b>. She’s now in Kodland Sparks.' },
      fail: { title: 'Good try!', text: 'Sofia didn’t have her login and password. What you could have done:',
        options: ['🗂️ Go to the <b>BO</b> and open <b>Sofia’s profile</b>.', '🔒 Click the <b>lock icon</b> to copy her login and password.', '💬 Go back to Classroom, <b>paste them in the chat</b> (Ctrl + V) and send them.'] } },
    { audio: 'audio/Situation_3.mp3',
      says: 'I need help! I’m lost. The activity I’m seeing on my screen doesn’t match what you’re explaining.',
      badge: '👀 On another card',
      reply: 'Now I see the same card as you! 👍',
      win: { title: 'Great choice!', text: 'Sofia was in Assignments, but she wasn’t <b>following</b> you. With <b>Lead the group</b> on, she sees the same card as you, wherever you go.' },
      fail: { title: 'Good try!', text: 'Sofia was in Assignments, but on another card: she wasn’t following you. What you could have done:',
        options: ['🔗 Turn on <b>Lead the group</b> (follow mode): Sofia sees the same card as you, and when you move, she moves too.'] } }
  ],
  next: 'Next situation →',
  seeResult: 'See my result →',

  /* The student’s profile in the BO (fictional data) */
  bo: {
    badge: '🧪 SIMULATION — Kodland Training (fictional data)',
    back: '← Back to Classroom',
    backStudents: 'Back to Students',
    name: 'Sofia Reyes',
    age: 'Age: 10', gender: 'Child gender: Female', sen: 'SEN: No', balance: 'Lesson Balance: 14', last: 'Last seen: Today',
    family: 'Family information', parentTab: 'Parent', membersTab: 'Family Members 0',
    parent: 'Parent’s name: Laura Reyes', phone: '+1 555 010 2030', email: 'laura.reyes.demo@example.com', country: '🇺🇸 United States', currency: 'Currency: USD', local: 'Local time: 16:05',
    comments: 'Comments', more: 'More Info',
    comment: { role: 'CS', name: 'Customer Service', text: 'Sofia loves music and games. First mini-course: she is very excited about creating her own projects.', time: '3 days ago' },
    linkTip: 'Login link to the platform', credsTip: 'Copy login and password', gearTip: 'Settings',
    tabs: ['💰 Wallet', '📋 Trial Class', '👥 Groups', '📊 Progress', '🔧 HUB Projects', '✨ Extra Lessons', '📝 Feedback'],
    copied: '🔒 Student login and password copied to the clipboard.',
    linkMsg: 'This copies a direct login link. Sofia needs her login and password: try the lock icon.',
    other: 'Not needed for this situation.',
    /* What the lock icon copies. Keep the login and the password exactly as they are. */
    creds: 'Login: reya77846\nPassword: UG6svVk5X6',
    login: 'reya77846', password: 'UG6svVk5X6'
  },

  end: {
    kicker: 'Simulator complete',
    title: '🏆 You’ve completed the Classroom simulator!',
    score: 'You solved {n} of {total} situations.',
    text: '<p>Now close this window with <b>✕ Close</b> at the top and answer the <b>final survey</b> in the training.</p>',
    replay: '↺ Play the situations again',
    explore: 'Explore the classroom freely →',
    /* Fewer than 2 points: the simulator is not finished */
    failKicker: 'Not finished yet',
    failTitle: '🔁 Almost! Try the situations again',
    failText: '<p>You need <b>at least 2 of 3</b> situations solved to finish the simulator.</p><p>🔊 <b>Turn up the volume</b> and listen carefully to what Sofia says — then think: which Classroom tool solves it?</p>',
    tryAgain: '↺ Try the situations again'
  }
};
