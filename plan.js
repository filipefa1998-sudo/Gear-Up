// Gear Up — shared plan engine.
// Used by the app (public/) and copied into functions/ on deploy so push
// reminders always match what she sees on the Today screen.

export const SPORTS = {
  softball: { name: 'Softball', color: 'var(--sb)' },
  rugby:    { name: 'Rugby',    color: 'var(--rg)' },
  track:    { name: 'Track',    color: 'var(--tr)' },
  training: { name: 'Workout',  color: 'var(--cool)' },
  other:    { name: 'Other',    color: 'var(--ot)' },
  personal: { name: 'Personal', color: 'var(--pe)' },
};
// Her own life: these show on the calendar and Today with a heads-up, but never trigger water, fuel or gear prompts.
export const PERSONAL_TYPES = ['School', 'Work', 'Church', 'Appointment', 'Study', 'Hangout', 'Family', 'Birthday', 'Other'];
export const isPersonal = e => !!e && e.sport === 'personal';
export const TYPES = ['Practice', 'Game', 'Meet', 'Tournament', 'Tryout', 'Weights', 'Speed', 'Team event'];
export const COMP = ['Game', 'Meet', 'Tournament', 'Tryout'];

export const GEAR = {
  softball: ['Glove', 'Bat', 'Helmet', 'Cleats', 'Batting gloves', 'Sliding shorts', 'Uniform + belt', 'Sunglasses', 'Water jug'],
  rugby:    ['Mouthguard', 'Boots', 'Socks + shorts', 'Scrum cap', 'Tape', 'Warm layer', 'Water jug'],
  track:    ['Spikes + spike key', 'Trainers', 'Warm-ups', 'Hip number / bib', 'Safety pins', 'Recovery snack', 'Water jug'],
  training: ['Trainers', 'Water bottle', 'Towel', 'Snack for after'],
  other:    ['Shoes', 'Water jug', 'Snack'],
};

export const LIB = {
  strength: {
    name: 'Strength', short: 'Lift', color: 'var(--tr)',
    note: 'Light enough to keep perfect form on every rep. Stop 2 reps before failure. Add weight only when every set feels smooth.',
    items: [
      ['Goblet squat', '3 × 8', 'Dumbbell at chest, knees track over toes'],
      ['Dumbbell Romanian deadlift', '3 × 8', 'Hinge at the hips, flat back — hamstrings for sprinting'],
      ['Push-ups', '3 × 8–12', 'Hands on a bench if needed; body in one straight line'],
      ['Split squat', '3 × 8 each leg', 'Single-leg strength for cutting and running'],
      ['One-arm dumbbell row', '3 × 10 each', 'Shoulder health for throwing and tackling'],
      ['Glute bridge', '3 × 12', 'Squeeze at the top for 2 s'],
      ['Pallof press (band)', '2 × 10 each side', 'Anti-rotation core — bat swing and contact'],
      ['Side plank', '2 × 25 s each', 'Hips high, straight line'],
    ],
  },
  speed: {
    name: 'Speed', short: 'Speed', color: 'var(--sb)',
    note: 'Full rest between reps (60–90 s). Speed work is about quality, not getting tired — stop when reps get slower.',
    items: [
      ['Dynamic warm-up', '8 min', 'Jog, leg swings, walking lunges, high knees, butt kicks'],
      ['A-skips', '2 × 20 m', 'Tall posture, quick ground contact'],
      ['Wall drive drill', '3 × 5 each leg', 'Teaches the acceleration body angle'],
      ['10 m starts', '6 reps', 'From a 3-point or split stance — first-step power'],
      ['5-10-5 shuttle', '4 reps', 'Change of direction for rugby and fielding'],
      ['Home-to-first sprints', '4 reps', 'Softball: run through the bag'],
      ['Flying 20s', '3 reps', 'Build up 20 m, sprint 20 m — top-end speed for track'],
      ['Decel drill', '3 × 3', 'Sprint 10 m, stop in 3 steps under control'],
    ],
  },
  mobility: {
    name: 'Stretch + mobility', short: 'Stretch', color: 'var(--rg)',
    note: 'Slow breathing, no bouncing. Great on light days, after practice, or the night before a game.',
    items: [
      ["World's greatest stretch", '5 each side', 'Lunge, elbow to instep, rotate up'],
      ['Hip 90/90 switches', '8 each side', 'Hip rotation for running and swinging'],
      ['Couch stretch', '45 s each', 'Hip flexors and quads'],
      ['Hamstring floss', '10 each leg', 'Lying down, gentle — not a deep hold'],
      ['Thoracic open books', '8 each side', 'Upper-back rotation'],
      ['Band shoulder external rotation', '2 × 12', 'Throwing-arm care for softball'],
      ['Calf + Achilles stretch', '45 s each', 'Bent and straight knee — spikes are hard on calves'],
      ['Box breathing', '2 min', 'In 4, hold 4, out 4, hold 4'],
    ],
  },
};
LIB.conditioning = {
  name: 'Conditioning', short: 'Cardio', color: 'var(--ac)',
  note: 'Builds her engine for rugby and track without pounding her legs. Work hard with good form, rest as listed, and finish feeling like she could do one more round.',
  items: [
    ['Dynamic warm-up', '8 min', 'Jog, skips, leg swings, walking lunges'],
    ['Jump rope', '4 × 45 s', 'Light and quick on the balls of the feet; 30 s rest'],
    ['Shuttle runs (25 m out and back)', '6 reps', 'Walk back to the line; 45 s rest'],
    ['Tempo runs', '6 × 100 m', 'About 70% effort; walk back between reps'],
    ['Bear crawl', '3 × 15 m', 'Knees an inch off the ground, back flat'],
    ['Broad jumps', '3 × 5', 'Land soft and quiet; reset between jumps'],
    ['Plank shoulder taps', '2 × 20', 'Hips stay still'],
    ['Cool-down walk + stretch', '5 min', 'Calves, hips, hamstrings'],
  ],
};
// Weekly training plans by weekday (0 = Sunday). 'rest' = full rest day.
// Off-season: build strength, speed and fitness before the season starts.
export const OFF_WEEK = { 1: 'strength', 2: 'speed', 3: 'conditioning', 4: 'strength', 5: 'speed', 6: 'mobility', 0: 'rest' };
// In-season: games and practices carry the load, so off days stay lighter.
export const IN_WEEK = { 1: 'strength', 2: 'mobility', 3: 'speed', 4: 'mobility', 5: 'strength', 6: 'mobility', 0: 'rest' };
export const WEEK = OFF_WEEK;
export const DAY_KINDS = ['strength', 'speed', 'conditioning', 'mobility', 'rest'];
// Her week: what she saved under Train → Customize, otherwise the off-season plan.
export function weekPlan(S) {
  if (S.week) return S.week;
  const w = { ...OFF_WEEK }, r = Number(S.rest ?? 0);
  for (const k of Object.keys(w)) if (w[k] === 'rest') w[k] = 'mobility';
  w[r] = 'rest';
  return w;
}
// One date changed by hand (Train → tap a day) wins over her usual week.
export const dayPlanKind = (S, d) => (S.dayx || {})[d] || weekPlan(S)[dow(d)];
export const workoutTime = (S, d) => mins((S.dayt || {})[d] || (S.wtime || {})[dow(d)] || '16:00');

export const TPL = {
  game:  { b: 'Oatmeal with banana + eggs', l: 'Turkey sandwich, fruit, pretzels', d: 'Chicken, rice, veggies', s: 'Granola bar, orange slices, chocolate milk after' },
  train: { b: 'Greek yogurt, berries, granola', l: 'Rice bowl with chicken + beans', d: 'Pasta with meat sauce, salad', s: 'Apple + peanut butter, cheese stick' },
  rest:  { b: 'Eggs, toast, fruit', l: 'Leftovers + fruit', d: 'Fish or chicken, potatoes, veggies', s: 'Trail mix, yogurt' },
};

// Water-pace check-ins: [local minute, share of the day's goal she should be at]
export const PACE = [[660, 0.25], [840, 0.5], [1020, 0.7], [1170, 0.9]];

export const NOTIF_CATS = {
  water: 'Water reminders',
  fuel:  'Meal + snack timing',
  gear:  'Pack-the-bag checks',
  event: '30-minute heads-up',
  personal: 'Personal events — 30-minute heads-up',
  train: 'Training-day session',
  night: 'Night before a game',
  pace:  'Behind on water check-ins',
};

/* ---------- date helpers (plain Y-M-D strings, no time zones) ---------- */
export const pad = n => String(n).padStart(2, '0');
export const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
export const pd = s => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c); };
export const addD = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ymd(d); };
export const dow = s => pd(s).getDay();
export const mins = t => { const [h, m] = String(t || '0:0').split(':').map(Number); return h * 60 + (m || 0); };
export const fmt = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mm = m % 60; return ((h % 12) || 12) + ':' + pad(mm) + (h < 12 ? 'a' : 'p'); };

/* ---------- plan engine ---------- */
// Off-season (the default) hides the sample practices and games the app starts with.
export const inSeason = S => S.season === 'in';
export const evOn = (S, d) => (S.events || []).filter(e => e.date === d && !(e.sample && !inSeason(S))).sort((a, b) => mins(a.start) - mins(b.start));
// Practices, games and workouts only — personal events never change her fuel or training plan.
export const sportOn = (S, d) => evOn(S, d).filter(e => !isPersonal(e));

export const WORKOUT_TYPES = ['Weights', 'Speed'];
const isWorkout = e => e.sport === 'training' || WORKOUT_TYPES.includes(e.type);

export function dayKind(S, d) {
  const ev = sportOn(S, d);
  if (ev.some(e => COMP.includes(e.type))) return 'game';
  if (ev.some(e => !isWorkout(e))) return 'practice';
  if (ev.length) return 'workout';
  if (dayPlanKind(S, d) === 'rest') return 'rest';
  return 'off';
}

export function offWorkout(S, d) {
  if (dayKind(S, d) !== 'off') return null;
  const set = (S.dayx || {})[d];
  if (set) return LIB[set] ? set : 'mobility';
  if (dayKind(S, addD(d, 1)) === 'game') return 'mobility';
  const w = weekPlan(S)[dow(d)];
  return LIB[w] ? w : 'mobility';
}

export function goal(S, d) {
  const act = sportOn(S, d).reduce((a, e) => a + Number(e.dur || 0), 0);
  return Number(S.water || 80) + Math.round(act / 30) * 8;
}

const sportName = s => (SPORTS[s] || SPORTS.other).name;
const gearFor = s => GEAR[s] || GEAR.other;

// Fuel Shop rules (work backward from each start time)
const PRE = { rugby: 'chicken and rice with fruit', softball: 'a turkey wrap with fruit and crackers', track: 'a familiar meal that sits well', other: 'a carb-rich meal with some protein' };
const DURING = {
  rugby: 'Water at breaks; quick carbs + sports drink if it’s long, hot or back-to-back',
  softball: 'Drink at inning changes; easy carbs in the bag',
  track: 'Plan around each warmup; banana, applesauce or pretzels for later events',
  training: 'Water', other: 'Water at breaks',
};
const AFTER = {
  rugby: 'beef-and-rice bowl, chicken burrito or turkey pasta',
  softball: 'turkey sandwich + fruit on the ride home, or quesadillas if dinner is ready',
  track: 'yogurt-and-banana smoothie, turkey pasta or a chicken-and-rice bowl',
  training: 'dinner with carbs + protein — rice bowl, burrito or pasta with meat sauce',
  other: 'turkey sandwich, yogurt + cereal, or chocolate milk',
};
export function breakFood(gap) {
  if (gap < 45) return ['Quick turnaround', 'Water + a small easy carb: applesauce, pretzels or banana.'];
  if (gap < 90) return ['Snack break', 'Bigger carb snack + a little protein: half turkey sandwich with fruit, or bagel + yogurt.'];
  if (gap < 180) return ['Light-meal break', 'Light meal: turkey wrap, chicken and rice, or pasta with lean meat.'];
  return ['Meal break', 'Normal meal + fluids.'];
}

// Every item on the day's board. Items with `push` also become notifications.
export function plan(S, d) {
  const out = [], ev = sportOn(S, d), pv = evOn(S, d).filter(isPersonal), k = dayKind(S, d);
  const tmr = sportOn(S, addD(d, 1)), tk = dayKind(S, addD(d, 1));
  const P = (t, o) => out.push({ t: Math.max(300, t), ...o });
  const first = ev.length ? mins(ev[0].start) : 900;
  const meal = (S.meals || {})[dow(d)] || {};

  P(Math.min(420, first - 180), { ic: 'water', cat: 'water', key: 'wake', title: 'Wake-up water', sub: '8–16 oz before breakfast',
    push: 'Start the day with 8–16 oz of water.' });
  if (ev.length && first < 480) P(first - 50, { ic: 'fuel', cat: 'fuel', key: 'early', title: 'Early session: small bite',
    sub: 'Toast or a banana if that’s all she can eat — full breakfast after (overnight oats + eggs)',
    push: 'Early session — grab toast or a banana now. Full breakfast after.' });
  else if (k === 'game' && first >= 840) P(450, { ic: 'fuel', cat: 'fuel', key: 'bfast', title: 'Game-day breakfast',
    sub: 'Start fueling at breakfast: ' + (meal.b || 'oatmeal, banana and eggs'), push: 'Game day starts at breakfast — eat a real one: carbs + protein.' });

  let prevEnd = null;
  ev.forEach((e, i) => {
    const s = mins(e.start), en = s + Number(e.dur || 60), sport = e.sport || 'other', wk = isWorkout(e);
    const where = e.loc ? ' · ' + e.loc : '';
    const gap = prevEnd == null ? null : s - prevEnd, tight = gap != null && gap < 180;
    const ok = t => prevEnd == null || t >= prevEnd + 10;
    if (tight) {
      const [lab, food] = breakFood(gap);
      P(prevEnd + 5, { ic: 'fuel', cat: 'fuel', key: 'bt' + e.id, title: 'Between sessions · ' + lab, sub: gap + ' min until ' + e.title + '. ' + food,
        push: `${gap} min until ${e.title}. ${food}` });
    }
    if (!wk) {
      if (!tight && s >= 480 && s < 720) P(Math.max(330, s - 165), { ic: 'fuel', cat: 'fuel', key: 'm3' + e.id, title: 'Breakfast (2½–3 hrs out)',
        sub: 'Familiar and carb-rich: oatmeal, banana and eggs or yogurt. Smaller is fine — bring applesauce for closer to warmups',
        push: `${e.title} at ${fmt(s)}. Breakfast now: oatmeal, banana and eggs or yogurt.` });
      else if (!tight && s >= 720 && ok(s - 210)) P(s - 210, { ic: 'fuel', cat: 'fuel', key: 'm3' + e.id, title: 'Main meal (3–4 hrs out)',
        sub: 'Carb-rich, moderate protein, easy on grease — try ' + (PRE[sport] || PRE.other),
        push: `${e.title} at ${fmt(s)}. Main meal now: carbs + some protein, like ${PRE[sport] || PRE.other}.` });
      if (ok(s - 120)) P(s - 120, { ic: 'water', cat: 'water', key: 'w2' + e.id, title: 'Drink 16 oz', sub: '2 hrs before ' + e.title,
        push: `2 hours to ${e.title}. Drink 16 oz of water now.` });
      if (!tight && s >= 480 && ok(s - 90)) P(s - 90, { ic: 'fuel', cat: 'fuel', key: 'sn' + e.id, title: 'Carb top-up',
        sub: 'If lunch was early or it’ll be hard: bagel with jam, banana, or pretzels + applesauce',
        push: 'Carb top-up time if lunch was early: bagel with jam, banana, or pretzels + applesauce.' });
    } else if (e.type === 'Speed') {
      if (!tight && ok(s - 45)) P(s - 45, { ic: 'fuel', cat: 'fuel', key: 'sn' + e.id, title: 'Light bite if hungry',
        sub: 'Applesauce or toast with jam — keep it small before sprints', push: 'Speed work soon. Hungry? Applesauce or toast with jam — keep it small.' });
    } else if (!tight && ok(s - 90)) P(s - 90, { ic: 'fuel', cat: 'fuel', key: 'sn' + e.id, title: 'Pre-lift snack',
      sub: 'If lunch was a few hours ago: yogurt + cereal or a turkey sandwich', push: 'Lifting soon. If lunch was a while ago: yogurt + cereal or a turkey sandwich.' });
    const prevE = ev[i - 1];
    if (ok(s - 75) && !(tight && prevE && prevE.sport === e.sport)) P(s - 75, { ic: 'gear', cat: 'gear', key: 'g' + e.id, title: 'Pack the bag', sub: gearFor(sport).slice(0, 4).join(' · ') + '…', ev: e.id,
      push: `Pack for ${sportName(sport)}: ${gearFor(sport).join(', ')}.` });
    if (!(tight && gap < 45)) P(s - 30, { ic: 'ev', cat: 'event', key: 'h' + e.id, title: 'Heads-up', sub: e.title + ' in 30 minutes' + where,
      push: `${e.title} in 30 minutes${where}.` });
    P(s - 15, { ic: 'water', cat: 'water', key: 'w0' + e.id, title: 'Drink 8 oz', sub: 'Then sip at every break',
      push: 'Drink 8 oz now, then sip at every break.' });
    P(s, { ic: 'ev', sport, id: e.id, key: 'e' + e.id, title: e.title, sub: `${e.type} · ${fmt(s)}–${fmt(en)}${where}`, note: 'During: ' + (DURING[sport] || DURING.other), event: true });
    const next = ev[i + 1], nextGap = next ? mins(next.start) - en : null;
    P(en + 10, { ic: 'water', cat: 'water', key: 'wa' + e.id, title: 'Rehydrate 16–24 oz', sub: 'Water; sports drink if it ran long or hot',
      push: 'Nice work. Rehydrate now: 16–24 oz.' });
    if (!(next && nextGap < 180)) P(en + 30, { ic: 'fuel', cat: 'fuel', key: 'r' + e.id, title: 'Recovery: carbs + protein + fluids',
      sub: 'Within 30–60 min: ' + (AFTER[sport] || AFTER.other) + '. Packed snack if dinner is late.',
      push: `Recovery window: carbs + protein + fluids — ${AFTER[sport] || AFTER.other}.` });
    if (e.type === 'Practice' && !wk && !(next && nextGap < 120)) P(en + 60, { ic: 'train', cat: 'train', key: 'cd' + e.id, title: 'Cool-down stretch', sub: '10 min from the stretch list',
      push: '10-minute cool-down stretch — hips, hamstrings, calves.' });
    prevEnd = en;
  });

  pv.forEach(e => {
    const s = mins(e.start), en = s + Number(e.dur || 60), where = e.loc ? ' · ' + e.loc : '';
    P(s - 30, { ic: 'ev', cat: 'personal', key: 'h' + e.id, title: 'Heads-up', sub: e.title + ' in 30 minutes' + where,
      push: `${e.title} in 30 minutes${where}.` });
    P(s, { ic: 'ev', sport: 'personal', id: e.id, key: 'e' + e.id, title: e.title, sub: `${e.type} · ${fmt(s)}–${fmt(en)}${where}`,
      note: e.notes || '', event: true });
  });

  const w = offWorkout(S, d);
  if (w) P(workoutTime(S, d), { ic: 'train', cat: 'train', key: 'wo', kind: w, title: LIB[w].name + ' session',
    sub: (tk === 'game' ? 'Light day — game tomorrow. ' : '') + LIB[w].items.length + ' moves · see Train',
    push: (tk === 'game' ? 'Light day before the game: ' : 'Training day: ') + LIB[w].name.toLowerCase() + ' session. Open Train for the list.' });
  if (k === 'rest') P(workoutTime(S, d), { ic: 'sleep', key: 'rest', title: 'Rest day', sub: 'Regular meals and fluids — rest days still need real food' });
  const last = ev[ev.length - 1], lastEnd = last ? mins(last.start) + Number(last.dur || 60) : 0;
  const rec = last && out.find(o => o.key === 'r' + last.id);
  if (tk === 'game' && rec && lastEnd >= 1020) Object.assign(rec, { title: 'Recovery dinner — game tomorrow',
    sub: 'Carbs + protein + produce: pasta with meat sauce, chicken and rice, or a burrito bowl', push: 'Game tomorrow — recovery dinner tonight: a big carb, protein and veggies.' });
  else if (tk === 'game') P(1080, { ic: 'fuel', cat: 'fuel', key: 'pgd', title: 'Pre-game dinner', sub: 'Familiar meal: big carb, protein, produce — spaghetti with meat sauce, or chicken and rice',
    push: 'Game tomorrow — dinner tonight: a familiar meal with a big carb, protein and veggies.' });
  if (tmr.length) {
    const big = tmr.length > 1 || tmr.some(e => e.type === 'Tournament' || e.type === 'Meet');
    const what = big ? 'Easy carb, a real meal, a recovery backup and refill water' : 'One pre-training option + water';
    P(1260, { ic: 'gear', cat: 'night', key: 'night', title: 'Pack tonight', sub: what + (tk === 'game' ? ' · game tomorrow — lights out early' : ''),
      push: `Pack tonight for tomorrow: ${what.toLowerCase()}.` + (tk === 'game' ? ' Game day — get to bed early.' : '') });
  }
  return out.sort((a, b) => a.t - b.t);
}

export const notifOn = (S, cat) => !!cat && (S.notif || {})[cat] !== false;

// Reminders that should go out for a day: [{t, key, title, body, tag}]
export function reminders(S, d) {
  const name = S.name ? S.name.split(' ')[0] : '';
  const list = plan(S, d)
    .filter(o => o.push && notifOn(S, o.cat) && !((S.done || {})[d] || {})[o.key])
    .map(o => ({ t: o.t, key: o.key, cat: o.cat, title: o.title, body: o.push, tag: d + ':' + o.key }));
  if (notifOn(S, 'pace')) {
    const g = goal(S, d), had = Number((S.drank || {})[d] || 0);
    const busy = evOn(S, d).map(e => [mins(e.start) - 130, mins(e.start) + Number(e.dur || 60) + 30]);
    for (const [t, share] of PACE) {
      if (busy.some(([a, b]) => t >= a && t <= b)) continue; // event-day water reminders already cover this stretch
      const need = Math.round(g * share);
      list.push({ t, key: 'pace' + t, cat: 'pace', title: 'Water check', tag: d + ':pace' + t, need,
        body: `${name ? name + ', you' : 'You'}'re at ${had} of ${g} oz. Aim for ${need} by now — grab your bottle.`, had });
    }
  }
  return list.sort((a, b) => a.t - b.t);
}
