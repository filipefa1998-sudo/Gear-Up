// Gear Up — shared plan engine.
// Used by the app (public/) and copied into functions/ on deploy so push
// reminders always match what she sees on the Today screen.

export const SPORTS = {
  softball: { name: 'Softball', color: 'var(--sb)' },
  rugby:    { name: 'Rugby',    color: 'var(--rg)' },
  track:    { name: 'Track',    color: 'var(--tr)' },
  other:    { name: 'Other',    color: 'var(--ot)' },
};
export const TYPES = ['Practice', 'Game', 'Meet', 'Tournament', 'Tryout', 'Team event'];
export const COMP = ['Game', 'Meet', 'Tournament', 'Tryout'];

export const GEAR = {
  softball: ['Glove', 'Bat', 'Helmet', 'Cleats', 'Batting gloves', 'Sliding shorts', 'Uniform + belt', 'Sunglasses', 'Water jug'],
  rugby:    ['Mouthguard', 'Boots', 'Socks + shorts', 'Scrum cap', 'Tape', 'Warm layer', 'Water jug'],
  track:    ['Spikes + spike key', 'Trainers', 'Warm-ups', 'Hip number / bib', 'Safety pins', 'Recovery snack', 'Water jug'],
  other:    ['Shoes', 'Water jug', 'Snack'],
};

export const LIB = {
  strength: {
    name: 'Strength', color: 'var(--tr)',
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
    name: 'Speed', color: 'var(--sb)',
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
    name: 'Stretch + mobility', color: 'var(--rg)',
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
// Off-day rotation by weekday (0 = Sunday)
export const WEEK = { 1: 'strength', 2: 'speed', 3: 'mobility', 4: 'strength', 5: 'speed', 6: 'mobility', 0: 'mobility' };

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
export const evOn = (S, d) => (S.events || []).filter(e => e.date === d).sort((a, b) => mins(a.start) - mins(b.start));

export function dayKind(S, d) {
  const ev = evOn(S, d);
  if (ev.some(e => COMP.includes(e.type))) return 'game';
  if (ev.length) return 'practice';
  if (dow(d) === Number(S.rest ?? 0)) return 'rest';
  return 'off';
}

export function offWorkout(S, d) {
  if (dayKind(S, d) !== 'off') return null;
  if (dayKind(S, addD(d, 1)) === 'game') return 'mobility';
  return WEEK[dow(d)];
}

export function goal(S, d) {
  const act = evOn(S, d).reduce((a, e) => a + Number(e.dur || 0), 0);
  return Number(S.water || 80) + Math.round(act / 30) * 8;
}

const sportName = s => (SPORTS[s] || SPORTS.other).name;
const gearFor = s => GEAR[s] || GEAR.other;

// Every item on the day's board. Items with `push` also become notifications.
export function plan(S, d) {
  const out = [], ev = evOn(S, d), k = dayKind(S, d), tomorrow = dayKind(S, addD(d, 1));
  const P = (t, o) => out.push({ t: Math.max(300, t), ...o });
  const first = ev.length ? mins(ev[0].start) : 900;

  P(Math.min(420, first - 200), { ic: 'water', cat: 'water', key: 'wake', title: 'Wake-up water', sub: '8–16 oz before breakfast',
    push: 'Start the day with 8–16 oz of water.' });
  if (k === 'game' && first >= 720) P(450, { ic: 'fuel', cat: 'fuel', key: 'bfast', title: 'Game-day breakfast',
    sub: 'Carbs + protein: ' + ((S.meals || {})[dow(d)]?.b || TPL.game.b), push: 'Game day — eat a real breakfast: carbs + protein.' });

  for (const e of ev) {
    const s = mins(e.start), en = s + Number(e.dur || 60), sport = e.sport || 'other';
    const where = e.loc ? ' · ' + e.loc : '';
    P(s - 180, { ic: 'fuel', cat: 'fuel', key: 'm3' + e.id, title: 'Pre-event meal', sub: 'Full meal 3 hrs out — carbs, lean protein, easy on grease',
      push: `${e.title} at ${fmt(s)}. Time for a full meal: carbs + lean protein.` });
    P(s - 120, { ic: 'water', cat: 'water', key: 'w2' + e.id, title: 'Drink 16 oz', sub: '2 hrs before ' + e.title,
      push: `2 hours to ${e.title}. Drink 16 oz of water now.` });
    P(s - 75, { ic: 'gear', cat: 'gear', key: 'g' + e.id, title: 'Pack the bag', sub: gearFor(sport).slice(0, 4).join(' · ') + '…', ev: e.id,
      push: `Pack for ${sportName(sport)}: ${gearFor(sport).join(', ')}.` });
    P(s - 60, { ic: 'fuel', cat: 'fuel', key: 'sn' + e.id, title: 'Top-off snack', sub: 'Fruit, pretzels or a granola bar',
      push: 'Grab a light snack: banana, pretzels or a granola bar.' });
    P(s - 30, { ic: 'ev', cat: 'event', key: 'h' + e.id, title: 'Heads-up', sub: e.title + ' in 30 minutes' + where, quiet: true,
      push: `${e.title} in 30 minutes${where}.` });
    P(s - 15, { ic: 'water', cat: 'water', key: 'w0' + e.id, title: 'Drink 8 oz', sub: 'Then sips during: 4–8 oz every 15–20 min',
      push: 'Drink 8 oz now, then sip every 15–20 minutes while you play.' });
    P(s, { ic: 'ev', sport, key: 'e' + e.id, title: e.title, sub: `${e.type} · ${fmt(s)}–${fmt(en)}${where}`, event: true });
    P(en + 15, { ic: 'water', cat: 'water', key: 'wa' + e.id, title: 'Rehydrate 16–24 oz', sub: 'Water; sports drink if it ran long or hot',
      push: 'Nice work. Rehydrate now: 16–24 oz.' });
    P(en + 30, { ic: 'fuel', cat: 'fuel', key: 'r' + e.id, title: 'Recovery fuel', sub: 'Protein + carbs within an hour: chocolate milk, turkey wrap',
      push: 'Recovery fuel: protein + carbs within the hour (chocolate milk works).' });
    if (e.type === 'Practice') P(en + 60, { ic: 'train', cat: 'train', key: 'cd' + e.id, title: 'Cool-down stretch', sub: '10 min from the stretch list',
      push: '10-minute cool-down stretch — hips, hamstrings, calves.' });
  }

  const w = offWorkout(S, d);
  if (w) P(960, { ic: 'train', cat: 'train', key: 'wo', kind: w, title: LIB[w].name + ' session',
    sub: (tomorrow === 'game' ? 'Light day — game tomorrow. ' : '') + LIB[w].items.length + ' moves · see Train',
    push: (tomorrow === 'game' ? 'Light day before the game: ' : 'Training day: ') + LIB[w].name.toLowerCase() + ' session. Open Train for the list.' });
  if (k === 'rest') P(960, { ic: 'sleep', key: 'rest', title: 'Rest day', sub: 'Walk, stretch lightly, recharge' });
  if (tomorrow === 'game') P(1290, { ic: 'sleep', cat: 'night', key: 'night', title: 'Early lights-out', sub: 'Game tomorrow — lay out uniform and gear tonight',
    push: 'Game tomorrow. Lay out your uniform and gear, and get to bed early.' });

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
