/* =====================================================================
   Classroom simulator · PART 2 — live situations (shared by every course)
   Texts: assets/game-en.js (window.GAME_TEXT). Loaded after the simulator's own script,
   so it uses its globals: S, T, I, $, render, perform, curRoom, modal, closeModal, reportDone.
   Situations (30 seconds each, the timer starts when the student stops speaking):
     1 · Sofia only sees the cameras   → chat “Assignments” OR share screen + annotate the Assignments tab
     2 · Sofia can’t log in to Sparks   → BO profile → copy credentials → paste them in the chat and send
     3 · Sofia sees another card        → turn on Lead the group
   ===================================================================== */
(function(){
  const G = window.GAME = {};
  const t = G.t = window.GAME_TEXT;
  const SIT = t.situations, N = SIT.length, TIME = 30;
  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => v[k] !== undefined ? v[k] : m);
  const st = G.st = { sit:-1, live:false, left:TIME, score:0, solved:[], sharing:false, annot:false, chatOpen:false, unread:false, stuShare:null, clip:'', boOpen:false, msgs:[] };
  let timer = null, later = [];
  const wait = (fn, ms) => later.push(setTimeout(fn, ms));
  const clearAll = () => { clearInterval(timer); timer = null; later.forEach(clearTimeout); later = []; };
  const audio = new Audio();

  /* ---------- fixed layers (outside #app, so render() doesn’t rebuild them) ---------- */
  document.body.insertAdjacentHTML('beforeend', `
    <div id="gnote"></div>
    <div id="gshare"><span>${t.sharing}</span><button id="gStop">${t.stopShare}</button></div>
    <div id="gdraw"></div>
    <div id="gchat"><div class="gc-h"><b>${t.chatTitle}</b><button id="gChatX">✕</button></div><div class="gc-list" id="gcList"></div>
      <div class="gc-in"><input id="gcInput" placeholder="${t.chatPh}" autocomplete="off"><button id="gcSend">${t.send}</button></div></div>
    <div id="gbo"></div>
    <div id="gbohint"></div>`);
  const $g = s => document.querySelector(s);

  /* ---------- hooks used by the simulator ---------- */
  G.hudHTML = () => st.sit < 0 || st.sit >= N ? '' :
    `<span class="hud-chip mode">${fill(t.part, { n:st.sit + 1, total:N })}</span><span class="hud-chip gtime ${st.live && st.left <= 10 ? 'low' : ''}" id="gTimer">${fill(t.timer, { s:st.live ? st.left : TIME })}</span><span class="hud-chip">${fill(t.score, { n:st.score, total:N })}</span>`;
  G.headerBtns = () => st.sit === 1 && st.live ? `<button class="hdr-bo" id="gBoBtn">${t.goBo}</button>` : '';
  G.tileBadge = () => S.phase === 'game' && st.sit >= 0 && st.sit < N && !st.solved[st.sit] ? `<span class="follow-badge alone">${SIT[st.sit].badge}</span>` : '';
  G.stageHTML = () => {
    if (!st.stuShare) return '';
    return `<div class="stage tasks"><div class="share gshare-view"><span class="gsv-tag">🖥️ ${T.student} · ${SIT[1].badge.replace(/^\S+\s/, '')}</span><img src="${st.stuShare}" alt=""></div>
      <div class="right-col">${teacherTile()}${studentTile(S.room)}</div></div>`;
  };
  G.tool = action => {
    if (action === 'chat'){ st.chatOpen = !st.chatOpen; st.unread = false; drawChat(); }
    if (action === 'share'){ st.sharing = !st.sharing; if (!st.sharing) setAnnot(false); drawShare(); }
    if (action === 'annot'){
      if (!st.sharing){ note('🖍️ ' + t.annotNeedsShare, 2600); return; }
      setAnnot(!st.annot);
    }
  };
  G.onAction = action => {
    if (st.sit === 2 && st.live && action === 'toggleLead' && curRoom().lead) win(2);
  };

  /* ---------- small UI helpers ---------- */
  function note(html, ms){ const n = $g('#gnote'); n.innerHTML = html; n.classList.add('show'); clearTimeout(note.t); if (ms) note.t = setTimeout(() => n.classList.remove('show'), ms); }
  const hideNote = () => $g('#gnote').classList.remove('show');
  function drawShare(){ $g('#gshare').classList.toggle('show', st.sharing); if (!st.sharing) $g('#gdraw').innerHTML = ''; }
  function setAnnot(on){ st.annot = on; document.body.classList.toggle('g-annot', on); if (on) note(t.annotOn, 3000); render(); }
  function drawChat(){
    const c = $g('#gchat'); c.classList.toggle('show', st.chatOpen);
    $g('#gcList').innerHTML = st.msgs.map(m => `<div class="gm ${m.me ? 'me' : ''}"><b>${m.me ? t.you : T.student}</b><span>${m.text.replace(/</g, '&lt;').replace(/\n/g, '<br>')}</span></div>`).join('');
    $g('#gcList').scrollTop = 1e6;
    if (st.chatOpen) setTimeout(() => $g('#gcInput').focus(), 50);
    const b = document.getElementById('btnChat'); if (b){ b.classList.toggle('on-blue', st.chatOpen); const u = b.querySelector('.unread'); if (u && !st.unread) u.remove(); }
  }
  function studentSays(text){ st.msgs.push({ me:false, text }); if (!st.chatOpen) st.unread = true; drawChat(); render(); }
  function updateHud(){ const el = document.getElementById('gTimer'); if (el){ el.textContent = fill(t.timer, { s:st.left }); el.classList.toggle('low', st.left <= 10); } }

  /* ---------- the flow ---------- */
  G.intro = () => {
    clearAll(); audio.pause();
    S.phase = 'game';
    Object.assign(st, { sit:-1, live:false, score:0, solved:[], stuShare:null, msgs:[], unread:false, early:false });
    st.sharing = false; setAnnotQuiet(false); drawShare(); st.chatOpen = false; drawChat(); closeBo();
    const r = curRoom(); r.mode = 'tasks'; if (r.activity === null) r.activity = 0; r.lead = false; S.following = false; S.dropdown = false;
    render();
    const I2 = t.intro;
    modal(`<div class="m-card info recap"><div class="rc-kicker">${I2.kicker}</div><h2>${I2.title}</h2><p>${I2.text}</p>
      <ul class="rc-steps g-rules">${I2.rules.map((x, i) => `<li style="animation-delay:${0.1 + i * 0.25}s"><span>${x}</span></li>`).join('')}</ul>
      <div class="btns"><button class="btn-y" id="gGo">${I2.btn}</button></div></div>`);
    $g('#gGo').onclick = () => { closeModal(); startSit(0); };
  };
  function setAnnotQuiet(on){ st.annot = on; document.body.classList.toggle('g-annot', on); }

  function startSit(i){
    clearAll(); hideNote();
    st.sit = i; st.live = false; st.left = TIME; st.stuShare = null; st.boSeen = false; hideBoHint();
    const r = curRoom();
    if (i === 2){ r.mode = 'tasks'; r.lead = false; S.following = false; }   // Sofia is not following you
    if (i === 1) st.stuShare = 'Media/sparks/2.png';                         // Sofia shares her screen: the Sparks login error
    render();
    // Sofia speaks: the audio and a caption; the 30 seconds start when she stops
    const S1 = SIT[i], cap = $('#caption');
    cap.innerHTML = `<span class="eq"><i></i><i></i><i></i><i></i></span><span><span class="who">${T.student}:</span> ${S1.says}</span>`;
    cap.style.display = 'flex';
    let started = false;
    const go = () => { if (started) return; started = true; cap.style.display = 'none'; startTimer(); };
    audio.src = S1.audio; audio.currentTime = 0;
    audio.onended = () => wait(go, 300);
    audio.play().catch(() => wait(go, 6000));
    wait(go, 12000);   // safety net if the audio can’t play
  }
  function startTimer(){
    st.live = true; st.left = TIME; render();
    if (st.sit === 0 && st.early){ st.early = false; win(0); return; }
    note(t.alert, 4000);
    if (st.sit === 1) wait(showBoHint, 1500);   // situation 2: make the BO button impossible to miss
    timer = setInterval(() => { st.left--; updateHud(); if (st.left <= 0) lose(st.sit); }, 1000);
  }
  function stopTimer(){ clearInterval(timer); timer = null; st.live = false; hideBoHint(); }

  function win(i){
    if (st.sit !== i || !st.live || st.solved[i]) return;
    stopTimer(); st.solved[i] = true; st.score++;
    const r = curRoom();
    if (i === 1){ st.stuShare = 'Media/sparks/3.png'; wait(() => { st.stuShare = 'Media/sparks/4.png'; render(); }, 1300); }
    render();
    wait(() => studentSays(SIT[i].reply), i === 1 ? 1800 : 900);
    // 3 seconds later: the congratulations
    wait(() => {
      const W = SIT[i].win;
      modal(`<div class="m-card good"><div class="m-icon">🎉</div><h2>${W.title}</h2><p>${W.text}</p><p class="g-pts">+1 ⭐</p>
        <div class="btns"><button class="btn-y" id="gNext">${i < N - 1 ? t.next : t.seeResult}</button></div></div>`);
      $g('#gNext').onclick = () => { closeModal(); after(i); };
    }, 3000);
  }
  function lose(i){
    if (st.sit !== i || st.solved[i]) return;
    stopTimer(); render();
    const F = SIT[i].fail;
    modal(`<div class="m-card info debrief"><div class="m-icon" style="text-align:center">💪</div><h2>${F.title}</h2><p>${F.text}</p>
      <ul class="rc-steps">${F.options.map((x, k) => `<li style="animation-delay:${0.1 + k * 0.25}s"><span>${x}</span></li>`).join('')}</ul>
      <div class="btns"><button class="btn-y" id="gNext">${i < N - 1 ? t.next : t.seeResult}</button></div></div>`);
    $g('#gNext').onclick = () => { closeModal(); after(i); };
  }
  function after(i){
    st.stuShare = null; st.sharing = false; setAnnotQuiet(false); drawShare(); closeBo();
    if (i < N - 1) startSit(i + 1); else end();
  }
  const PASS = 2;   // at least 2 of the 3 situations solved to finish
  function end(){
    clearAll(); st.sit = N; st.live = false;
    const E = t.end;
    if (st.score < PASS){
      render();
      modal(`<div class="m-card info recap" style="text-align:center"><div class="rc-kicker">${E.failKicker}</div><h2>${E.failTitle}</h2>
        <div class="g-stars">${Array.from({ length:N }, (_, k) => k < st.score ? '⭐' : '☆').join(' ')}</div>
        <p><b>${fill(E.score, { n:st.score, total:N })}</b></p>${E.failText}
        <div class="btns"><button class="btn-y" id="gAgain">${E.tryAgain}</button></div></div>`);
      $g('#gAgain').onclick = () => { closeModal(); G.intro(); };
      return;
    }
    S.phase = 'done'; render();
    if (typeof reportDone === 'function') reportDone();
    modal(`<div class="m-card info recap" style="text-align:center"><div class="rc-kicker">${E.kicker}</div><h2>${E.title}</h2>
      <div class="g-stars">${Array.from({ length:N }, (_, k) => k < st.score ? '⭐' : '☆').join(' ')}</div>
      <p><b>${fill(E.score, { n:st.score, total:N })}</b></p>${E.text}
      <div class="btns"><button class="btn-p" id="gAgain">${E.replay}</button><button class="btn-y" id="gFree">${E.explore}</button></div></div>`);
    $g('#gAgain').onclick = () => { closeModal(); G.intro(); };
    $g('#gFree').onclick = closeModal;
  }

  /* ---------- chat: Enter or Send; Ctrl + V pastes the copied credentials ---------- */
  // Situation 1: any message that sends Sofia to the Assignments tab counts, typos included
  // (assignment, asignment, asisgment, assigments, asignaciones, tareas, tasks…)
  const ASSIGN = /a+s+i*s*[gn]+|as+i+[gs]+|tare|task|activ/i;
  function sendChat(){
    const inp = $g('#gcInput'), text = inp.value.trim(); if (!text) return;
    st.msgs.push({ me:true, text }); inp.value = ''; drawChat();
    if (S.phase !== 'game') return;
    // Written while Sofia is still speaking: it counts as soon as the 30 seconds start
    if (st.sit === 0 && !st.live && !st.solved[0] && ASSIGN.test(text)){ st.early = true; return; }
    if (!st.live) return;
    if (st.sit === 0 && ASSIGN.test(text)) win(0);
    if (st.sit === 1 && text.includes(t.bo.login) && text.includes(t.bo.password)) win(1);
  }
  $g('#gcSend').onclick = sendChat;
  $g('#gcInput').addEventListener('keydown', e => { if (e.key === 'Enter'){ e.preventDefault(); sendChat(); } });
  // If the browser blocked the real clipboard, paste what the BO copied
  $g('#gcInput').addEventListener('paste', e => {
    const txt = e.clipboardData && e.clipboardData.getData('text');
    if (!txt && st.clip){ e.preventDefault(); const inp = e.target; inp.value = (inp.value + ' ' + st.clip.replace(/\n/g, ' · ')).trim(); }
  });
  $g('#gChatX').onclick = () => { st.chatOpen = false; drawChat(); };
  $g('#gStop').onclick = () => { st.sharing = false; setAnnotQuiet(false); drawShare(); render(); };

  /* ---------- annotation: while it’s on, a click draws a mark instead of clicking ---------- */
  document.addEventListener('click', e => {
    if (!st.annot) return;
    if (e.target.closest('#btnAnnot,#btnShare,#gshare,#gnote,#gchat,#modal,#gbo')) return;
    e.preventDefault(); e.stopPropagation();
    const layer = $g('#gdraw'), tab = e.target.closest('.tb-group');
    if (tab){
      const r = tab.getBoundingClientRect();
      layer.insertAdjacentHTML('beforeend', `<i class="g-ring" style="left:${r.left - 10}px;top:${r.top - 10}px;width:${r.width + 20}px;height:${r.height + 20}px"></i>`);
      if (st.sit === 0 && st.live && st.sharing) win(0);
    } else {
      layer.insertAdjacentHTML('beforeend', `<i class="g-dot" style="left:${e.clientX - 9}px;top:${e.clientY - 9}px"></i>`);
    }
  }, true);

  /* ---------- the BO: the student’s profile (copy of the Refunds BO simulation, step 6) ---------- */
  const BI = {
    back:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    link:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.5-1.5"/></svg>',
    lock:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    gear:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
    person:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/></svg>',
    book:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 5c2-1 5-1 7 0v14c-2-1-5-1-7 0V5Z"/><path d="M20 5c-2-1-5-1-7 0v14c2-1 5-1 7 0V5Z"/></svg>',
    users:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.3"/><path d="M2.5 21c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><circle cx="17.5" cy="8.5" r="2.6"/><path d="M15 15.3c2.7.4 4.8 2.3 5.5 5.7"/></svg>',
    grad:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3 2 8l10 5 10-5-10-5Z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>'
  };
  function openBo(){
    const B = t.bo, ini = B.name.split(' ').map(w => w[0]).join('').slice(0, 2);
    $g('#gbo').innerHTML = `<div class="bo-app">
      <aside class="bo-side"><div class="bo-logo">K</div><span>${BI.person}</span><span>${BI.book}</span><span>${BI.users}</span><span class="on">${BI.grad}</span></aside>
      <div class="bo-main">
        <header class="bo-top"><span class="bo-badge">${B.badge}</span><button class="bo-back" id="gBoBack">${B.back}</button></header>
        <div class="bo-content">
          <a class="bo-backlink">${BI.back} ${B.backStudents}</a>
          <div class="bo-row">
            <div class="bo-card" style="text-align:center"><div class="bo-av">${ini}</div><div class="bo-name">${B.name}</div>
              <div class="bo-f c">${B.age}</div><div class="bo-f c">${B.gender}</div><div class="bo-f c">${B.sen}</div><div class="bo-f c">${B.balance}</div><div class="bo-f c">${B.last}</div></div>
            <div class="bo-card"><h3>${B.family}</h3><div class="bo-sub"><a class="on">${B.parentTab}</a><a>${B.membersTab}</a></div>
              <div class="bo-f">${B.parent}</div><div class="bo-f">📞 ${B.phone}</div><div class="bo-f">✉️ <a>${B.email}</a></div><div class="bo-f">${B.country}</div><div class="bo-f">${B.currency}</div><div class="bo-f">🕓 ${B.local}</div></div>
            <div class="bo-card"><div class="bo-sub"><a class="on">${B.comments}</a><a>${B.more}</a></div>
              <div class="bo-com"><div class="bo-cav">${B.comment.role}</div><div><span class="bo-tag">${B.comment.role}</span><div class="bo-cn">${B.comment.name}</div><div class="bo-ct">${B.comment.text}</div><div class="bo-tm">📌 ${B.comment.time}</div></div></div></div>
            <div class="bo-actions"><button id="gBoLink" data-tip="${B.linkTip}">${BI.link}</button><button id="gBoCreds" data-tip="${B.credsTip}">${BI.lock}</button><button id="gBoGear" data-tip="${B.gearTip}">${BI.gear}</button></div>
          </div>
          <div class="bo-tabs">${B.tabs.map((x, k) => `<span class="${k === 0 ? 'on' : ''}">${x}</span>`).join('')}</div>
        </div>
      </div>
      <div class="bo-toast" id="gBoToast"></div></div>`;
    $g('#gbo').classList.add('show'); st.boOpen = true; st.boSeen = true; hideBoHint();
    $g('#gBoBack').onclick = closeBo;
    $g('#gBoCreds').onclick = copyCreds;
    $g('#gBoLink').onclick = () => boToast('🔗 ' + B.linkMsg);
    $g('#gBoGear').onclick = () => boToast(B.other);
  }
  function closeBo(){ $g('#gbo').classList.remove('show'); st.boOpen = false; }
  function showBoHint(){
    if (st.sit !== 1 || !st.live || st.boSeen) return;
    const b = document.getElementById('gBoBtn'), h = $g('#gbohint'); if (!b) return;
    const r = b.getBoundingClientRect();
    h.innerHTML = t.boHint; h.style.top = (r.bottom + 14) + 'px'; h.style.right = (innerWidth - r.right) + 'px'; h.classList.add('show');
  }
  const hideBoHint = () => $g('#gbohint').classList.remove('show');
  function boToast(msg){ const el = $g('#gBoToast'); el.textContent = msg; el.classList.add('show'); clearTimeout(boToast.t); boToast.t = setTimeout(() => el.classList.remove('show'), 2600); }
  function copyCreds(){
    const txt = t.bo.creds; st.clip = txt;
    let done = false;
    try { const ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;left:-9999px'; document.body.appendChild(ta); ta.select(); done = document.execCommand('copy'); ta.remove(); } catch(e){}
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(() => {}); } catch(e){}
    boToast(t.bo.copied);
  }
  document.addEventListener('click', e => { if (e.target.closest('#gBoBtn')) openBo(); });

  // Reviewing only: ?part=2 opens Part 2 directly (&sit=2 or 3 starts at that situation)
  if (/[?&]part=2/.test(location.search)) setTimeout(() => {
    $('#intro').style.display = 'none'; G.intro();
    const m = /[?&]sit=([1-3])/.exec(location.search);
    if (m){ closeModal(); startSit(+m[1] - 1); }
  }, 0);
})();
