/* ═══════════════════════════════════════════════════
   APP STATE
═══════════════════════════════════════════════════ */
const S = {
  track: null,
  xp: { ds: 1240, da: 980, rb: 860 },
  quiz: {
    topicId: 'ml', qs: [], idx: 0, sel: null,
    correct: 0, timerId: null, t: 45, log: [], t0: null
  },
  fc: { deck: [], idx: 0, flipped: false, status: [] },
  mockFilterIdx: 0,
};

/* ── TIMER HELPERS (centralised — fixes stacking bug) ── */
function _stopTimer() {
  if (S.quiz.timerId !== null) {
    clearInterval(S.quiz.timerId);
    S.quiz.timerId = null;
  }
}

function _startTimer() {
  _stopTimer();                    // ALWAYS stop old one first
  S.quiz.t = 45;
  _updTimer(45);

  S.quiz.timerId = setInterval(() => {
    if (S.quiz.timerId === null) return; // guard: already stopped
    S.quiz.t = Math.max(0, S.quiz.t - 1); // never go below 0
    _updTimer(S.quiz.t);

    if (S.quiz.t === 0) {
      _stopTimer();
      if (S.quiz.sel === null) {          // user hasn't answered
        const q = S.quiz.qs[S.quiz.idx];
        if (!q) return;
        document.querySelectorAll('#qopts .opt').forEach(o => o.classList.add('dis'));
        const corEl = document.getElementById('o' + q.ans);
        if (corEl) corEl.classList.add('ok');
        S.quiz.log.push({ correct: false, topic: q.topic || 'General' });
        const expEl = document.getElementById('qexpl');
        const expTx = document.getElementById('qexpl-txt');
        if (expTx) expTx.textContent = q.exp;
        if (expEl) expEl.style.display = 'block';
        const nxt = document.getElementById('btn-nxt');
        if (nxt) nxt.disabled = false;
        S.quiz.sel = -1; // mark timed-out
      }
    }
  }, 1000);
}

function _updTimer(t) {
  const el = document.getElementById('tring');
  if (!el) return;
  const v = Math.max(0, t);
  el.textContent       = v;
  el.style.borderColor = v <= 10 ? 'var(--err)' : v <= 20 ? 'var(--warn)' : 'var(--acc)';
  el.style.color       = v <= 10 ? 'var(--err)' : v <= 20 ? 'var(--warn)' : 'var(--acc)';
}

/* ═══════════════════════════════════════════════════
   TRACK ENTRY / EXIT
═══════════════════════════════════════════════════ */
function enterTrack(id) {
  _stopTimer();
  S.track = id;
  S.mockFilterIdx = 0;
  const T = TRACKS[id];

  const r = document.documentElement.style;
  r.setProperty('--acc',  T.acc);
  r.setProperty('--acc2', T.acc2);
  r.setProperty('--glow', T.glow);

  const badge = document.getElementById('tb-badge');
  badge.textContent       = T.badge;
  badge.style.background  = T.badgeBg;
  badge.style.color       = T.badgeColor;
  badge.style.border      = '1px solid ' + T.acc + '40';

  document.getElementById('xp-val').textContent    = S.xp[id].toLocaleString();
  buildNav();

  document.getElementById('h-tag').textContent     = T.heroTag;
  document.getElementById('h-h1').innerHTML        = T.heroH1;
  document.getElementById('h-sub').textContent     = T.heroSub;
  document.getElementById('mod-meta').textContent  = T.modMeta;

  document.getElementById('stats-row').innerHTML = T.stats.map(s =>
    '<div class="sc anim">' +
      '<div class="sc-v ' + s.c + '">' + s.v + '</div>' +
      '<div class="sc-l">'  + s.l + '</div>' +
      '<div class="sc-bar"><div class="sc-f ' + s.c + '" style="width:' + s.fill + '%"></div></div>' +
    '</div>'
  ).join('');

  document.getElementById('mod-grid').innerHTML = T.modules.map(m =>
    '<div class="mc anim" onclick="startQuiz(\'' + m.id + '\')">' +
      '<div class="mc-icon">' + m.icon + '</div>' +
      '<div class="mc-t">'   + m.title + '</div>' +
      '<div class="mc-d">'   + m.desc  + '</div>' +
      '<div class="mc-ft">' +
        '<span class="mc-cnt">' + m.cnt + '</span>' +
        '<span class="mc-pct">' + m.pct + ' complete</span>' +
      '</div>' +
    '</div>'
  ).join('');

  document.getElementById('landing').style.display = 'none';
  document.getElementById('shell').style.display   = 'block';
  showPg('pg-dash');
}

function goHome() {
  _stopTimer();
  document.getElementById('shell').style.display   = 'none';
  document.getElementById('landing').style.display = 'flex';
  document.querySelectorAll('.pg').forEach(p => p.classList.remove('on'));
  document.getElementById('pg-dash').classList.add('on');
}

/* ═══════════════════════════════════════════════════
   NAV
═══════════════════════════════════════════════════ */
const NAV_TABS = [
  { label: 'Dashboard',      pg: 'pg-dash'      },
  { label: 'Practice',       pg: 'pg-practice'  },
  { label: 'Aptitude',       pg: 'pg-apt'       },
  { label: 'Mock Interview', pg: 'pg-mock'      },
  { label: 'Flashcards',     pg: 'pg-flash'     },
  { label: 'Analytics',      pg: 'pg-analytics' },
  { label: 'Leaderboard',    pg: 'pg-lb'        },
];

function buildNav() {
  document.getElementById('tb-nav').innerHTML = NAV_TABS.map(t =>
    '<button class="tb-btn' + (t.pg === 'pg-dash' ? ' on' : '') + '" ' +
      'data-pg="' + t.pg + '" onclick="showPg(\'' + t.pg + '\')">' +
      t.label +
    '</button>'
  ).join('');
}

function showPg(id) {
  // Stop timer if leaving quiz page
  if (id !== 'pg-quiz') _stopTimer();

  document.querySelectorAll('.pg').forEach(p => p.classList.remove('on'));
  document.getElementById(id).classList.add('on');
  document.querySelectorAll('.tb-btn').forEach(b =>
    b.classList.toggle('on', b.dataset.pg === id)
  );

  if (id === 'pg-practice')  renderTopics('all');
  if (id === 'pg-apt')       renderApt();
  if (id === 'pg-mock')      renderMock(S.mockFilterIdx); // preserve last selected filter
  if (id === 'pg-flash')     initFC();
  if (id === 'pg-analytics') renderAnalytics();
  if (id === 'pg-lb')        renderLB();
  window.scrollTo(0, 0);
}

/* ═══════════════════════════════════════════════════
   TOPIC CARDS
═══════════════════════════════════════════════════ */
function renderTopics(filter) {
  const T = TRACKS[S.track];

  document.getElementById('topic-filters').innerHTML = T.topicFilters.map((f, i) => {
    const val = (f === 'All') ? 'all' : f;
    return '<button class="fb' + (i === 0 ? ' on' : '') + '" ' +
      'onclick="filterTopics(\'' + val + '\', this)">' + f + '</button>';
  }).join('');

  _buildTopicCards(filter);
}

function _buildTopicCards(filter) {
  const T = TRACKS[S.track];
  const diffColor = { Easy: '#10F57A', Medium: T.acc, Hard: 'var(--err)' };

  // FIX: exact category match (was startsWith which broke multi-word cats like "ML Core")
  const topics = (filter === 'all')
    ? T.topics
    : T.topics.filter(t => t.cat === filter);

  if (!topics.length) {
    document.getElementById('topic-grid').innerHTML =
      '<p style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:.75rem;padding:1.5rem">No topics for this filter.</p>';
    return;
  }

  document.getElementById('topic-grid').innerHTML = topics.map(t =>
    '<div class="tc anim" onclick="startQuiz(\'' + t.id + '\')">' +
      '<div class="tc-ico" style="background:' + T.acc + '18;border:1px solid ' + T.acc + '30">' + t.icon + '</div>' +
      '<div>' +
        '<div class="tc-t">' + t.title + '</div>' +
        '<div class="tc-s">' +
          '<span><span class="dd" style="background:' + (diffColor[t.diff] || T.acc) + '"></span>' + t.diff + '</span>' +
          '<span>' + t.cnt + ' Questions</span>' +
        '</div>' +
      '</div>' +
    '</div>'
  ).join('');
}

function filterTopics(val, btn) {
  document.querySelectorAll('#topic-filters .fb').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  _buildTopicCards(val);
}

/* ═══════════════════════════════════════════════════
   QUIZ ENGINE
═══════════════════════════════════════════════════ */
function startQuiz(topicId) {
  const bank = QB[topicId];
  if (!bank || !bank.length) {
    alert('Questions coming soon for this topic! Try another one.');
    return;
  }

  _stopTimer(); // stop BEFORE overwriting S.quiz (prevents stale timer)

  const qs = shuffle([...bank]).slice(0, Math.min(10, bank.length));

  // Overwrite state after stopping timer
  S.quiz.topicId = topicId;
  S.quiz.qs      = qs;
  S.quiz.idx     = 0;
  S.quiz.sel     = null;
  S.quiz.correct = 0;
  S.quiz.timerId = null;
  S.quiz.t       = 45;
  S.quiz.log     = [];
  S.quiz.t0      = Date.now();

  const mod = TRACKS[S.track].modules.find(m => m.id === topicId);
  document.getElementById('quiz-title').textContent = mod ? mod.title : topicId;
  document.getElementById('qt').textContent = qs.length;

  // Show quiz UI, hide results
  document.getElementById('res-wrap').classList.add('hidden');
  document.getElementById('qwrap').classList.remove('hidden');
  document.getElementById('qact-wrap').style.display   = 'flex';
  document.getElementById('ptrack-wrap').style.display = 'block';

  showPg('pg-quiz');
  renderQ();
}

function renderQ() {
  const { qs, idx } = S.quiz;
  if (idx >= qs.length) { showResults(); return; }

  const q = qs[idx];
  S.quiz.sel = null;

  document.getElementById('btn-nxt').disabled = true;
  document.getElementById('qn').textContent   = 'QUESTION ' + String(idx + 1).padStart(2, '0') + ' / ' + qs.length;
  document.getElementById('qc').textContent   = idx + 1;
  document.getElementById('qtext').innerHTML  = q.q;
  document.getElementById('qexpl').style.display = 'none';
  document.getElementById('qprog').style.width   = ((idx / qs.length) * 100) + '%';

  document.getElementById('qopts').innerHTML = q.opts.map((o, i) =>
    '<div class="opt" onclick="pickOpt(' + i + ')" id="o' + i + '">' +
      '<div class="ol">' + 'ABCD'[i] + '</div><span>' + o + '</span>' +
    '</div>'
  ).join('');

  _startTimer();
}

function pickOpt(i) {
  if (S.quiz.sel !== null) return; // already answered (includes -1 = timed out)

  _stopTimer(); // stop timer immediately on answer

  const q = S.quiz.qs[S.quiz.idx];
  S.quiz.sel = i;

  // Disable all options
  document.querySelectorAll('#qopts .opt').forEach(o => o.classList.add('dis'));
  document.getElementById('o' + i).classList.add('sel');

  if (i === q.ans) {
    document.getElementById('o' + i).classList.add('ok');
    S.quiz.correct++;
    S.quiz.log.push({ correct: true, topic: q.topic || 'General' });
  } else {
    document.getElementById('o' + i).classList.add('ng');
    const corEl = document.getElementById('o' + q.ans);
    if (corEl) corEl.classList.add('ok');
    S.quiz.log.push({ correct: false, topic: q.topic || 'General' });
  }

  document.getElementById('qexpl-txt').textContent = q.exp;
  document.getElementById('qexpl').style.display   = 'block';
  document.getElementById('btn-nxt').disabled = false;
}

function nextQ() {
  _stopTimer();
  S.quiz.idx++;
  renderQ();
}

function restartQuiz() {
  _stopTimer();
  startQuiz(S.quiz.topicId);
}

function showResults() {
  _stopTimer();

  document.getElementById('qwrap').classList.add('hidden');
  document.getElementById('qact-wrap').style.display   = 'none';
  document.getElementById('ptrack-wrap').style.display = 'none';

  const { correct, qs, log, t0 } = S.quiz;
  const total = qs.length || 1;
  const pct   = Math.round(correct / total * 100);
  const secs  = Math.max(0, Math.round((Date.now() - t0) / 1000));
  const xp    = correct * 12 + (pct >= 80 ? 50 : 0);

  S.xp[S.track] += xp;
  document.getElementById('xp-val').textContent = S.xp[S.track].toLocaleString();
  document.getElementById('rscore').textContent = correct + '/' + total;
  document.getElementById('rscore').style.color = pct >= 70 ? '#10F57A' : pct >= 50 ? 'var(--warn)' : 'var(--err)';
  document.getElementById('rpct').textContent   = pct + '%';
  document.getElementById('rtime').textContent  = Math.floor(secs / 60) + 'm ' + (secs % 60) + 's';
  document.getElementById('rxp').textContent    = '+' + xp + ' XP';

  // Topic breakdown
  const tmap = {};
  log.forEach(l => {
    const k = l.topic || 'General';
    if (!tmap[k]) tmap[k] = { c: 0, t: 0 };
    tmap[k].t++;
    if (l.correct) tmap[k].c++;
  });

  document.getElementById('bd-rows').innerHTML = Object.entries(tmap).map(([k, v]) => {
    const p = Math.round(v.c / v.t * 100);
    const col = p >= 70 ? '#10F57A' : p >= 50 ? 'var(--warn)' : 'var(--err)';
    return '<div class="bd-row">' +
      '<span class="bd-n">' + k + '</span>' +
      '<div class="bd-bar"><div class="bd-f" style="width:' + p + '%;background:' + col + '"></div></div>' +
      '<span class="bd-c">' + v.c + '/' + v.t + '</span>' +
    '</div>';
  }).join('');

  document.getElementById('res-wrap').classList.remove('hidden');
}

/* ═══════════════════════════════════════════════════
   APTITUDE
═══════════════════════════════════════════════════ */
function renderApt() {
  const T = TRACKS[S.track];
  document.getElementById('apt-title').textContent = T.aptTitle;
  document.getElementById('apt-desc').textContent  = T.aptDesc;

  document.getElementById('asecs').innerHTML = T.aptSecs.map((s, i) =>
    '<div class="asec' + (i === 0 ? ' on' : '') + '" onclick="loadAptSec(\'' + s.id + '\', this)">' +
      '<div class="asec-i">' + s.icon + '</div>' +
      '<div class="asec-t">' + s.name + '</div>' +
      '<div class="asec-s">' + s.desc + '</div>' +
    '</div>'
  ).join('');

  loadAptSec(T.aptSecs[0].id, document.querySelector('.asec'));
}

function loadAptSec(id, el) {
  document.querySelectorAll('.asec').forEach(s => s.classList.remove('on'));
  if (el) el.classList.add('on');
  const qs = APT[id] || APT.quant;

  // FIX: Don't pass exp through inline onclick — use data attributes to avoid
  // quote/apostrophe crashes in explanation text
  document.getElementById('apt-area').innerHTML = qs.map((q, qi) =>
    '<div class="qcard anim" style="animation-delay:' + (qi * .08) + 's;margin-bottom:.85rem">' +
      '<div class="qn">APTITUDE Q' + (qi + 1) + '</div>' +
      '<div class="qt" style="font-size:1.05rem">' + q.q + '</div>' +
      '<div class="opts" id="ao' + qi + '">' +
        q.opts.map((o, oi) =>
          '<div class="opt" id="ao' + qi + '-' + oi + '" ' +
               'data-qi="' + qi + '" data-oi="' + oi + '" data-ans="' + q.ans + '" ' +
               'onclick="pickApt(this)">' +
            '<div class="ol">' + 'ABCD'[oi] + '</div><span>' + o + '</span>' +
          '</div>'
        ).join('') +
      '</div>' +
      '<div class="expl" id="ae' + qi + '"><div class="expl-l">💡 Solution</div><div id="ae-t' + qi + '"></div></div>' +
    '</div>'
  ).join('');

  // Store exp text safely in dataset after rendering (no escaping issues)
  qs.forEach((q, qi) => {
    q.opts.forEach((_, oi) => {
      const optEl = document.getElementById('ao' + qi + '-' + oi);
      if (optEl) optEl.dataset.exp = q.exp;
    });
  });
}

function pickApt(el) {
  const qi  = parseInt(el.dataset.qi);
  const oi  = parseInt(el.dataset.oi);
  const ans = parseInt(el.dataset.ans);
  const exp = el.dataset.exp || '';

  // Already answered this question? ignore
  const container = document.getElementById('ao' + qi);
  if (!container || container.querySelector('.dis')) return;

  container.querySelectorAll('.opt').forEach(o => o.classList.add('dis'));
  el.classList.add('sel');

  if (oi === ans) {
    el.classList.add('ok');
  } else {
    el.classList.add('ng');
    const corEl = document.getElementById('ao' + qi + '-' + ans);
    if (corEl) corEl.classList.add('ok');
  }

  const expTxt = document.getElementById('ae-t' + qi);
  const expBox = document.getElementById('ae' + qi);
  if (expTxt) expTxt.textContent = exp;
  if (expBox) expBox.style.display = 'block';
}

/* ═══════════════════════════════════════════════════
   MOCK INTERVIEW
═══════════════════════════════════════════════════ */
const CO_COLORS = {
  Google:'#4285F4', Amazon:'#FF9900', Meta:'#0081FB', Microsoft:'#00A4EF',
  Netflix:'#E50914', OpenAI:'#10A37F', Apple:'#999', Startup:'#A78BFA',
  Deloitte:'#86BC25', McKinsey:'#4A90D9', BCG:'#1E90FF', Accenture:'#A100FF',
  KPMG:'#00338D', 'Boston Dynamics':'#10F5A0', Tesla:'#E31937',
  Waymo:'#1A73E8', 'ABB Robotics':'#FF4444', 'Agility Robotics':'#10F5A0',
  iRobot:'#C3272B', Nuro:'#1DB954',
};

function renderMock(filterIdx) {
  const T   = TRACKS[S.track];
  const idx = Math.max(0, Math.min(filterIdx, T.mockKeys.length - 1));
  S.mockFilterIdx = idx;

  const key = T.mockKeys[idx];
  const qs  = IQS[key] || [];

  document.getElementById('mock-filters').innerHTML = T.mockFilters.map((f, i) =>
    '<button class="fb' + (i === idx ? ' on' : '') + '" onclick="renderMock(' + i + ')">' + f + '</button>'
  ).join('');

  if (!qs.length) {
    document.getElementById('mock-area').innerHTML =
      '<div style="text-align:center;padding:3rem;color:var(--muted);font-size:.75rem">' +
        'More questions coming soon for this filter.<br>' +
        '<button class="fb on" style="margin-top:1rem" onclick="renderMock(0)">View All Rounds</button>' +
      '</div>';
    return;
  }

  document.getElementById('mock-area').innerHTML = qs.map((q, i) => {
    const cc = CO_COLORS[q.co] || 'var(--acc)';
    const tagCls = q.type === 'Technical' ? 'ta' : q.type === 'Behavioral' ? 'to' : 'tg';
    return '<div class="icard anim" style="animation-delay:' + (i * .1) + 's">' +
      '<div class="ihdr">' +
        '<div class="iav" style="background:' + cc + '22;color:' + cc + '">' + q.co[0] + '</div>' +
        '<div style="flex:1">' +
          '<div class="irn">' + q.co + ' — ' + q.type + ' Round</div>' +
          '<div class="irc">Placement Interview Question</div>' +
        '</div>' +
        '<span class="tag ' + tagCls + '">' + q.type + '</span>' +
      '</div>' +
      '<div class="iq">' + q.q + '</div>' +
      '<button class="hbtn" onclick="toggleHint(\'hb' + i + '\', this)">▶ Key Points to Cover</button>' +
      '<div class="hbox" id="hb' + i + '">' +
        '<ul>' + q.hints.map(h => '<li>' + h + '</li>').join('') + '</ul>' +
      '</div>' +
      '<textarea class="ans-area" id="ia' + i + '" ' +
        'placeholder="Write your structured answer here…&#10;&#10;Technical: step-by-step with trade-offs&#10;Behavioral: STAR format (Situation, Task, Action, Result)&#10;Case: hypothesis → data → insight → recommendation">' +
      '</textarea>' +
      '<div class="ift">' +
        '<span style="font-size:.62rem;color:var(--muted)">Write your answer → get AI feedback</span>' +
        '<button class="eval-btn" id="evalbtn' + i + '" ' +
          'onclick="evalAnswer(' + i + ', \'' + q.type + '\')">🤖 AI Feedback</button>' +
      '</div>' +
      '<div class="aifb" id="fb' + i + '">' +
        '<div class="aifb-h">AI Evaluation</div>' +
        '<div id="fbc' + i + '"></div>' +
      '</div>' +
    '</div>';
  }).join('');
}

function toggleHint(id, btn) {
  const el = document.getElementById(id);
  if (!el) return;
  const vis = el.style.display === 'block';
  el.style.display = vis ? 'none' : 'block';
  btn.textContent  = (vis ? '▶' : '▼') + ' Key Points to Cover';
}

async function evalAnswer(idx, type) {
  const ansEl = document.getElementById('ia' + idx);
  const ans   = ansEl ? ansEl.value.trim() : '';
  if (!ans) { alert('Please write your answer first!'); return; }

  const fbEl  = document.getElementById('fb'     + idx);
  const fbCt  = document.getElementById('fbc'    + idx);
  const evalB = document.getElementById('evalbtn'+ idx);

  if (!fbEl || !fbCt) return;
  fbEl.style.display = 'block';
  if (evalB) evalB.disabled = true;

  fbCt.innerHTML =
    '<div style="font-size:.7rem;color:var(--muted);display:flex;align-items:center;gap:.45rem">' +
    '<div class="ld"><span></span><span></span><span></span></div> Analysing your answer…</div>';

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 450,
        messages: [{
          role: 'user',
          content: 'You are a senior interviewer at a top tech company evaluating a placement candidate.\n' +
            'Question type: ' + type + '\n' +
            'Candidate answer: ' + ans.replace(/"/g, "'") + '\n\n' +
            'Respond ONLY in this exact format, no markdown, no asterisks:\n' +
            'SCORE: X/10\n' +
            'STRENGTH: one specific strength\n' +
            'IMPROVE: one specific improvement needed\n' +
            'TIP: one actionable tip to elevate this answer'
        }]
      })
    });

    const data  = await res.json();
    if (data.error) throw new Error(data.error.message);

    const text  = (data.content || []).map(c => c.text || '').join('');
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    const get   = prefix => {
      const line = lines.find(l => l.toUpperCase().startsWith(prefix.toUpperCase()));
      return line ? line.replace(new RegExp('^' + prefix + '\\s*', 'i'), '').trim() : '—';
    };

    fbCt.innerHTML =
      '<div class="fbs">' +
        '<div class="fbs-i"><div class="fbs-v">' + get('SCORE:') + '</div><div class="fbs-l">Score</div></div>' +
        '<div class="fbs-i"><div class="fbs-v" style="font-size:.9rem;color:#10F57A">✓</div><div class="fbs-l">Done</div></div>' +
      '</div>' +
      '<div class="fb-t">' +
        '<div style="margin-bottom:.6rem"><span style="color:#10F57A">✦ Strength: </span>' + get('STRENGTH:') + '</div>' +
        '<div style="margin-bottom:.6rem"><span style="color:var(--warn)">⚠ Improve: </span>' + get('IMPROVE:') + '</div>' +
        '<div><span style="color:var(--acc)">→ Tip: </span>' + get('TIP:') + '</div>' +
      '</div>';

  } catch (e) {
    const fallback = type === 'Behavioral'
      ? 'Use STAR: Situation → Task → Action → Result. Keep each section concise.'
      : type === 'Case Study'
      ? 'Structure: clarify scope → hypothesis tree → data analysis → insight → recommendation.'
      : 'Be specific, mention trade-offs, and walk through reasoning step by step.';

    fbCt.innerHTML =
      '<div class="fb-t" style="color:var(--muted)">' +
        'AI feedback unavailable. Review your answer against the key points above.<br>' +
        '<span style="font-size:.65rem;margin-top:.4rem;display:block;color:var(--acc)">Tip: ' + fallback + '</span>' +
      '</div>';
  } finally {
    if (evalB) evalB.disabled = false;
  }
}

/* ═══════════════════════════════════════════════════
   FLASHCARDS
═══════════════════════════════════════════════════ */
function initFC() {
  const T    = TRACKS[S.track];
  const deck = FC_DECKS[T.id] || FC_DECKS.ds;

  S.fc = { deck: [...deck], idx: 0, flipped: false, status: new Array(deck.length).fill('unseen') };
  if (deck.length) S.fc.status[0] = 'cur';

  const cats = ['All', ...new Set(deck.map(c => c.cat))];
  document.getElementById('fc-filters').innerHTML = cats.map((c, i) =>
    '<button class="fb' + (i === 0 ? ' on' : '') + '" onclick="filterFC(\'' + c + '\', this)">' + c + '</button>'
  ).join('');

  renderFC();
}

function filterFC(cat, btn) {
  document.querySelectorAll('#fc-filters .fb').forEach(b => b.classList.remove('on'));
  if (btn) btn.classList.add('on');

  const T        = TRACKS[S.track];
  const fullDeck = FC_DECKS[T.id] || FC_DECKS.ds;
  const deck     = cat === 'All' ? [...fullDeck] : fullDeck.filter(c => c.cat === cat);

  S.fc = { deck, idx: 0, flipped: false, status: new Array(deck.length).fill('unseen') };
  if (deck.length) S.fc.status[0] = 'cur';
  renderFC();
}

function renderFC() {
  const { deck, idx } = S.fc;
  if (!deck.length) return;
  const c = deck[idx];

  document.getElementById('fc-cur').textContent  = idx + 1;
  document.getElementById('fc-tot').textContent  = deck.length;
  document.getElementById('fc-cat').textContent  = c.cat;
  document.getElementById('fc-q').textContent    = c.q;
  document.getElementById('fc-a').textContent    = c.a;
  document.getElementById('fc-hint').textContent = c.hint || 'Click card to reveal answer';

  // Always reset to front face when card changes
  S.fc.flipped = false;
  document.getElementById('fc-card').classList.remove('flipped');

  document.getElementById('fc-dots').innerHTML = S.fc.status.map((st, i) =>
    '<div class="fcd ' + st + '" title="Card ' + (i+1) + '" onclick="fcGoto(' + i + ')"></div>'
  ).join('');
}

function flipFC() {
  S.fc.flipped = !S.fc.flipped;
  document.getElementById('fc-card').classList.toggle('flipped', S.fc.flipped);
}

function fcNext() {
  const { deck, idx } = S.fc;
  if (!deck.length) return;
  if (S.fc.status[idx] === 'cur') S.fc.status[idx] = 'seen';
  if (idx < deck.length - 1) {
    S.fc.idx++;
    S.fc.status[S.fc.idx] = 'cur';
    renderFC();
  } else {
    // FIX: on last card, re-render to update dots (e.g. after marking)
    renderFC();
  }
}

function fcPrev() {
  const { deck, idx } = S.fc;
  if (!deck.length || idx === 0) return;
  if (S.fc.status[idx] === 'cur') S.fc.status[idx] = 'seen';
  S.fc.idx--;
  S.fc.status[S.fc.idx] = 'cur';
  renderFC();
}

function fcMark(status) {
  if (!S.fc.deck.length) return;
  S.fc.status[S.fc.idx] = status;
  fcNext();
}

function fcGoto(i) {
  const { deck, idx } = S.fc;
  if (i < 0 || i >= deck.length) return;
  if (S.fc.status[idx] === 'cur') S.fc.status[idx] = 'seen';
  S.fc.idx     = i;
  S.fc.flipped = false;
  S.fc.status[i] = 'cur';
  renderFC();
}

/* ═══════════════════════════════════════════════════
   ANALYTICS
═══════════════════════════════════════════════════ */
function renderAnalytics() {
  const T = TRACKS[S.track];

  document.getElementById('skill-rows').innerHTML = T.skills.map(s =>
    '<div class="skr">' +
      '<span class="skr-n">' + s.name + '</span>' +
      '<div class="skr-t"><div class="skr-f" style="width:' + s.pct + '%;background:' + s.color + '"></div></div>' +
      '<span class="skr-p" style="color:' + s.color + '">' + s.pct + '%</span>' +
    '</div>'
  ).join('');

  document.getElementById('weak-list').innerHTML = T.weaknesses.map(w =>
    '<div class="witem">' +
      '<div class="wico">⚠️</div>' +
      '<div class="wtxt"><strong>' + w.t + '</strong>' + w.n + '</div>' +
    '</div>'
  ).join('');

  // FIX: use seeded pseudo-random so grid doesn't flicker on every visit
  const seed = T.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  document.getElementById('act-grid').innerHTML = Array.from({ length: 84 }, (_, i) => {
    const v = Math.abs(Math.sin((seed + i) * 127.1 + 5.5)) ;
    const l = v < 0.28 ? 0 : Math.min(4, Math.floor(v * 5));
    return '<div class="ac ac-' + l + '"></div>';
  }).join('');
}

/* ═══════════════════════════════════════════════════
   LEADERBOARD
═══════════════════════════════════════════════════ */
function renderLB() {
  const T      = TRACKS[S.track];
  const medals = ['🥇', '🥈', '🥉'];
  const mClass = ['gold', 'silver', 'bronze'];

  document.getElementById('lb-body').innerHTML =
    '<div class="lbr hdr"><div>Rank</div><div>Student</div><div>XP Score</div><div>Accuracy</div><div>Badge</div></div>' +
    T.lb.map((p, i) => {
      const initials = p.name.split(' ').map(n => n[0]).join('').toUpperCase();
      return '<div class="lbr' + (p.isYou ? ' you' : '') + '">' +
        '<div class="lbrank ' + (mClass[i] || '') + '">' + (i < 3 ? medals[i] : i + 1) + '</div>' +
        '<div class="lbn">' +
          '<div class="lbav" style="background:' + p.color + '22;color:' + p.color + '">' + initials + '</div>' +
          '<span>' + p.name + (p.isYou ? ' <span style="color:var(--acc);font-size:.58rem">(You)</span>' : '') + '</span>' +
        '</div>' +
        '<div class="lbs">' + p.score.toLocaleString() + '</div>' +
        '<div class="lbacc">' + p.acc + '%</div>' +
        '<div><span class="lbbdg">' + p.badge + '</span></div>' +
      '</div>';
    }).join('');
}

/* ═══════════════════════════════════════════════════
   UTILS
═══════════════════════════════════════════════════ */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
