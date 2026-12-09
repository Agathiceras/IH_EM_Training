/* =====================================================================
   THE LESSON IN THE BO — ENGINE (step format: Explanation · Example · Your turn)
   No texts here: the texts live in content/<lang>.js (window.EM2) and the
   real lesson cards in content/cards-<lang>.js (window.EM2_CARDS).
   Pages (hash router): #/intro · #/<stepId> · #/end
   - Locked path: the start survey opens step 1; each step opens only when
     "Your turn" of the step before is solved (quizzes right, checks passed,
     simulators done, checklist ticked, survey sent).
   - Feedback: a wrong answer is only marked wrong (no explanation, the right
     answer is never shown).
   - Safe storage: memory + localStorage + sessionStorage, progress only moves forward.
   - LMS bridge: postMessage {source:'kodland-training', training, lang, event, ...}
   - Developer mode: ONLY with ?dev=1 (Shift+D or the footer link). DEV_ALLOWED
   ===================================================================== */
(function(){
  if (!window.EM2) return;
  const C = window.EM2, U = C.ui, CARDS = window.EM2_CARDS || {}, A = C.acts || {}, SV = C.surveys || {};
  const $ = s => document.querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const fill = (s, v) => String(s == null ? '' : s).replace(/\{(\w+)\}/g, (m, k) => v && v[k] !== undefined ? v[k] : m);
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const STEPS = C.steps, PASS = C.passPct || 75;
  const SECS = ['exp', 'ex', 'you'];

  /* ---------- developer mode: locked to ?dev=1 ---------- */
  const DEV_ALLOWED = /[?&]dev=1(&|#|$)/.test(location.search);

  /* ---------- safe storage ---------- */
  const KEY = 'em2-training-' + C.id;
  const blank = () => ({ seen:{}, flags:{}, checks:{}, ticks:{}, quiz:{}, survey:{}, draft:{}, dev:false, devBackup:null });
  const PARTS = ['seen', 'flags', 'checks', 'ticks', 'quiz', 'survey'];
  function merge(a, b){
    if (!b) return a; if (!a) return b;
    const newer = (b.t || 0) > (a.t || 0), out = JSON.parse(JSON.stringify(newer ? b : a)), o = newer ? a : b;
    ['seen', 'flags', 'ticks', 'quiz'].forEach(k => { out[k] = out[k] || {}; Object.keys(o[k] || {}).forEach(x => { if (o[k][x]) out[k][x] = true; }); });
    out.survey = out.survey || {}; Object.keys(o.survey || {}).forEach(k => { if (!out.survey[k]) out.survey[k] = o.survey[k]; });
    out.checks = out.checks || {};
    Object.keys(o.checks || {}).forEach(k => { const x = o.checks[k], y = out.checks[k];
      if (!y){ out.checks[k] = x; return; }
      y.pass = !!(y.pass || x.pass); y.best = Math.max(y.best || 0, x.best || 0); });
    return out;
  }
  const STORE = {
    mem: null,
    get(){ let best = this.mem;
      [() => localStorage, () => sessionStorage].forEach(f => { try { const v = JSON.parse(f().getItem(KEY) || 'null'); if (v) best = merge(best, v); } catch(e){} });
      return best; },
    set(v){ v.t = Date.now();
      try { this.mem = JSON.parse(JSON.stringify(v)); } catch(e){}
      let s = ''; try { s = JSON.stringify(v); } catch(e){ return; }
      try { localStorage.setItem(KEY, s); } catch(e){}
      try { sessionStorage.setItem(KEY, s); } catch(e){} }
  };
  let S = Object.assign(blank(), STORE.get() || {});
  [...PARTS, 'draft'].forEach(k => { if (!S[k] || typeof S[k] !== 'object') S[k] = {}; });
  // Progress carried from a language switch (?p=)
  try { const pm = location.search.match(/[?&]p=([^&#]+)/);
    if (pm){ const p = JSON.parse(decodeURIComponent(pm[1])); if (p && !S.dev) S = merge(S, Object.assign(blank(), p, { t:0 }));
      history.replaceState(null, '', location.pathname + location.search.replace(/([?&])p=[^&#]*&?/, '$1').replace(/[?&]$/, '') + location.hash); } } catch(e){}
  function restoreReal(){ const b = S.devBackup || {}; PARTS.forEach(k => S[k] = b[k] || {}); S.dev = false; S.devBackup = null; }
  if (!DEV_ALLOWED && S.dev) restoreReal();

  /* ---------- blocks with a requirement get a stable key ---------- */
  const CHECKS = {}, SURVEYS = {};
  STEPS.forEach(st => SECS.forEach(k => (st[k] || []).forEach((b, i) => {
    b._k = st.id + '.' + k + i;
    if (b.t === 'check') CHECKS[b.id] = b;
    if (b.t === 'survey') SURVEYS[b.id] = b;
  })));
  if (SV.start) SURVEYS.start = SV.start;

  /* ---------- what "solved" means for each block ---------- */
  function blockDone(b){
    if (b.t === 'quiz') return b.qs.every((q, i) => S.quiz[b._k + '.' + i]);
    if (b.t === 'check') return !!(S.checks[b.id] && S.checks[b.id].pass);
    if (b.t === 'boSim' || b.t === 'sim') return !!S.flags[b.flag];
    if (b.t === 'checks') return b.items.every((x, i) => S.ticks[b._st + '.' + i]);
    if (b.t === 'survey') return !!S.survey[b.id];
    return true;
  }
  STEPS.forEach(st => SECS.forEach(k => (st[k] || []).forEach(b => { b._st = st.id; })));
  const stepDone = st => SECS.every(k => (st[k] || []).every(blockDone));
  const startDone = () => !!S.survey.start || !SV.start;
  const complete = () => startDone() && STEPS.every(stepDone);
  // P index → can it be opened?
  function unlocked(i){
    if (S.dev || i === 0) return true;
    if (!startDone()) return false;
    for (let j = 1; j < i && j <= STEPS.length; j++) if (!stepDone(P[j])) return false;
    return true;
  }
  const total = () => STEPS.length + (SV.start ? 1 : 0);
  const nDone = () => STEPS.filter(stepDone).length + (SV.start && S.survey.start ? 1 : 0);
  const score = () => { const ids = Object.keys(CHECKS); return ids.length ? Math.round(ids.reduce((a, id) => a + ((S.checks[id] || {}).best || 0), 0) / ids.length) : 100; };

  /* ---------- LMS bridge ---------- */
  const inFrame = (() => { try { return window.parent && window.parent !== window; } catch(e){ return true; } })();
  let completedSent = false, popShown = complete();
  function lms(event, extra){
    if (!inFrame || S.dev) return;
    try { window.parent.postMessage(Object.assign({ source:'kodland-training', training:C.id, lang:C.lang || 'en', event,
      progress:Math.round(nDone() / total() * 100), done:nDone(), total:total(), score:score() }, extra || {}), '*'); } catch(e){}
  }
  function save(){
    STORE.set(S); lms('progress');
    if (complete() && !completedSent){ completedSent = true; lms('completed'); }
    // the "go back to the LMS" message only at the very end: on the last step (final survey) or the end page
    if (complete() && !popShown && cur >= STEPS.length){ popShown = true; finalPopup(); }
  }

  /* ---------- skeleton ---------- */
  document.title = C.title; document.documentElement.lang = C.lang || 'en';
  $('#app').innerHTML = `<div class="band bar"><span class="logo">kodland</span><span class="chip">${C.chip || ''}</span></div>
    <main class="band"><div class="wrap"><aside class="rail" id="rail"></aside><article class="page" id="page"></article></div></main>
    <footer class="foot">${C.footer || ''}${DEV_ALLOWED ? ` · <a href="#" data-act="dev">${U.devLink}${S.dev ? ' (on)' : ''}</a>${S.dev ? ` · <a href="#" data-act="devAll">${U.devAll}</a>` : ''}` : ''}</footer>`;

  const P = [{ id:'intro', type:'intro', t:U.welcome }, ...STEPS, { id:'end', type:'end', t:U.done }];
  let cur = 0;
  const isFile = location.protocol === 'file:';

  /* =====================================================================
     BLOCKS
     ===================================================================== */
  const B = {};
  B.html = b => b.html;
  B.callout = b => `<div class="callout ${b.kind || 'tip'}"><span class="ce">${b.e || '💡'}</span><div>${b.html}</div></div>`;
  B.ba = b => `<div class="ba">${[b.before, b.now].map(x => `<div><b>${x[0]}</b><ul>${x[1].map(li => `<li>${li}</li>`).join('')}</ul></div>`).join('')}</div>`;
  B.qa = b => `<div class="qa${b.cols === 2 ? ' two' : ''}">${b.items.map(x => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`;
  B.acc = b => `<div class="acc">${b.items.map(x => `<details><summary><span>${x[0]}</span><b>${x[1]}</b></summary><div>${x[2]}</div></details>`).join('')}</div>`;
  B.cycle = b => `<div class="cycle">${b.items.map(x => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`;
  B.steps = b => `<div class="steps3">${b.items.map((x, i) => `<div><i>${i + 1}</i><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`;
  B.routine = b => `<div class="routine">${b.items.map(r => `<div class="rt"><div class="rt-h"><i>${r[0]}</i><b>${r[1]}</b></div><ol>${r[2].map(x => `<li>${x}</li>`).join('')}</ol></div>`).join('')}</div>`;
  B.rhythm = b => {
    const seg = [[0,5,'var(--blue)'],[5,8,'var(--pink)'],[8,14,'var(--lime)'],[14,17,'var(--pink)'],[17,25,'var(--lime)'],[25,28,'var(--pink)'],[28,36,'var(--lime)'],[36,39,'var(--pink)'],[39,46,'var(--lime)'],[46,49,'var(--pink)'],[49,55,'var(--lime)'],[55,60,'var(--blue)']];
    return `<div class="rh-row"><span>${b.label || ''}</span><div class="rh-bar">${seg.map(s => `<i style="left:${s[0] / 60 * 100}%;width:${(s[1] - s[0]) / 60 * 100}%;background:${s[2]}"></i>`).join('')}</div></div>
      <div class="rh-axis"><span></span><div><span>0</span><span>15</span><span>30</span><span>45</span><span>60</span></div></div>
      <div class="legend">${(b.legend || []).map((l, i) => `<span style="--c:${['var(--blue)', 'var(--pink)', 'var(--lime)'][i]}">${l}</span>`).join('')}</div>`;
  };
  // Video (YouTube / Drive). Same attributes as the official YouTube embed code.
  B.video = b => `<figure class="vid"><div class="vframe"><iframe src="${b.src}" title="${esc(b.title)}" frameborder="0" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe></div>
    <figcaption><b>🎬 ${b.title}</b>${b.note ? ` · ${b.note}` : ''}${b.open ? ` · <a href="${b.open}" target="_blank" rel="noopener">${b.openText || U.videoOpen}</a>` : ''}</figcaption>
    ${b.list ? `<ul class="vlist">${b.list.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</figure>`;
  // Short real clips of the platform (muted, looping)
  // Click a clip to see it big (zoom)
  B.clips = b => `<div class="clips">${b.items.map(x => `<figure class="clip" data-act="zoom" data-src="${x.src}" data-cap="${esc(x.tag + ' · ' + x.cap)}"><span class="ctag ${x.cls || ''}">${x.tag}</span><div class="cv"><video src="${x.src}" autoplay muted loop playsinline preload="metadata"></video><span class="zoom">🔍 ${U.zoom}</span></div><figcaption>${x.cap}</figcaption></figure>`).join('')}</div>`;
  // A real lesson card, framed as in Classroom. mode: both | tutor | student | notes
  B.card = b => {
    const d = CARDS[b.c]; if (!d) return '';
    const start = b.mode === 'both' ? 'tutor' : b.mode;
    const views = b.mode === 'both'
      ? `<div class="bo-views"><button data-v="tutor" class="on">${U.viewTutor}</button><button data-v="student">${U.viewStudent}</button></div>`
      : `<span class="bo-tag">${b.mode === 'student' ? U.tagStudent : b.mode === 'notes' ? U.tagNotes : U.tagTutor}</span>`;
    return `<div class="bo ${start === 'tutor' ? '' : start}" data-hl="${esc(JSON.stringify(b.hl || []))}"><div class="bo-top"><span class="logo">kodland</span>${views}</div>
      <div class="bo-title"><i>⚛</i><span>${d.t}</span></div><div class="bo-scroll"><div class="task">${d.h}</div></div></div>
      <p class="bo-cap"><b>${U.realCard}</b> ${fill(U.cardOf, d)} ${b.cap || ''}</p>`;
  };
  // Practice quiz: a question answered right stays right; a wrong answer is only marked wrong
  B.quiz = b => `<div class="quizx" data-qk="${b._k}">${b.qs.map((q, i) => { const done = S.quiz[b._k + '.' + i];
    return `<div class="q" data-a="${q.a}" data-qi="${i}" data-why="${esc(q.why || '')}"><div class="qt">${b.qs.length > 1 ? (i + 1) + '. ' : ''}${q.q}</div>
    <div class="opts">${q.o.map((o, j) => `<button data-j="${j}" class="${done && j === q.a ? 'ok' : ''}" ${done ? 'disabled' : ''}>${o}</button>`).join('')}</div>
    <div class="fb ${done ? 'ok' : ''}">${done ? U.quizRight + (q.why || '') : ''}</div></div>`; }).join('')}</div>`;
  B.checks = b => `<ul class="checks">${b.items.map((x, i) => { const k = b._st + '.' + i;
    return `<li><label><input type="checkbox" data-tick="${k}" ${S.ticks[k] ? 'checked' : ''}><span>${x}</span></label></li>`; }).join('')}</ul>
    <p class="small">${U.checksHint}</p>`;
  // Simulators (BO and Classroom): they open in a full-size window INSIDE the training,
  // with ✕ Close at the top and a clear message when they are finished.
  B.boSim = B.sim = b => `<div class="simbox"><div class="sim-launch"><span class="le">${b.e || '🎮'}</span><div><span class="vtag">${b.badge || 'Simulator'}</span><h3>${b.title}</h3><p>${b.text}</p></div>
      <div class="btn-row"><button class="btn-y" data-act="simWin" data-k="${b._k}">${S.flags[b.flag] ? U.simReopen : U.simOpen}</button></div></div>
      ${b.note ? `<p class="sim-note">${b.note}</p>` : ''}
      <p class="sim-st ${S.flags[b.flag] ? 'on' : ''}" data-st="${b.flag}" data-on="${esc(b.doneText || U.simDone)}">${S.flags[b.flag] ? (b.doneText || U.simDone) : (b.todoText || U.simTodo)}</p></div>`;
  const BLOCKS = {}; STEPS.forEach(st => SECS.forEach(k => (st[k] || []).forEach(b => { BLOCKS[b._k] = b; })));
  let simOpen = null;
  function openSimWin(b){
    closeSimWin(true);
    simOpen = b;
    document.body.classList.add('sw-on');
    document.body.insertAdjacentHTML('beforeend', `<div class="simwin" id="simWin"><div class="sw-bar"><b>${b.e || '🎮'} ${b.title}</b>
      <span class="sw-st ${S.flags[b.flag] ? 'on' : ''}" id="swSt">${S.flags[b.flag] ? b.winDone || U.winDone : b.winTodo || U.winTodo}</span>
      <button class="sw-x ${S.flags[b.flag] ? 'go' : ''}" data-act="simWinClose">✕ ${U.close}</button></div>
      <iframe src="${b.src}" title="${esc(b.title)}" allow="autoplay; clipboard-write"></iframe></div>`);
  }
  function closeSimWin(silent){
    const w = $('#simWin'); if (!w) return;
    w.remove(); document.body.classList.remove('sw-on');
    const b = simOpen; simOpen = null;
    if (silent || !b) return;
    // back to the training: show what comes next (the module check or the survey)
    const btn = $(`[data-k="${b._k}"]`); if (btn) btn.innerHTML = S.flags[b.flag] ? U.simReopen : U.simOpen;
    const box = btn && btn.closest('.simbox'), nx = box && box.nextElementSibling;
    if (S.flags[b.flag] && nx) nx.scrollIntoView({ behavior:'smooth', block:'start' }); else if (box) box.scrollIntoView({ block:'center' });
  }
  function simWinDone(f){
    if (!simOpen || simOpen.flag !== f) return;
    const st = $('#swSt'); if (st){ st.classList.add('on'); st.innerHTML = simOpen.winDone || U.winDone; }
    const x = $('.sw-x'); if (x) x.classList.add('go');
  }
  // Module check: every question on one page, graded together. Wrong answers are marked, right answers are never shown.
  const cst = id => S.checks[id] = S.checks[id] || { ans:[], checked:false, score:0, pass:false, best:0 };
  const needsLocked = b => !S.dev && b.needs && !S.flags[b.needs];
  B.check = b => {
    const st = cst(b.id), Q = b.questions, locked = needsLocked(b), n = Q.filter((q, i) => st.ans[i] != null).length;
    const graded = Q.filter(q => !q.survey), right = Q.filter((q, i) => !q.survey && st.ans[i] === q.a).length;
    return `<div class="pcheck${locked ? ' locked' : ''}" data-check="${b.id}"><div class="pc-h"><span>📝</span><div><h3>${b.title}</h3><p>${fill(b.intro, { pct:PASS })}</p></div></div>
      ${locked ? `<p class="lockmsg">${U.checkLocked}</p>` : ''}
      ${Q.map((q, i) => `<div class="pq${b.sort ? ' sort' : ''}"><div class="qt">${b.sort ? '' : (i + 1) + '. '}${q.q}${q.survey ? ` <span class="stag">${U.surveyTag}</span>` : ''}</div><div class="opts">${(q.o || b.o).map((o, j) => {
        let c = st.ans[i] === j ? 'sel' : '';
        if (st.checked && st.ans[i] === j && !q.survey){ if (st.pass) c = 'ok'; else if (j !== q.a) c = 'ko'; }
        return `<button class="${c}" data-act="pq" data-qi="${i}" data-oi="${j}" ${locked || st.checked ? 'disabled' : ''}>${o}</button>`; }).join('')}</div>
        ${st.checked && !st.pass && !q.survey && st.ans[i] !== q.a ? `<div class="fb ko">${U.wrongMark}</div>` : ''}</div>`).join('')}
      <div class="pc-foot">${st.checked
        ? `<p class="pc-res ${st.pass ? 'ok' : 'ko'}">${fill(st.pass ? U.checkPass : (b.fail || U.checkFail), { right, total:graded.length })}</p>${st.pass ? '' : `<button class="bigbtn" data-act="pqreset">${U.retry}</button>`}`
        : `<button class="bigbtn" data-act="pqcheck" ${n < Q.length || locked ? 'disabled' : ''}>${U.checkAnswers}</button><span class="small">${fill(U.answered, { n, total:Q.length })}</span>`}</div></div>`;
  };
  const redrawCheck = id => { const el = $(`[data-check="${id}"]`); if (el) el.outerHTML = B.check(CHECKS[id]); };

  // Surveys (start: on the Welcome page · final: at the end of the last step). No right or wrong answers.
  B.survey = b => {
    const sent = S.survey[b.id], d = S.draft[b.id] = S.draft[b.id] || {}, locked = needsLocked(b);
    if (sent) return `<div class="survey sent" data-survey="${b.id}"><div class="sv-h"><span>${b.e || '📋'}</span><div><h3>${b.title}</h3></div></div><p class="sv-done">${U.surveyThanks}</p></div>`;
    const q = (x, i) => { const v = d[x.id];
      let body = '';
      if (x.type === 'choice' || x.type === 'multi') body = `<div class="chips">${x.o.map((o, j) => { const on = x.type === 'multi' ? (v || []).indexOf(j) >= 0 : v === j;
        return `<button class="${on ? 'on' : ''} ${x.type === 'multi' ? 'm' : ''}" data-act="svPick" data-q="${x.id}" data-j="${j}" ${locked ? 'disabled' : ''}>${o}</button>`; }).join('')}</div>${x.type === 'multi' ? `<p class="small">${U.surveyMulti}</p>` : ''}`;
      if (x.type === 'scale') body = `<div class="scale"><span>${x.low}</span>${[1, 2, 3, 4, 5].map(n => `<button class="${v === n ? 'on' : ''}" data-act="svPick" data-q="${x.id}" data-j="${n}" ${locked ? 'disabled' : ''}>${n}</button>`).join('')}<span>${x.high}</span></div>`;
      if (x.type === 'open') body = `<textarea data-svtext="${x.id}" rows="3" placeholder="${esc(U.surveyWrite)}" ${locked ? 'disabled' : ''}>${esc(v || '')}</textarea>`;
      return `<div class="svq" data-q="${x.id}"><div class="qt">${i + 1}. ${x.q}${x.optional ? ` <span class="stag">${U.surveyOptional}</span>` : ''}</div>${body}</div>`; };
    return `<div class="survey${locked ? ' locked' : ''}" data-survey="${b.id}"><div class="sv-h"><span>${b.e || '📋'}</span><div><h3>${b.title}</h3><p>${b.intro}</p></div></div>
      ${locked ? `<p class="lockmsg">${b.lockMsg || U.checkLocked}</p>` : ''}
      ${b.questions.map(q).join('')}
      <div class="pc-foot"><button class="bigbtn" data-act="svSend" ${locked ? 'disabled' : ''}>${U.surveySend}</button><span class="small sv-msg"></span></div></div>`;
  };
  const redrawSurvey = id => { const el = $(`[data-survey="${id}"]`); if (el) el.outerHTML = B.survey(SURVEYS[id]); };
  function sendSurvey(id){
    const b = SURVEYS[id], d = S.draft[id] || {}, box = $(`[data-survey="${id}"]`);
    $$('[data-svtext]', box).forEach(t => d[t.dataset.svtext] = t.value.trim());
    const miss = b.questions.filter(x => !x.optional && (d[x.id] == null || d[x.id] === '' || (Array.isArray(d[x.id]) && !d[x.id].length)));
    $$('.svq', box).forEach(el => el.classList.toggle('miss', miss.some(x => x.id === el.dataset.q)));
    if (miss.length){ box.querySelector('.sv-msg').textContent = U.surveyMissing; return; }
    const answers = {};
    b.questions.forEach(x => { const v = d[x.id];
      answers[x.id] = x.type === 'choice' ? x.o[v] : x.type === 'multi' ? v.map(j => x.o[j]).join(' | ') : v == null ? '' : v; });
    const payload = Object.assign({ survey:id, training:C.id, lang:C.lang || 'en', sent_at:new Date().toISOString() }, answers);
    S.survey[id] = payload; delete S.draft[id]; save();
    lms('survey', { survey:id, answers });
    if (C.surveyUrl && !S.dev){ try { fetch(C.surveyUrl, { method:'POST', mode:'no-cors', headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body:JSON.stringify(payload) }).catch(() => {}); } catch(e){} }
    else console.info('[survey]', payload);
    if (id === 'start') render(); else { redrawSurvey(id); refreshNav(); }
  }

  // Step 8: a card that looks like the real platform, with both types of activity
  const ordItems = () => A.start.map(i => `<div class="kp-o" data-i="${i}"><span class="h">⠿</span><span>${A.order[i]}</span></div>`).join('');
  B.acts = () => { kpPts = { ord:0, link:0 }; return `<div class="kp" id="kp"><div class="kp-top"><span class="logo">kodland</span><span class="kp-crumb">${A.crumb} <b>›</b> ${A.cardName}</span><span class="kp-sp"></span><span class="kp-tg"><i></i></span><span class="kp-lang">EN ▾</span><span class="kp-user">${A.user} <i>🙂</i></span></div>
    <div class="kp-main"><div class="kp-rail"><i>⚛</i></div><div class="kp-body"><div class="kp-head"><span>${A.cardName}</span><span class="kp-res" id="kpRes">${A.result} <b>0 / 10</b></span></div>
      <div class="kp-task"><div class="kp-banner"><b>${A.title}</b><span>${A.bannerText}</span></div>
        <p class="kp-chk">⚡ <b>${A.checkedLbl}</b> ${A.orderChecked}</p>
        <h4>🔢 ${A.orderTitle}</h4>
        <div class="kp-ord" id="ord">${ordItems()}</div>
        <p class="kp-fb" id="ordFb"></p>
        <p class="kp-chk">⚡ <b>${A.checkedLbl}</b> ${A.linkChecked}</p>
        <h4>🔗 ${A.linkTitle}</h4>
        <p class="kp-sub">${A.linkText}</p>
        <input class="kp-in" id="actLink" placeholder="${esc(A.placeholder)}">
        <div class="kp-send"><span class="kp-acc" id="linkAcc" hidden>${A.accepted}</span><button class="kp-btn" data-act="linkSubmit">${A.submit}</button></div>
        <p class="kp-fb" id="linkFb"></p></div></div></div>
    <div class="kp-foot"><span class="kp-as">📦 ${A.assignments} ☰</span><span class="kp-nav"><i>←</i><span>${A.pos}<u><s></s></u></span><i>→</i></span><span class="kp-th">👎 👍</span></div></div>
    <p class="bo-cap">${A.cap}</p>`; };
  const blocks = (list, st) => (list || []).map(b => (B[b.t] ? B[b.t](b, st) : '')).join('');

  /* =====================================================================
     PAGES
     ===================================================================== */
  function navHtml(){
    const p = P[cur], nx = P[cur + 1], done = stepDone(p);
    return `<div class="next" id="nextBox"><div class="nt">${done || S.dev ? `${U.nextUp}<b>${nx.type === 'end' ? U.finish : nx.t}</b>` : `<span class="lockline">🔒 ${U.lockedNext}</span>`}</div>
      <div class="navb"><button class="ghost" data-go="-1">${U.back}</button><button data-go="1" ${done || S.dev ? '' : 'disabled'}>${U.next}</button></div></div>`;
  }
  function renderPage(){
    const p = P[cur], n = P.length - 2;
    const prog = `<div class="prog"><i style="width:${nDone() / total() * 100}%"></i></div>`;
    if (p.type === 'intro'){ const I = C.intro;
      return prog + `<div class="hero"><div><div class="k">${I.kicker}</div><h2>${I.title}</h2><p>${I.lead}</p><div class="meta">${I.meta.map(m => `<span>${m}</span>`).join('')}</div>
        <div class="outcomes"><h3>${U.outcomesTitle}</h3><ul>${I.outcomes.map(o => `<li>${o}</li>`).join('')}</ul></div></div>
        <div><h3 style="font-size:17px;margin-bottom:10px">${U.howTitle}</h3><div class="how">${SECS.map((s, i) => `<div><i class="h${i}">${U.secs[s][0]}</i><span>${U.secs[s][1]}<br><span class="small">${U.secs[s][2]}</span></span></div>`).join('')}</div>
        <p class="small" style="margin-top:12px">🔒 ${U.lockRule}</p></div></div>
        ${SV.start ? B.survey(SV.start) : ''}
        <button class="bigbtn" data-go="1" ${startDone() || S.dev ? '' : 'disabled'}>${U.start}</button>${startDone() || S.dev ? '' : `<p class="small">${U.startLocked}</p>`}`; }
    if (p.type === 'end'){
      return prog + `<h2>${C.end.title}</h2><p class="bridge">${C.end.lead}</p><div class="callout ok"><span class="ce">🏁</span><div>${U.finalText}</div></div>
        <div class="next"><div class="nt"></div><div class="navb"><button class="ghost" data-go="-1">${U.back}</button></div></div>`; }
    return prog + `<div class="k">${fill(U.stepOf, { n:cur, total:n })} · ⏱ ${p.k}</div><h2>${p.t}</h2><p class="bridge">${p.bridge}</p>`
      + SECS.filter(s => p[s] && p[s].length).map(s => `<section class="sec s-${s}"><div class="sh"><i>${U.secs[s][0]}</i><h3>${U.secs[s][1]}<small>${(p.sub && p.sub[s]) || U.secs[s][2]}</small></h3></div>${blocks(p[s], p)}</section>`).join('')
      + (p.key ? `<div class="key"><b>${U.keyTakeaway}</b> ${p.key}</div>` : '')
      + navHtml();
  }
  function railHtml(){
    return P.map((s, i) => { const lk = !unlocked(i), dn = !s.type && stepDone(s);
      const ic = lk ? '🔒' : s.type === 'intro' ? '👋' : s.type === 'end' ? '🏁' : (dn && i !== cur ? '✓' : i);
      return `<button data-s="${i}" class="${i === cur ? 'on' : ''} ${dn ? 'done' : ''} ${lk ? 'lock' : ''}" ${lk ? `title="${esc(U.lockedStep)}"` : ''}><i>${ic}</i><span>${s.t}</span></button>`; }).join('');
  }
  function render(){
    $('#rail').innerHTML = railHtml();
    $('#page').innerHTML = renderPage();
    applyHighlights(); initDrag();
  }
  // After something is solved: update the rail, the progress bar and the Continue button only
  function refreshNav(){
    $('#rail').innerHTML = railHtml();
    const pr = $('.prog i'); if (pr) pr.style.width = nDone() / total() * 100 + '%';
    const nb = $('#nextBox'); if (nb && !P[cur].type) nb.outerHTML = navHtml();
  }
  // Highlight sections of a real card: opens them and adds a "Look here" tag
  function applyHighlights(){
    $$('.bo[data-hl]').forEach(f => { let hl = []; try { hl = JSON.parse(f.dataset.hl); } catch(e){} if (!hl.length) return;
      let first = null;
      $$('details', f).forEach(d => { const sm = d.querySelector('summary'); if (!sm) return;
        if (hl.some(h => sm.textContent.indexOf(h) >= 0)){ d.classList.add('spot'); d.open = true; sm.insertAdjacentHTML('beforeend', `<span class="spot-tag">${U.lookHere}</span>`);
          if (!first && d.offsetParent) first = d; } });
      if (first){ const sc = f.querySelector('.bo-scroll'); sc.scrollTop = Math.max(0, first.offsetTop - 30); } });
  }
  function toast(msg){ const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3000); }

  /* ---------- router (a locked step sends you to the first step still to solve) ---------- */
  function route(){
    const id = location.hash.replace(/^#\/?/, '').split('/')[0];
    let i = P.findIndex(p => p.id === id); if (i < 0) i = 0;
    if (!unlocked(i)){ let j = 0; while (j + 1 < P.length && unlocked(j + 1)) j++;
      if (id) toast(U.lockedStep); history.replaceState(null, '', '#/' + P[j].id); i = j; }
    cur = i;
    const p = P[cur]; if (!p.type && !S.seen[p.id]){ S.seen[p.id] = true; save(); }
    render(); scrollTo(0, 0);
  }
  const goto = i => { i = Math.max(0, Math.min(P.length - 1, i));
    if (!unlocked(i)){ toast(U.lockedStep); return; }
    if (location.hash === '#/' + P[i].id) route(); else location.hash = '#/' + P[i].id; };

  /* ---------- final popup ---------- */
  function finalPopup(){
    if ($('#finalPop')) return;
    document.body.insertAdjacentHTML('beforeend', `<div class="fpop" id="finalPop"><div class="fcard"><div class="fe">🎉</div><h3>${U.finalTitle}</h3><p>${U.finalText}</p><button class="bigbtn" data-act="closeFinal">${U.close}</button></div></div>`);
  }

  /* ---------- flags (simulators) ---------- */
  function setFlag(f){ if (!f || S.flags[f]) return; S.flags[f] = true; save();
    $$(`[data-st="${f}"]`).forEach(x => { x.classList.add('on'); x.innerHTML = x.dataset.on; });
    Object.values(CHECKS).forEach(b => { if (b.needs === f) redrawCheck(b.id); });
    Object.values(SURVEYS).forEach(b => { if (b.needs === f) redrawSurvey(b.id); });
    simWinDone(f); refreshNav(); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape'){ const z = $('#zoomWin'); if (z) z.remove(); } });
  const SIMS = []; STEPS.forEach(st => SECS.forEach(k => (st[k] || []).forEach(b => { if (b.msg && b.flag) SIMS.push(b); })));
  window.addEventListener('message', e => {
    const d = e.data; if (!d || typeof d !== 'object' || d.source === 'kodland-training') return;
    SIMS.forEach(b => { if (d.type === b.msg) setFlag(b.flag); });
  });
  // Backup channel: a simulator opened in another tab also leaves a note in the browser storage
  function readSimNotes(){ if (!S.simOpenedAt) return; SIMS.forEach(b => { let v = null; try { v = localStorage.getItem('kl-sim-done:' + b.msg); } catch(e){}
    if (v && +v >= (S.simOpenedAt || 0)) setFlag(b.flag); }); }
  window.addEventListener('storage', e => { if (e.key && e.key.indexOf('kl-sim-done:') === 0) readSimNotes(); });
  window.addEventListener('focus', readSimNotes);

  /* ---------- dev mode ---------- */
  function toggleDev(){
    if (!DEV_ALLOWED) return;
    if (!S.dev){ S.devBackup = JSON.parse(JSON.stringify({ seen:S.seen, flags:S.flags, checks:S.checks, ticks:S.ticks, quiz:S.quiz, survey:S.survey })); S.dev = true; }
    else restoreReal();
    STORE.set(S); location.reload();
  }
  document.addEventListener('keydown', e => { if (e.shiftKey && (e.key === 'D' || e.key === 'd') && !/input|textarea/i.test(e.target.tagName || '')) toggleDev(); });

  /* ---------- step 8 · drag and drop with the mouse (or the finger) ---------- */
  let drag = null;
  function initDrag(){ const box = $('#ord'); if (!box || box.dataset.ready) return; box.dataset.ready = 1;
    box.addEventListener('pointerdown', e => { const it = e.target.closest('.kp-o'); if (!it || box.classList.contains('done')) return;
      e.preventDefault(); drag = { it, box, id:e.pointerId }; it.classList.add('drag'); box.classList.add('dragging');
      try { box.setPointerCapture(e.pointerId); } catch(x){} });
    box.addEventListener('pointermove', e => { if (!drag) return;
      const others = $$('.kp-o', box).filter(x => x !== drag.it);
      const after = others.find(x => { const r = x.getBoundingClientRect(); return e.clientY < r.top + r.height / 2; });
      if (after){ if (drag.it.nextElementSibling !== after) box.insertBefore(drag.it, after); }
      else if (box.lastElementChild !== drag.it) box.appendChild(drag.it); });
    const end = () => { if (!drag) return; drag.it.classList.remove('drag'); box.classList.remove('dragging'); drag = null; checkOrder(); };
    box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  }
  // As in the platform: cards in the right place light up; it's checked when the whole order is right
  let kpPts = { ord:0, link:0 };
  function kpResult(){ const r = $('#kpRes'); if (r){ r.innerHTML = `${A.result} <b>${kpPts.ord + kpPts.link} / 10</b>`; r.classList.toggle('full', kpPts.ord + kpPts.link === 10); } }
  function checkOrder(){ const box = $('#ord'); if (!box) return;
    const items = $$('.kp-o', box); items.forEach((x, i) => x.classList.toggle('ok', +x.dataset.i === i));
    if (items.every((x, i) => +x.dataset.i === i)){ box.classList.add('done'); kpPts.ord = 5; kpResult();
      const fb = $('#ordFb'); fb.className = 'kp-fb ok'; fb.textContent = A.orderOk; } }

  /* =====================================================================
     CLICKS
     ===================================================================== */
  document.addEventListener('click', e => {
    const r = e.target.closest('[data-s]'); if (r){ goto(+r.dataset.s); return; }
    const g = e.target.closest('[data-go]'); if (g){ if (g.disabled) return; goto(cur + +g.dataset.go); return; }
    const v = e.target.closest('.bo-views button');
    if (v){ const f = v.closest('.bo'); $$('.bo-views button', f).forEach(b => b.classList.toggle('on', b === v)); f.classList.toggle('student', v.dataset.v === 'student'); f.querySelector('.bo-scroll').scrollTop = 0; return; }
    if (e.target.closest('.task .submit') && !e.target.closest('[data-act]')){ e.preventDefault(); return; }
    // practice quizzes: retry allowed; a wrong answer is only marked wrong
    const o = e.target.closest('.quizx .opts button');
    if (o){ if (o.disabled) return; const q = o.closest('.q'), z = q.closest('.quizx'), ok = +o.dataset.j === +q.dataset.a;
      $$('.opts button', q).forEach(b => b.className = '');
      const fb = q.querySelector('.fb');
      if (ok){ o.className = 'ok'; $$('.opts button', q).forEach(b => b.disabled = true); fb.className = 'fb ok'; fb.textContent = U.quizRight + q.dataset.why;
        S.quiz[z.dataset.qk + '.' + q.dataset.qi] = true; save(); refreshNav(); }
      else { o.className = 'ko'; fb.className = 'fb ko'; fb.textContent = U.quizWrong; }
      return; }
    const el = e.target.closest('[data-act]'); if (!el) return;
    const act = el.dataset.act;
    if (act === 'dev'){ e.preventDefault(); toggleDev(); return; }
    if (act === 'devAll'){ e.preventDefault(); if (!S.dev) return; STEPS.forEach(s => S.seen[s.id] = true); SIMS.forEach(b => S.flags[b.flag] = true);
      Object.keys(CHECKS).forEach(id => { const st = cst(id); st.pass = true; st.best = 100; });
      STEPS.forEach(st => SECS.forEach(k => (st[k] || []).forEach(b => { if (b.t === 'quiz') b.qs.forEach((q, i) => S.quiz[b._k + '.' + i] = true);
        if (b.t === 'checks') b.items.forEach((x, i) => S.ticks[b._st + '.' + i] = true); })));
      Object.keys(SURVEYS).forEach(id => S.survey[id] = S.survey[id] || { survey:id, dev:true });
      STORE.set(S); render(); return; }
    if (act === 'closeFinal'){ const p = $('#finalPop'); if (p) p.remove(); return; }
    // simulators: a full-size window inside the training
    if (act === 'simWin'){ S.simOpenedAt = Date.now() - 1000; STORE.set(S); openSimWin(BLOCKS[el.dataset.k]); return; }
    if (act === 'simWinClose'){ closeSimWin(); return; }
    // real clips: zoom
    if (act === 'zoom'){ const v = $(`video[src="${el.dataset.src}"]`);
      document.body.insertAdjacentHTML('beforeend', `<div class="zoomwin" id="zoomWin" data-act="zoomClose"><div class="zw-in"><div class="zw-bar"><b>${el.dataset.cap}</b><button data-act="zoomClose">✕ ${U.close}</button></div>
        <video src="${el.dataset.src}" autoplay muted loop playsinline controls></video></div></div>`);
      return; }
    if (act === 'zoomClose'){ if (e.target.closest('video')) return; const z = $('#zoomWin'); if (z) z.remove(); return; }
    // module check
    if (act === 'pq'){ const id = el.closest('[data-check]').dataset.check, st = cst(id); if (st.checked || needsLocked(CHECKS[id])) return;
      st.ans[+el.dataset.qi] = +el.dataset.oi; STORE.set(S); redrawCheck(id); return; }
    if (act === 'pqcheck'){ const id = el.closest('[data-check]').dataset.check, b = CHECKS[id], st = cst(id), Q = b.questions;
      if (needsLocked(b) || Q.some((q, i) => st.ans[i] == null)) return;
      const G = Q.filter(q => !q.survey), right = Q.filter((q, i) => !q.survey && st.ans[i] === q.a).length;
      st.checked = true; st.score = Math.round(right * 100 / G.length); st.pass = !!(st.pass || st.score >= PASS); st.best = Math.max(st.best || 0, st.score);
      save(); redrawCheck(id); refreshNav(); return; }
    if (act === 'pqreset'){ const id = el.closest('[data-check]').dataset.check, st = cst(id); st.ans = []; st.checked = false; STORE.set(S); redrawCheck(id); return; }
    // surveys
    if (act === 'svPick'){ const id = el.closest('[data-survey]').dataset.survey, b = SURVEYS[id], x = b.questions.find(q => q.id === el.dataset.q), d = S.draft[id] = S.draft[id] || {}, j = +el.dataset.j;
      $$('[data-svtext]', el.closest('[data-survey]')).forEach(t => d[t.dataset.svtext] = t.value);
      if (x.type === 'multi'){ const a = d[x.id] = d[x.id] || []; const k = a.indexOf(j); if (k >= 0) a.splice(k, 1); else a.push(j); a.sort(); }
      else d[x.id] = j;
      STORE.set(S); redrawSurvey(id); return; }
    if (act === 'svSend'){ sendSurvey(el.closest('[data-survey]').dataset.survey); return; }
    // step 8 · the link needs Send
    if (act === 'linkSubmit'){ const inp = $('#actLink'), fb = $('#linkFb'); if (el.disabled) return;
      if (!inp.value.trim()){ fb.className = 'kp-fb ko'; fb.textContent = A.empty; inp.focus(); return; }
      inp.readOnly = true; el.disabled = true; $('#linkAcc').hidden = false; kpPts.link = 5; kpResult();
      fb.className = 'kp-fb ok'; fb.textContent = A.sentMsg; return; }
  });
  document.addEventListener('change', e => { const t = e.target.closest('[data-tick]'); if (t){ S.ticks[t.dataset.tick] = t.checked; save(); refreshNav(); } });
  document.addEventListener('input', e => { const t = e.target.closest('[data-svtext]'); if (t){ const id = t.closest('[data-survey]').dataset.survey; (S.draft[id] = S.draft[id] || {})[t.dataset.svtext] = t.value; STORE.set(S); } });

  window.addEventListener('hashchange', route);
  route();
  lms('ready');
  if (complete() && !completedSent){ completedSent = true; lms('completed'); }
})();
