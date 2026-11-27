// Gear Up reminders: every 5 minutes, work out which reminders came due for each
// athlete (in her own time zone) and push them to every device that turned reminders on.
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { reminders, addD } from './plan.js';

initializeApp();
const db = getFirestore();
const fcm = getMessaging();

// A phone marked "Parent" only gets these kinds of reminders.
const PARENT_CATS = new Set(['event', 'gear', 'night']);

/* ---------- time-zone math (no extra packages) ---------- */
const fmtCache = {};
const dtf = tz => fmtCache[tz] ||= new Intl.DateTimeFormat('en-US', {
  timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', second: '2-digit' });
function parts(ms, tz) { const o = {}; for (const p of dtf(tz).formatToParts(new Date(ms))) o[p.type] = p.value; return o; }
function offsetMin(ms, tz) {
  const p = parts(ms, tz);
  return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000) / 6e4;
}
const localYmd = (ms, tz) => { const p = parts(ms, tz); return `${p.year}-${p.month}-${p.day}`; };
// Local date + minutes after local midnight -> UTC milliseconds (handles DST changes)
function zonedToUtc(ymd, minute, tz) {
  const [y, m, d] = ymd.split('-').map(Number);
  const guess = Date.UTC(y, m - 1, d, 0, minute);
  const first = guess - offsetMin(guess, tz) * 6e4;
  return guess - offsetMin(first, tz) * 6e4;
}

/* ---------- which reminders are due in (from, now] ---------- */
function dueReminders(S, from, now) {
  const tz = S.tz || 'America/Denver';
  const today = localYmd(now, tz), due = [];
  for (const d of [addD(today, -1), today, addD(today, 1)]) {
    for (const r of reminders(S, d)) {
      const at = zonedToUtc(d, r.t, tz);
      if (at <= from || at > now) continue;
      if (r.cat === 'pace' && !(r.had < r.need)) continue; // she's on pace — stay quiet
      due.push(r);
    }
  }
  return due;
}

async function send(tokenDocs, data) {
  const tokens = tokenDocs.map(t => t.data().token);
  const res = await fcm.sendEachForMulticast({
    tokens,
    data, // data-only: the service worker draws the notification
    webpush: { headers: { Urgency: 'high', TTL: '1800' } },
  });
  res.responses.forEach((r, i) => {
    const code = (r.error && r.error.code) || '';
    if (!r.success && (code.includes('registration-token-not-registered') || code.includes('invalid-registration-token'))) {
      tokenDocs[i].ref.delete().catch(() => {});
    }
  });
  return res.successCount;
}

async function runFor(doc, now) {
  const S = doc.data();
  const metaRef = doc.ref.collection('meta').doc('push');
  const meta = (await metaRef.get()).data() || {};
  const from = Math.max(meta.lastRun || now - 5 * 60e3, now - 30 * 60e3); // never replay more than 30 min
  const due = dueReminders(S, from, now);
  await metaRef.set({ lastRun: now }, { merge: true });
  if (!due.length) return 0;
  const toks = await doc.ref.collection('tokens').get();
  if (toks.empty) return 0;
  let sent = 0;
  for (const r of due) {
    const targets = toks.docs.filter(t => t.data().who !== 'parent' || PARENT_CATS.has(r.cat));
    if (targets.length) sent += await send(targets, { title: r.title, body: r.body, tag: r.tag, url: './#today' });
  }
  return sent;
}

export const sendReminders = onSchedule({ schedule: 'every 5 minutes', timeoutSeconds: 120, memory: '256MiB' }, async () => {
  const now = Date.now();
  const athletes = await db.collection('athletes').get();
  for (const doc of athletes.docs) {
    try { await runFor(doc, now); } catch (e) { console.error('athlete', doc.id, e); }
  }
});

// "Send a test" button in Setup
export const sendTest = onCall(async req => {
  const email = req.auth && req.auth.token.email && req.auth.token.email.toLowerCase();
  if (!email) throw new HttpsError('unauthenticated', 'Sign in first.');
  const snap = await db.collection('athletes').where('members', 'array-contains', email).limit(1).get();
  if (snap.empty) throw new HttpsError('permission-denied', 'No plan is shared with this account.');
  const toks = await snap.docs[0].ref.collection('tokens').get();
  if (toks.empty) return { sent: 0 };
  const sent = await send(toks.docs, { title: 'Gear Up test', body: 'Reminders are working. Grab your water bottle!', tag: 'test', url: './#today' });
  return { sent };
});
