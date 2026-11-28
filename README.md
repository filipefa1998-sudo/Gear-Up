# Gear Up

Her softball, rugby and track schedule, with water, fuel, gear and training reminders pushed to her phone.

- **Firebase Hosting** serves the app at `https://YOUR-PROJECT-ID.web.app`.
- **Firestore** keeps her plan in sync between her phone and yours (Google sign-in).
- **A Cloud Function** checks every 5 minutes and sends any reminders that are due.
- **GitHub** holds the code and can auto-deploy app changes when you push.

```
gear-up/
├─ public/                     ← the app (what people open)
│  ├─ index.html               app screens
│  ├─ plan.js                  reminder + training engine (edit times/wording here)
│  ├─ fuel.js                  Fuel Shop content: timing rules, sport guide, Week 1 plan, recipes, shopping list
│  ├─ firebase-config.js       ← PASTE YOUR KEYS HERE
│  ├─ firebase-messaging-sw.js push + offline worker
│  ├─ manifest.webmanifest     home-screen install info
│  └─ icon-*.png, apple-touch-icon.png, favicon*, badge-72.png   app icons (kept flat — no subfolder)
├─ functions/                  ← the reminder sender
│  ├─ index.js
│  ├─ plan.js                  copied from public/ automatically on deploy
│  └─ package.json
├─ firebase.json  .firebaserc  firestore.rules  firestore.indexes.json
└─ .gitignore
```

---

## Step 1 — Create the Firebase project (about 15 minutes)

1. https://console.firebase.google.com → **Add project** → name it `gear-up` (Firebase may add a suffix — note the final **project ID**).
2. **Upgrade to Blaze** (gear menu → Usage and billing). Scheduled functions require it. A family-sized app should stay inside the free allowances. Set a $1 budget alert anyway.
3. **Build → Authentication → Get started → Sign-in method → Google → Enable → Save.**
4. **Build → Firestore Database → Create database** → *Start in production mode* → location `us-central1` (or nearest).
5. **Project settings → General → Your apps → `</>` (Web)** → nickname `Gear Up` → Register. Copy the values from `firebaseConfig` into `public/firebase-config.js`.
   - Set `authDomain` to **`YOUR-PROJECT-ID.web.app`** (not `firebaseapp.com`). That keeps Google sign-in working inside the iPhone home-screen app.
6. **Project settings → Cloud Messaging → Web configuration → Web Push certificates → Generate key pair.** Paste the key into `GAMEPLAN_VAPID` in the same file.
7. Open `.firebaserc` and replace `PASTE_PROJECT_ID` with your project ID.

> The keys in `firebase-config.js` are safe to commit to GitHub. Firebase web keys aren't secrets; sign-in and `firestore.rules` protect her data.

## Step 2 — Put it on GitHub

**GitHub Pages (no command line):** in your repo → **Add file → Upload files** → drag in **everything inside `public/`** (it's all flat — no folders). Commit. Settings → Pages → Deploy from branch `main` / root.
Then in Firebase → **Authentication → Settings → Authorized domains → Add domain** → `YOUR-USERNAME.github.io`.
Keep the full `gear-up` folder on your computer for `firebase deploy` (the reminder function and database rules).

**Option B, terminal:**
```bash
cd gear-up
git init
git add .
git commit -m "Gear Up v1"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/gear-up.git
git push -u origin main
```

## Step 3 — First deploy (from your computer)

```bash
npm install -g firebase-tools
firebase login
cd gear-up
npm install --prefix functions
firebase deploy
```
The first deploy may ask to turn on Cloud Functions, Cloud Build, Artifact Registry and Cloud Scheduler. Say **yes**. If it stops after enabling them, run `firebase deploy` again.

When it finishes you'll see **Hosting URL: https://YOUR-PROJECT-ID.web.app**. That's the app.

## Step 4 — Auto-deploy from GitHub (optional)

```bash
cd gear-up
firebase init hosting:github
```
Answer: your repo `YOUR-USERNAME/gear-up` → build script **No** → deploy on merge to `main` **Yes** → branch `main`.
It adds the GitHub secret and workflow files for you. Commit and push the new `.github/` folder. From then on, any app change pushed to `main` goes live automatically.
Changes to `functions/` or `firestore.rules` still need `firebase deploy --only functions,firestore` from your computer.

## Step 5 — Set up the phones

**Your phone first**
1. Open the Hosting URL → **Sign in with Google** → **Start her Gear Up**.
2. **Setup → Athlete:** her name, water goal, rest day. **Setup → Family:** add her Google email and mom's. Everyone listed sees the same calendar, workouts, meal plan, Fuel Shop, shopping list and check-ins, live.
3. **Setup → Remove sample events**, then add her real practices (**Repeat weekly** for regular ones).
4. Turn on reminders → choose **Parent — every reminder** (same alerts she gets) or **Parent — events, gear, night-before** (lighter).

**Her iPhone** (iOS 16.4+)
1. Open the link in **Safari** → **Share** → **Add to Home Screen** → **Add**.
2. Open **Gear Up from the home-screen icon**. Push only works from the icon, not a Safari tab.
3. Sign in with her Google account → **Turn on reminders** → **Allow** → leave it on **Her — every reminder**.
4. **Setup → Send a test.** A notification should arrive within a few seconds.

**Android:** open the link in Chrome → ⋮ → **Install app** → open it → sign in → **Turn on reminders**.

---

## Fuel tab (Fuel Shop)

| Section | What it does | Shared? |
|---|---|---|
| Today | Her fuel + water timeline worked back from each start time, the **break planner** (slide to the minutes before the next warmup), fuel-by-sport guide, and the timing rules | ✓ |
| Meal plan | Breakfast, lunch, what to pack, family dinner for each weekday. **Load Week 1 plan** fills her multisport week | ✓ |
| Fuel Shop | Pantry/fridge/cooler stock by job (meals, before, during, recovery, hydration). Star = her pick, box = in the house | ✓ |
| Shopping | Week 1 list for three plus anything you add. Whoever's at the store checks it off | ✓ |
| Recipes | All Week 1 dinners, breakfasts and packables | — |
| Check-ins | Her 3-tap post-session check-ins (energy, stomach, what she ate) and the parent watch list | ✓ |

Workouts: **Train → Schedule a lift or speed day** (or pick *Workout* when adding an event) puts weights and speed sessions on the shared calendar. Double-session days automatically get a between-sessions fuel reminder sized to the gap.

## What sends when

| Reminder | When |
|---|---|
| Wake-up water | 7:00 am (earlier on early-event days) |
| Game-day breakfast | 7:30 am on game days that start after 2 pm |
| Morning-event breakfast | 2½–3 hrs before a start before noon |
| Main meal | 3½ hrs before an afternoon/evening start |
| Drink 16 oz | 2 hrs before |
| Pack the bag (that sport's gear) | 75 min before |
| Carb top-up | 90 min before (pre-lift snack for weights, light bite before speed) |
| Between sessions | Right after the first session when the next starts within 3 hrs — sized to the break |
| Heads-up | 30 min before |
| Drink 8 oz | 15 min before |
| Rehydrate 16–24 oz | 10 min after |
| Recovery (carbs + protein + fluids) | 30 min after the last session |
| Pre-game dinner | 6 pm the night before a game |
| Cool-down stretch | 1 hr after a practice |
| Training session | 4:00 pm on days with no event |
| Pack tonight | 9 pm before any session day (bigger list for doubles/tournaments) |
| Water check (only if she's behind) | 11 am, 2 pm, 5 pm, 7:30 pm |

Anything she checks off before its time won't send. Each kind can be turned off under **Setup → Which reminders**.

## Making changes

| Change | Edit | Deploy |
|---|---|---|
| Colors, layout, wording on screens | `public/index.html` | push to GitHub (or `firebase deploy --only hosting`) |
| Reminder times/text, workouts, gear lists | `public/plan.js` |
| Fuel Shop content, Week 1 plan, recipes, shopping list | `public/fuel.js` | push to GitHub | `firebase deploy` (updates app **and** reminders) |
| Reminder sender | `functions/index.js` | `firebase deploy --only functions` |
| Who can read data | `firestore.rules` | `firebase deploy --only firestore` |

Logs: `firebase functions:log`

## Troubleshooting

- **No test notification on iPhone:** she must open the home-screen icon, not Safari. Check Settings → Notifications → Gear Up → Allow, and that a Focus mode isn't hiding it.
- **"No plan is shared with this account":** add that email in Setup → Family from a phone that's already signed in, then reload.
- **Sign-in loops on iPhone:** `authDomain` in `firebase-config.js` must be `YOUR-PROJECT-ID.web.app`.
- **Old version showing after an update:** close the app fully and reopen. It checks for the newest files each launch.
