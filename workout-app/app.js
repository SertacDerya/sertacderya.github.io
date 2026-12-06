'use strict';

/* ============================================================
   DATA
   ============================================================ */

const WORKOUTS = {
  a: {
    title: 'Workout A',
    subtitle: 'Incline Strength + Squat',
    warmup: [
      'Easy bike, treadmill or rower — 3–4 min',
      'Bodyweight squat × 10',
      'Hip hinge × 10',
      'Scapular pull-up × 6',
      'Push-up × 8',
      'Band pull-apart × 12–15',
    ],
    exercises: [
      { name: 'Box Jump', mode: 'reps', sets: 3, repTarget: '3', restSec: 75,
        notes: ['Use a low or moderate box you can land on quietly.', 'Stop if jump height or landing quality decreases.'] },
      { name: 'Incline Barbell Bench Press', mode: 'weight', sets: 4, repTarget: '4–6', restSec: 210, weightDefault: 60,
        warmup: '20 kg × 10, 40 kg × 5, 50 kg × 3, 55 kg × 1',
        notes: ['Target approximately 2 RIR.', 'If 60 kg is too hard for 4 clean reps every set, use 55–57.5 kg.'] },
      { name: 'Weighted Pull-ups', mode: 'weight', sets: 4, repTarget: '4–6', restSec: 180, weightDefault: 10, weightLabel: 'added kg',
        warmup: 'Scapular pull-ups × 6, bodyweight × 5, bodyweight × 3, +5 kg × 2',
        notes: ['Controlled dead hang, no kicking.', 'If clean 4×6 at 1–2 RIR, move to +12.5 kg next time.'] },
      { name: 'Back Squat', mode: 'weight', sets: 3, repTarget: '5', restSec: 180, weightDefault: 50,
        warmup: '20 kg × 8, 30 kg × 5, 40 kg × 3, 45 kg × 1',
        notes: ['Depth you can control without losing position.', 'Target 2–3 RIR.'] },
      { name: 'Machine Row', mode: 'weight', sets: 3, repTarget: '8–12', restSec: 120, weightDefault: 70,
        warmup: '50 kg × 8, 60 kg × 4',
        notes: ['Brief pause with handles close to torso.'] },
      { name: 'Hamstring Curl', mode: 'weight', sets: 2, repTarget: '10–15', restSec: 90,
        notes: ['Leave about 2 RIR.', 'Lower under control.'] },
      { name: "Farmer's Carry", mode: 'distance', sets: 3, repTarget: '30–40 m', restSec: 90, weightDefault: 24, weightLabel: 'kg / hand',
        notes: ['Walk normally, no leaning or rushing.'] },
      { name: 'Side Plank', mode: 'hold', sets: 2, sides: true, targetSec: 40, restSec: 30 },
    ],
  },
  b: {
    title: 'Workout B',
    subtitle: 'Bench + Hinge + Single-leg',
    warmup: [
      'Easy bike, treadmill or rower — 3–4 min',
      'Reverse lunge × 6 per side',
      'Hip hinge × 10',
      'Push-up × 8',
      'Band row × 12',
    ],
    exercises: [
      { name: 'Broad Jump', mode: 'reps', sets: 3, repTarget: '3', restSec: 75,
        notes: ['Jump for quality, not exhaustion.', 'Land softly, reset fully between reps.'] },
      { name: 'Flat Barbell Bench Press', mode: 'weight', sets: 3, repTarget: '5–6', restSec: 210, weightDefault: 62.5,
        warmup: '20 kg × 10, 40 kg × 5, 52.5 kg × 3, 57.5–60 kg × 1',
        notes: ['Start at 62.5 kg if 65 kg would be close to failure.', 'Use safeties or a spotter.'] },
      { name: 'Dumbbell Romanian Deadlift', mode: 'weight', sets: 3, repTarget: '8–10', restSec: 150, weightDefault: 20, weightLabel: 'kg / hand',
        warmup: 'Bodyweight hinge × 10, 12 kg × 8, 16 kg × 5',
        notes: ['Hips back, dumbbells close to legs.', 'Stop before the lower back rounds.'] },
      { name: 'Bulgarian Split Squat', mode: 'weight', sets: 3, repTarget: '8', perLeg: true, restSec: 120, weightDefault: 11, weightLabel: 'kg / hand',
        warmup: 'Bodyweight × 6 per leg',
        notes: ['Use 8–10 kg if balance limits technique.'] },
      { name: 'Machine Row', mode: 'weight', sets: 3, repTarget: '8–12', restSec: 120, weightDefault: 70,
        warmup: '50 kg × 8',
        notes: ['Different grip from Workout A if available.'] },
      { name: 'Seated Dumbbell Shoulder Press', mode: 'weight', sets: 3, repTarget: '8–10', restSec: 120, weightDefault: 12, weightLabel: 'kg / hand',
        warmup: '6–8 kg × 8',
        notes: ['Neutral or angled grip if easier on shoulders.'] },
      { name: 'Rope Pushdown', mode: 'weight', sets: 2, repTarget: '10–15', restSec: 75, weightDefault: 25 },
      { name: 'Hammer Curl', mode: 'weight', sets: 2, repTarget: '8–12', restSec: 90, weightDefault: 14, weightLabel: 'kg / hand',
        notes: ['Use 16 kg only if you can avoid swinging.'] },
      { name: 'Pallof Press', mode: 'reps', sets: 2, repTarget: '10–12', perSide: true, restSec: 60,
        notes: ['Pause briefly with arms extended.', 'Do not let the torso rotate.'] },
    ],
  },
  c: {
    title: 'Workout C',
    subtitle: 'Pull-up Volume + Incline Volume + Legs',
    warmup: [
      'Easy bike, treadmill or rower — 3–4 min',
      'Bodyweight squat × 10',
      'Scapular pull-up × 6',
      'Push-up × 8',
      'Low pogo jumps × 15',
    ],
    exercises: [
      { name: 'Low Pogo Jumps', mode: 'reps', sets: 2, repTarget: '15–20', restSec: 60,
        notes: ['Keep contacts light and springy.'] },
      { name: 'Weighted Pull-ups — Volume', mode: 'weight', sets: 3, repTarget: '6–8', restSec: 165, weightDefault: 5, weightLabel: 'added kg',
        warmup: 'Bodyweight × 5, bodyweight × 3, +2.5 kg × 2',
        notes: ['Use bodyweight if elbows/shoulders haven’t recovered.'] },
      { name: 'Incline Barbell Bench Press — Volume', mode: 'weight', sets: 3, repTarget: '6–8', restSec: 165, weightDefault: 55,
        warmup: '20 kg × 10, 40 kg × 5, 50 kg × 2',
        notes: ['Same angle and grip as Workout A.', 'Keep about 2 RIR.'] },
      { name: 'Back Squat — Volume', mode: 'weight', sets: 3, repTarget: '6–8', restSec: 180, weightDefault: 45,
        warmup: '20 kg × 8, 35 kg × 5',
        notes: ['About 5–10 kg lighter than Workout A.'] },
      { name: 'Hamstring Curl', mode: 'weight', sets: 3, repTarget: '10–12', restSec: 90 },
      { name: 'Dumbbell Reverse Fly', mode: 'weight', sets: 2, repTarget: '12–15', restSec: 75, weightDefault: 4, weightLabel: 'kg / hand',
        notes: ['Slow, controlled, no swinging.'] },
      { name: 'Standing Calf Raise', mode: 'weight', sets: 3, repTarget: '10–15', restSec: 90,
        notes: ['Brief pause at bottom and top.'] },
      { name: 'Ab Wheel', mode: 'reps', sets: 3, repTarget: '6–10', restSec: 90,
        notes: ['Only the range you can control without lower-back extension.'] },
      { name: 'Heavy Bag', mode: 'round', sets: 4, targetSec: 120, restSec: 75, optional: true,
        notes: ['About 60–70% effort.', 'Skip if recovery is poor.'] },
    ],
  },
};

const DAY_WORKOUT = { 1: 'a', 3: 'b', 5: 'c' }; // Mon/Wed/Fri
const DAY_NOTE = {
  0: 'Rest',
  2: 'Easy run or rest',
  4: 'Rest or easy walking',
  6: 'Optional easy cardio',
};

/* ============================================================
   STORAGE
   ============================================================ */

const STORE_KEY = 'workoutapp.v1';

function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return { lastValues: {}, history: [], settings: { sound: true } };
}

function saveStore() {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

const store = loadStore();

/* ============================================================
   STATE
   ============================================================ */

let currentSession = null; // { workoutId, date, progress: { exIndex: [ {..} ] } }
let activeTab = 'home';
const openPanels = new Set();

/* ============================================================
   HELPERS
   ============================================================ */

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

function fmtTime(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function repLower(target) {
  const m = String(target).match(/\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : '';
}

function exId(workoutId, i) {
  return `${workoutId}-${i}`;
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 300);
  }, 1800);
}

function lastDoneLabel(workoutId) {
  const sessions = store.history.filter((s) => s.workoutId === workoutId);
  if (!sessions.length) return 'Not logged yet';
  const last = sessions[sessions.length - 1];
  return `Last: ${fmtDate(last.date)}`;
}

/* ============================================================
   AUDIO
   ============================================================ */

let audioCtx = null;
function beep(count = 1) {
  if (!store.settings.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    let t = audioCtx.currentTime;
    for (let i = 0; i < count; i++) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.35, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
      t += 0.32;
    }
  } catch (e) { /* ignore */ }
}

/* ============================================================
   TIMER ENGINE + OVERLAY
   ============================================================ */

const Timer = {
  seconds: 0,
  remaining: 0,
  running: false,
  endAt: 0,
  intervalId: null,
  label: '',
  onDone: null,
  wakeLock: null,

  open(seconds, label, onDone) {
    this.seconds = seconds;
    this.remaining = seconds;
    this.label = label;
    this.onDone = onDone || null;
    $('#timerLabel').textContent = label;
    $('#timerOverlay').classList.remove('hidden');
    this.updateUI();
    this.start();
  },

  close() {
    this.stop();
    $('#timerOverlay').classList.add('hidden');
  },

  start() {
    if (this.running) return;
    this.running = true;
    this.endAt = Date.now() + this.remaining * 1000;
    this.requestWakeLock();
    $('#timerToggle').textContent = 'Pause';
    this.tick();
    this.intervalId = setInterval(() => this.tick(), 200);
  },

  pause() {
    if (!this.running) return;
    this.running = false;
    clearInterval(this.intervalId);
    this.releaseWakeLock();
    $('#timerToggle').textContent = 'Resume';
  },

  toggle() {
    if (this.running) this.pause();
    else this.start();
  },

  addSeconds(n) {
    this.remaining = Math.max(0, this.remaining + n);
    this.seconds = Math.max(this.seconds, this.remaining);
    this.endAt = Date.now() + this.remaining * 1000;
    this.updateUI();
  },

  stop() {
    this.running = false;
    clearInterval(this.intervalId);
    this.releaseWakeLock();
  },

  tick() {
    if (this.running) {
      this.remaining = Math.max(0, (this.endAt - Date.now()) / 1000);
    }
    this.updateUI();
    if (this.running && this.remaining <= 0) {
      this.stop();
      beep(3);
      $('#timerToggle').textContent = 'Start';
      $('#timerRing').classList.add('done');
      const cb = this.onDone;
      this.onDone = null;
      if (cb) cb();
    }
  },

  updateUI() {
    $('#timerTime').textContent = fmtTime(this.remaining);
    const frac = this.seconds > 0 ? this.remaining / this.seconds : 0;
    const circumference = 2 * Math.PI * 54;
    $('#timerRingFg').style.strokeDashoffset = String(circumference * (1 - frac));
    if (this.remaining > 0) $('#timerRing').classList.remove('done');
  },

  async requestWakeLock() {
    try {
      if ('wakeLock' in navigator) this.wakeLock = await navigator.wakeLock.request('screen');
    } catch (e) { /* ignore */ }
  },

  releaseWakeLock() {
    if (this.wakeLock) {
      this.wakeLock.release().catch(() => {});
      this.wakeLock = null;
    }
  },
};

/* ============================================================
   RENDER: HOME
   ============================================================ */

function renderHome() {
  const el = $('#view-home');
  const now = new Date();
  const dow = now.getDay();
  const todayId = DAY_WORKOUT[dow];
  const dateStr = now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

  let todayCard;
  if (todayId) {
    const w = WORKOUTS[todayId];
    todayCard = `
      <div class="today-card">
        <div class="today-label">Today · ${dateStr}</div>
        <div class="today-title">${w.title} — ${w.subtitle}</div>
        <button class="btn-primary" data-action="start" data-workout="${todayId}">Start Workout</button>
      </div>`;
  } else {
    todayCard = `
      <div class="today-card today-card--rest">
        <div class="today-label">Today · ${dateStr}</div>
        <div class="today-title">${DAY_NOTE[dow]}</div>
      </div>`;
  }

  const cards = Object.keys(WORKOUTS).map((id) => {
    const w = WORKOUTS[id];
    return `
      <div class="workout-card">
        <div class="workout-card-head">
          <div>
            <div class="workout-card-title">${w.title}</div>
            <div class="workout-card-sub">${w.subtitle}</div>
          </div>
        </div>
        <div class="workout-card-meta">${w.exercises.length} exercises · ${lastDoneLabel(id)}</div>
        <button class="btn-secondary" data-action="start" data-workout="${id}">Start</button>
      </div>`;
  }).join('');

  el.innerHTML = `
    <h1>Strength &amp; Athleticism</h1>
    ${todayCard}
    <h2>Workouts</h2>
    <div class="workout-list">${cards}</div>
  `;
}

/* ============================================================
   RENDER: SESSION
   ============================================================ */

function slotsForExercise(ex) {
  return ex.sides ? ex.sets * 2 : ex.sets;
}

function slotLabel(ex, i) {
  if (ex.sides) {
    const setNum = Math.floor(i / 2) + 1;
    const side = i % 2 === 0 ? 'Left' : 'Right';
    return `Set ${setNum} · ${side}`;
  }
  return `Set ${i + 1} of ${ex.sets}`;
}

function startWorkout(workoutId) {
  currentSession = {
    workoutId,
    date: new Date().toISOString(),
    progress: {},
  };
  setTab('session');
  renderSession();
}

function renderSession() {
  const el = $('#view-session');
  if (!currentSession) return;
  const w = WORKOUTS[currentSession.workoutId];

  const warmupOpen = openPanels.has('warmup-general');
  const warmupHtml = `
    <div class="ex-card ex-card--warmup">
      <div class="ex-head ${warmupOpen ? 'open' : ''}" data-toggle="warmup-general">
        <div class="ex-name">General Warm-up</div>
        <div class="chev">▾</div>
      </div>
      <ul class="ex-notes ${warmupOpen ? '' : 'collapsed'}" data-panel="warmup-general">
        ${w.warmup.map((s) => `<li>${s}</li>`).join('')}
      </ul>
    </div>`;

  const exercisesHtml = w.exercises.map((ex, i) => renderExerciseCard(ex, i)).join('');

  el.innerHTML = `
    <div class="session-header">
      <button class="icon-btn" data-action="back-home" aria-label="Back">←</button>
      <div class="session-title">
        <div class="session-title-main">${w.title}</div>
        <div class="session-title-sub">${w.subtitle}</div>
      </div>
      <button class="btn-finish" data-action="finish">Finish</button>
    </div>
    ${warmupHtml}
    ${exercisesHtml}
    <div class="session-bottom-space"></div>
  `;
}

function renderExerciseCard(ex, exIndex) {
  const id = exId(currentSession.workoutId, exIndex);
  const done = currentSession.progress[id] || [];
  const totalSlots = slotsForExercise(ex);
  const complete = done.length >= totalSlots;

  const targetLabel = ex.mode === 'hold'
    ? `${ex.sets} × ~${ex.targetSec}s per side`
    : ex.mode === 'round'
    ? `${ex.sets} × ${fmtTime(ex.targetSec)}`
    : `${ex.sets} × ${ex.repTarget}${ex.perLeg ? ' / leg' : ex.perSide ? ' / side' : ''}`;

  const restLabel = `Rest ${fmtTime(ex.restSec)}`;

  const doneChips = done.map((d, i) => `<span class="set-chip">${chipText(ex, d, i)}</span>`).join('');

  let activeArea = '';
  if (!complete) {
    const slotIdx = done.length;
    activeArea = renderActiveSlot(ex, exIndex, slotIdx);
  } else {
    activeArea = `<div class="ex-complete">✓ Complete</div>`;
  }

  const infoBits = [];
  if (ex.warmup) infoBits.push(`<div class="ex-note"><b>Warm-up:</b> ${ex.warmup}</div>`);
  (ex.notes || []).forEach((n) => infoBits.push(`<div class="ex-note">${n}</div>`));
  const infoOpen = openPanels.has(`info-${id}`);
  const infoHtml = infoBits.length
    ? `<div class="ex-notes ${infoOpen ? '' : 'collapsed'}" data-panel="info-${id}">${infoBits.join('')}</div>`
    : '';

  return `
    <div class="ex-card ${complete ? 'ex-card--complete' : ''}" data-ex="${id}">
      <div class="ex-head ${infoOpen ? 'open' : ''}" ${infoBits.length ? `data-toggle="info-${id}"` : ''}>
        <div>
          <div class="ex-name">${ex.name}${ex.optional ? ' <span class="tag-optional">optional</span>' : ''}</div>
          <div class="ex-target">${targetLabel} · ${restLabel}</div>
        </div>
        ${infoBits.length ? '<div class="chev">▾</div>' : ''}
      </div>
      ${infoHtml}
      ${doneChips ? `<div class="set-chips">${doneChips}</div>` : ''}
      ${activeArea}
    </div>`;
}

function chipText(ex, d, i) {
  if (ex.mode === 'weight') return `${d.weight ?? '–'}kg × ${d.reps}${d.rir != null ? ` · RIR${d.rir}` : ''}`;
  if (ex.mode === 'distance') return `${d.weight ?? '–'}kg × ${d.reps}m`;
  if (ex.mode === 'reps') return `${d.reps} reps`;
  if (ex.mode === 'hold' || ex.mode === 'round') return `${fmtTime(d.durationSec)}`;
  return '';
}

function renderActiveSlot(ex, exIndex, slotIdx) {
  const id = exId(currentSession.workoutId, exIndex);
  const last = store.lastValues[id] || {};

  if (ex.mode === 'weight' || ex.mode === 'distance') {
    const weightVal = last.weight ?? ex.weightDefault ?? '';
    const repsVal = last.reps ?? repLower(ex.repTarget);
    const repsLabel = ex.mode === 'distance' ? 'meters' : 'reps';
    return `
      <div class="active-slot">
        <div class="slot-label">${slotLabel(ex, slotIdx)}</div>
        <div class="stepper-row">
          <div class="stepper">
            <label>${ex.weightLabel || 'kg'}</label>
            <div class="stepper-controls">
              <button data-action="step" data-field="weight" data-delta="-2.5">−</button>
              <input type="number" inputmode="decimal" class="slot-input" data-field="weight" value="${weightVal}">
              <button data-action="step" data-field="weight" data-delta="2.5">+</button>
            </div>
          </div>
          <div class="stepper">
            <label>${repsLabel}</label>
            <div class="stepper-controls">
              <button data-action="step" data-field="reps" data-delta="-1">−</button>
              <input type="number" inputmode="numeric" class="slot-input" data-field="reps" value="${repsVal}">
              <button data-action="step" data-field="reps" data-delta="1">+</button>
            </div>
          </div>
        </div>
        <div class="rir-row">
          ${[0, 1, 2, 3].map((r) => `<button class="rir-chip" data-action="rir" data-rir="${r}">${r === 3 ? '3+' : r}</button>`).join('')}
        </div>
        <button class="btn-log" data-action="log" data-ex="${exIndex}">Log Set</button>
      </div>`;
  }

  if (ex.mode === 'reps') {
    const repsVal = last.reps ?? repLower(ex.repTarget);
    return `
      <div class="active-slot">
        <div class="slot-label">${slotLabel(ex, slotIdx)}</div>
        <div class="stepper-row">
          <div class="stepper">
            <label>reps</label>
            <div class="stepper-controls">
              <button data-action="step" data-field="reps" data-delta="-1">−</button>
              <input type="number" inputmode="numeric" class="slot-input" data-field="reps" value="${repsVal}">
              <button data-action="step" data-field="reps" data-delta="1">+</button>
            </div>
          </div>
        </div>
        <button class="btn-log" data-action="log" data-ex="${exIndex}">Log Set</button>
      </div>`;
  }

  if (ex.mode === 'hold' || ex.mode === 'round') {
    return `
      <div class="active-slot">
        <div class="slot-label">${slotLabel(ex, slotIdx)}</div>
        <button class="btn-log btn-timer" data-action="start-timer" data-ex="${exIndex}">
          ▶ Start ${fmtTime(ex.targetSec)}
        </button>
        ${ex.optional ? `<button class="btn-skip" data-action="skip" data-ex="${exIndex}">Skip (optional)</button>` : ''}
      </div>`;
  }

  return '';
}

function stepField(card, field, delta) {
  const input = card.querySelector(`.slot-input[data-field="${field}"]`);
  if (!input) return;
  let v = parseFloat(input.value || '0') + delta;
  if (v < 0) v = 0;
  input.value = (Math.round(v * 100) / 100).toString();
}

function logSet(exIndex) {
  const w = WORKOUTS[currentSession.workoutId];
  const ex = w.exercises[exIndex];
  const id = exId(currentSession.workoutId, exIndex);
  const card = $(`.ex-card[data-ex="${id}"]`);

  let entry = {};
  if (ex.mode === 'weight' || ex.mode === 'distance') {
    const weight = parseFloat(card.querySelector('.slot-input[data-field="weight"]').value) || 0;
    const reps = parseFloat(card.querySelector('.slot-input[data-field="reps"]').value) || 0;
    const rirBtn = card.querySelector('.rir-chip.selected');
    const rir = rirBtn ? rirBtn.dataset.rir : null;
    entry = { weight, reps, rir };
    store.lastValues[id] = { weight, reps };
  } else if (ex.mode === 'reps') {
    const reps = parseFloat(card.querySelector('.slot-input[data-field="reps"]').value) || 0;
    entry = { reps };
    store.lastValues[id] = { reps };
  }

  currentSession.progress[id] = currentSession.progress[id] || [];
  currentSession.progress[id].push(entry);
  saveStore();
  renderSession();
  maybeOpenRest(ex, id);
}

function startExerciseTimer(exIndex) {
  const w = WORKOUTS[currentSession.workoutId];
  const ex = w.exercises[exIndex];
  const id = exId(currentSession.workoutId, exIndex);
  const slotIdx = (currentSession.progress[id] || []).length;
  const label = `${ex.name} — ${slotLabel(ex, slotIdx)}`;

  Timer.open(ex.targetSec, label, () => {
    currentSession.progress[id] = currentSession.progress[id] || [];
    currentSession.progress[id].push({ durationSec: ex.targetSec });
    saveStore();
    setTimeout(() => {
      Timer.close();
      renderSession();
      maybeOpenRest(ex, id);
    }, 900);
  });
}

function skipSet(exIndex) {
  const w = WORKOUTS[currentSession.workoutId];
  const ex = w.exercises[exIndex];
  const id = exId(currentSession.workoutId, exIndex);
  currentSession.progress[id] = currentSession.progress[id] || [];
  const remaining = slotsForExercise(ex) - currentSession.progress[id].length;
  for (let i = 0; i < remaining; i++) currentSession.progress[id].push({ skipped: true });
  saveStore();
  renderSession();
}

function maybeOpenRest(ex, id) {
  const doneCount = currentSession.progress[id].length;
  const total = slotsForExercise(ex);
  if (doneCount >= total) return; // exercise finished, no rest needed
  Timer.open(ex.restSec, `Rest — ${ex.name}`, () => {
    setTimeout(() => Timer.close(), 900);
  });
}

function finishWorkout() {
  const totalSets = Object.values(currentSession.progress).reduce((n, arr) => n + arr.filter((s) => !s.skipped).length, 0);
  if (totalSets === 0) {
    if (!confirm('No sets logged yet. Finish anyway?')) return;
  }
  currentSession.entries = currentSession.progress;
  store.history.push(currentSession);
  saveStore();
  currentSession = null;
  setTab('home');
  renderHome();
  showToast('Workout saved');
}

/* ============================================================
   RENDER: TIMER TAB
   ============================================================ */

function renderTimerTab() {
  const el = $('#view-timer');
  el.innerHTML = `
    <h1>Timer</h1>
    <p class="tab-sub">Rest countdown or a standalone interval. Use it freestanding, or start one from inside a workout.</p>
    <div class="preset-grid">
      ${[30, 60, 90, 120, 150, 180, 210, 240, 300].map((s) => `<button class="preset-chip" data-action="preset-timer" data-sec="${s}">${fmtTime(s)}</button>`).join('')}
    </div>
    <div class="custom-timer-row">
      <input type="number" id="customSec" class="slot-input" placeholder="Custom seconds" inputmode="numeric">
      <button class="btn-primary" data-action="custom-timer">Start</button>
    </div>
  `;
}

/* ============================================================
   RENDER: HISTORY TAB
   ============================================================ */

function renderHistory() {
  const el = $('#view-history');
  const sessions = [...store.history].reverse();

  const list = sessions.length ? sessions.map((s, revIdx) => {
    const idx = store.history.length - 1 - revIdx;
    const w = WORKOUTS[s.workoutId];
    const entries = Object.entries(s.entries || s.progress || {});
    const totalSets = entries.reduce((n, [, arr]) => n + arr.filter((x) => !x.skipped).length, 0);
    const detail = entries.map(([id, arr]) => {
      const exIndex = parseInt(id.split('-')[1], 10);
      const ex = w.exercises[exIndex];
      const items = arr.filter((x) => !x.skipped).map((d) => chipText(ex, d)).join(', ');
      return items ? `<div class="hist-ex"><b>${ex.name}:</b> ${items}</div>` : '';
    }).join('');

    const histOpen = openPanels.has(`hist-${idx}`);
    return `
      <div class="hist-card">
        <div class="hist-head ${histOpen ? 'open' : ''}" data-toggle="hist-${idx}">
          <div>
            <div class="hist-title">${fmtDate(s.date)} · ${w.title}</div>
            <div class="hist-sub">${totalSets} sets logged</div>
          </div>
          <div class="chev">▾</div>
        </div>
        <div class="hist-detail ${histOpen ? '' : 'collapsed'}" data-panel="hist-${idx}">${detail || '<div class="hist-ex">No sets logged.</div>'}</div>
      </div>`;
  }).join('') : `<p class="empty-state">No workouts logged yet. Finish a session to see it here.</p>`;

  el.innerHTML = `
    <h1>History</h1>
    <div class="hist-list">${list}</div>
    <div class="settings-row">
      <span>Sound</span>
      <button class="switch ${store.settings.sound ? 'on' : ''}" data-action="toggle-sound"></button>
    </div>
    ${sessions.length ? `
      <div class="export-box">
        <div class="export-title">Move to the iOS app</div>
        <p class="tab-sub">Copies all ${sessions.length} logged workouts. Then open the new app → Settings → Import from old web app → Paste.</p>
        <button class="btn-primary" data-action="export-copy">Copy workout data</button>
        <button class="btn-secondary" data-action="export-share">Share / save as file</button>
      </div>` : ''}
    ${sessions.length ? '<button class="btn-danger" data-action="clear-history">Clear all history</button>' : ''}
  `;
}

/* ============================================================
   EXPORT (for the native iOS app)
   ============================================================ */

function buildExport() {
  const sessions = store.history.map((s) => {
    const w = WORKOUTS[s.workoutId] || { title: s.workoutId, exercises: [] };
    const entries = Object.entries(s.entries || s.progress || {});
    const exercises = entries.map(([id, arr]) => {
      const exIndex = parseInt(id.split('-')[1], 10);
      const ex = w.exercises[exIndex] || { name: id, mode: 'weight' };
      return {
        order: exIndex,
        name: ex.name,
        mode: ex.mode,
        weightLabel: ex.weightLabel || 'kg',
        sets: arr.filter((x) => !x.skipped).map((d) => ({
          weight: d.weight ?? null,
          reps: d.reps ?? null,
          rir: d.rir != null ? Number(d.rir) : null,
          durationSec: d.durationSec ?? null,
        })),
      };
    }).filter((e) => e.sets.length).sort((a, b) => a.order - b.order);
    return { workoutId: s.workoutId, workoutTitle: w.title, date: s.date, exercises };
  });
  return JSON.stringify({ format: 'workoutapp-export', version: 1, exportedAt: new Date().toISOString(), sessions });
}

async function exportCopy() {
  const json = buildExport();
  try {
    await navigator.clipboard.writeText(json);
    showToast('Copied — paste it in the iOS app');
  } catch (e) {
    showExportFallback(json);
  }
}

async function exportShare() {
  const json = buildExport();
  const file = new File([json], `workouts-${new Date().toISOString().slice(0, 10)}.json`, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Workout export' });
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  showExportFallback(json);
}

function showExportFallback(json) {
  const box = document.createElement('textarea');
  box.className = 'export-fallback';
  box.value = json;
  box.readOnly = true;
  $('.export-box').appendChild(box);
  box.focus();
  box.select();
  showToast('Select all and copy the text');
}

/* ============================================================
   TABS / NAV
   ============================================================ */

function setTab(name) {
  activeTab = name;
  $$('.view').forEach((v) => v.classList.add('hidden'));
  $(`#view-${name}`).classList.remove('hidden');
  $$('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
  $('#tabbar').classList.toggle('hidden', name === 'session');
  if (name === 'home') renderHome();
  if (name === 'timer') renderTimerTab();
  if (name === 'history') renderHistory();
}

/* ============================================================
   EVENTS (delegated)
   ============================================================ */

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-action], [data-toggle], [data-tab]');
  if (!t) return;

  if (t.dataset.tab) {
    setTab(t.dataset.tab);
    return;
  }

  if (t.dataset.toggle) {
    const key = t.dataset.toggle;
    const panel = document.querySelector(`[data-panel="${key}"]`);
    if (panel) {
      const nowOpen = panel.classList.toggle('collapsed') === false;
      t.classList.toggle('open', nowOpen);
      if (nowOpen) openPanels.add(key);
      else openPanels.delete(key);
    }
    return;
  }

  const action = t.dataset.action;
  switch (action) {
    case 'start':
      startWorkout(t.dataset.workout);
      break;
    case 'back-home':
      if (confirm('Leave this workout? Logged sets are kept, but the session will end.')) {
        currentSession = null;
        setTab('home');
      }
      break;
    case 'finish':
      finishWorkout();
      break;
    case 'step': {
      const card = t.closest('.active-slot').closest('.ex-card');
      stepField(card, t.dataset.field, parseFloat(t.dataset.delta));
      break;
    }
    case 'rir': {
      t.parentElement.querySelectorAll('.rir-chip').forEach((c) => c.classList.remove('selected'));
      t.classList.add('selected');
      break;
    }
    case 'log':
      logSet(parseInt(t.dataset.ex, 10));
      break;
    case 'start-timer':
      startExerciseTimer(parseInt(t.dataset.ex, 10));
      break;
    case 'skip':
      skipSet(parseInt(t.dataset.ex, 10));
      break;
    case 'preset-timer':
      Timer.open(parseInt(t.dataset.sec, 10), 'Timer', null);
      break;
    case 'custom-timer': {
      const v = parseInt($('#customSec').value, 10);
      if (v > 0) Timer.open(v, 'Timer', null);
      break;
    }
    case 'timer-toggle':
      Timer.toggle();
      break;
    case 'timer-add15':
      Timer.addSeconds(15);
      break;
    case 'timer-sub15':
      Timer.addSeconds(-15);
      break;
    case 'timer-close':
      Timer.close();
      break;
    case 'toggle-sound':
      store.settings.sound = !store.settings.sound;
      saveStore();
      renderHistory();
      break;
    case 'export-copy':
      exportCopy();
      break;
    case 'export-share':
      exportShare();
      break;
    case 'clear-history':
      if (confirm('Delete all logged workout history? This cannot be undone.')) {
        store.history = [];
        saveStore();
        renderHistory();
      }
      break;
  }
});

/* ============================================================
   INIT
   ============================================================ */

function init() {
  setTab('home');

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

init();
