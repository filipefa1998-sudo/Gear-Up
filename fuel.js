// Gear Up — Fuel Shop content (app only; the reminder timing lives in plan.js)
// Built from the family's Fuel Shop plan: work backward from each start time,
// use familiar foods, and pack for the break she actually has.

export const SOURCES = 'Work-backward timing inspired by Kelsey Poulter (Next Level Athletes) with guidance from Amy Goodson RD, Jill Castle RDN, Nancy Clark RD, USOPC dietitians and pediatric sports-medicine teams. Fuel Shop uses its own food-based portions, not gram formulas.';

// Timing windows before / during / after a session
export const WINDOWS = [
  ['Day before', 'Regular meals and fluids. Dinner: a familiar meal with a big carb, protein and produce — spaghetti with meat sauce and fruit, or chicken and rice with vegetables.'],
  ['3–4 hrs before', 'Main meal: carb-rich with moderate protein, lighter on grease if heavy food bothers her. Chicken-and-rice bowl, turkey sandwich with fruit and crackers, or a bean-and-rice bowl.'],
  ['1–2 hrs before', 'Carb top-up if useful: banana, toast with jam, a bagel, or pretzels and applesauce. A long gap since lunch or a hard session can justify a bigger snack.'],
  ['Under 1 hr', 'Only if hungry or earlier food was light: something small and familiar — applesauce, a few crackers, part of a banana. Water handy.'],
  ['During', 'Water at breaks. Easy carbs for sustained hard play or repeated games. 90 minutes of waiting around is different from 90 minutes of running.'],
  ['After', 'Carbs + protein + fluids. After hard play, start recovery within about 30–60 minutes — sooner if another session is coming. Eat the next meal if it’s ready, or a packed snack to bridge the gap.'],
];

// Tournament / double-session rule — pick by the break she actually has
export const BREAKS = [
  [0, 45, 'Quick turnaround', 'Water and a small easy carb: applesauce, pretzels or banana.'],
  [45, 90, 'Snack break', 'A bigger carb snack, plus a little protein if it sits well: half turkey sandwich with fruit, or a bagel and yogurt.'],
  [90, 180, 'Light-meal break', 'A light meal: turkey wrap, chicken and rice, or pasta with lean meat. Go smaller as the break gets shorter.'],
  [180, 9999, 'Meal break', 'A normal meal and fluids. The next session can have its own small top-up if needed.'],
];
export const breakFor = m => BREAKS.find(b => m >= b[0] && m < b[1]) || BREAKS[3];

// How she fuels each kind of session
export const SPORT_GUIDE = [
  { k: 'rugby', name: 'Rugby match or hard practice',
    before: 'Substantial carb-rich meal 3–4 hrs out, like chicken and rice with fruit. Bagel with jam or banana and pretzels if the gap is long.',
    during: 'Water at breaks. For long hard play, heat or repeated matches: quick carbs and a sports drink with carbs and sodium.',
    after: 'Beef-and-rice bowl, chicken burrito or turkey pasta with water. Recovery snack if dinner is late.' },
  { k: 'softball', name: 'Softball game or tournament',
    before: 'Breakfast and lunch set by the start time. Before an afternoon game, a turkey wrap with fruit and crackers works as the pregame meal.',
    during: 'Easy carbs for short gaps, a cooler meal for long breaks. Inning changes and dugout time = drink reminders.',
    after: 'Turkey sandwich and fruit on the ride home, or chicken quesadillas and fruit if dinner is ready.' },
  { k: 'track', name: 'Track meet — sprints, jumps, throws',
    before: 'A familiar meal before the meet. Pack banana, applesauce or pretzels for later events or delays.',
    during: 'Plan around each warmup — one short race can sit inside a very long meet. Pack lunch if she’ll be there through a mealtime.',
    after: 'Carb + protein snack or meal, especially if practice or lifting comes later.' },
  { k: 'track', name: 'Track — longer or harder running',
    before: 'A regular pre-run meal when there’s time. If school lunch was early, pack an easy carb.',
    during: 'Water. For a long hard session or several events, easy carbs at the breaks.',
    after: 'Turkey pasta, chicken-and-rice bowl, or a yogurt-and-banana smoothie if dinner is later.' },
  { k: 'training', name: 'Weight training',
    before: 'If she ate recently, that meal is her fuel. If lunch was hours ago: yogurt and cereal or a turkey sandwich.',
    during: 'Water. If another session follows, eat between them by the time available.',
    after: 'Carbs and protein at dinner — a rice bowl, burrito or pasta with meat sauce covers it.' },
  { k: 'training', name: 'Speed training',
    before: 'Short sprint session and hungry? Something light — applesauce or toast with jam.',
    during: 'Water usually covers a short session on its own.',
    after: 'Next regular meal. Pack a bridge snack if it’ll be a while.' },
];

// Stock the Fuel Shop — pantry shelf, fridge drawer, cooler
export const STOCK = [
  { id: 'meals', name: 'Everyday meals', when: 'Breakfast, lunch, dinner and rest days. Build meals around a carb, protein, produce and some fat.',
    items: ['Rice', 'Oats', 'Potatoes', 'Pasta', 'Tortillas', 'Eggs', 'Chicken', 'Beans', 'Fruit', 'Vegetables', 'Olive oil'] },
  { id: 'before', name: 'Before play', when: 'A lighter carb snack when the main meal was hours ago or she needs a little more before warmups.',
    items: ['Bagels', 'Bread', 'Jam', 'Cereal', 'Bananas', 'Pretzels', 'Crackers', 'Applesauce'] },
  { id: 'during', name: 'During play', when: 'Sustained hard play, long sessions, repeated games — at breaks she can actually use.',
    items: ['Applesauce pouches', 'Banana bites', 'Pretzels (snack bags)', 'Fruit chews', 'Sports drink'] },
  { id: 'recovery', name: 'Recovery', when: 'After a demanding session: carbs + protein + fluids. A snack when the next meal is delayed.',
    items: ['Turkey sandwich fixings', 'Greek yogurt', 'Chocolate milk', 'Fortified soy milk', 'Rice-bowl leftovers'] },
  { id: 'hydration', name: 'Hydration', when: 'Drink through the day and at breaks. Water covers most routine sessions; sports drink for long or very sweaty ones.',
    items: ['Refillable water bottle', 'Backup water', 'Ice packs + cooler'] },
];

// Week 1 — her version (Mon=1 … Sun=0). b breakfast · l lunch · s what she packs · d family dinner
export const WEEK1 = {
  1: { tag: 'Speed + weights', b: 'Banana overnight oats', l: 'Turkey wrap, apple and crackers', s: 'Before: banana and pretzels if lunch was early. After: yogurt and cereal if dinner is delayed.', d: 'Lemon chicken, rice and broccoli — set aside an extra chicken-and-rice bowl' },
  2: { tag: 'Rugby practice', b: 'Egg-and-potato tacos with an orange', l: 'Leftover chicken and rice', s: 'Before: bagel with jam. Water + applesauce pouch for a long, hard practice. Turkey wrap too if lunch was light and practice starts late.', d: 'Beef-and-black-bean taco bowls with rice, peppers and salsa' },
  3: { tag: 'Softball practice', b: 'Yogurt, berries and oats', l: 'Leftover beef taco bowl', s: 'Before: applesauce and pretzels if hungry. After: fruit and yogurt if dinner is a while away.', d: 'Salmon, roasted potatoes and green beans' },
  4: { tag: 'Track + weights', b: 'Banana overnight oats', l: 'Turkey wrap, fruit and crackers', s: 'Before track: banana or toast with jam. Quick transition: applesauce and pretzels. Longer break: turkey sandwich and fruit.', d: 'Turkey marinara pasta with spinach — save a pregame portion' },
  5: { tag: 'Evening rugby match', b: 'Eggs, toast and fruit', l: 'Turkey wrap with an orange', s: '3–4 p.m.: turkey pasta and fruit. Near warmup: bagel or applesauce if wanted. Match bag: water, easy carbs, recovery sandwich if dinner is late.', d: 'Chicken quesadillas and fruit, ready to reheat' },
  6: { tag: 'Tournament or meet', b: 'Oatmeal, banana and eggs', l: 'Packed cooler lunch — turkey wrap or chicken-and-rice bowl', s: 'Quick break: applesauce, banana or pretzels. Lunch break: the cooler meal. After the last event: yogurt and cereal or a turkey sandwich.', d: 'Chicken-and-black-bean burritos' },
  0: { tag: 'Rest / lighter day', b: 'Egg-and-potato tacos with fruit', l: 'Leftover burrito or burrito bowl', s: 'Regular meals and fluids. Yogurt and berries or toast with sunflower butter if hungry.', d: 'Sheet-pan chicken, potatoes, carrots and broccoli' },
};

export const RECIPES = [
  { g: 'Dinners', n: 'Lemon chicken, rice and broccoli', y: '5–6 servings',
    i: '2 lb boneless chicken · 2 cups dry rice · 1 lb broccoli · 1 lemon · 2 tbsp olive oil · garlic powder, salt, pepper',
    s: ['Cook the rice according to the package.', 'Cut chicken into pieces; toss with oil, lemon juice and seasonings. Roast at 425°F until 165°F inside. Add broccoli for about the last 15 minutes (or roast separately if crowded).', 'Serve over rice. Pack Tuesday’s lunch before serving.'] },
  { g: 'Dinners', n: 'Beef-and-black-bean taco bowls', y: '5–6 servings',
    i: '1½ cups dry rice · 1½ lb lean ground beef · taco seasoning · 2 bell peppers · 1 can black beans · 1 cup frozen corn · salsa · oranges',
    s: ['Cook the rice.', 'Brown the beef with taco seasoning and the chopped peppers.', 'Stir in drained beans and corn. Serve over rice with salsa and an orange. Pack Wednesday’s lunch while serving.'] },
  { g: 'Dinners', n: 'Salmon, roasted potatoes and green beans', y: '3 servings',
    i: '1¼ lb salmon · 1½ lb potatoes · 12 oz green beans · 1 lemon · 2 tbsp olive oil · garlic powder, salt, pepper',
    s: ['Cut potatoes into small wedges, toss with half the oil, roast at 425°F about 20 minutes.', 'Add salmon and green beans; season with remaining oil, lemon and garlic powder.', 'Roast 10–15 more minutes, until salmon reaches 145°F and potatoes are tender.'] },
  { g: 'Dinners', n: 'Turkey marinara pasta', y: 'About 6 servings',
    i: '1 lb dry pasta · 1½ lb lean ground turkey · 24-oz jar marinara · 2 cups baby spinach',
    s: ['Cook the pasta. Brown the turkey, add marinara, simmer 5–10 minutes.', 'Stir in spinach until wilted. Serve over pasta.', 'Pack Friday’s pregame portion right away, with an orange or apple.'] },
  { g: 'Dinners', n: 'Chicken quesadillas', y: '4 servings',
    i: '3 cups cooked shredded chicken · 4 large tortillas · 1½ cups shredded cheese · salsa · fruit',
    s: ['Fill each tortilla with chicken and cheese; fold in half.', 'Cook in a skillet over medium heat 2–3 minutes per side, until crisp and hot through.', 'Cut into wedges; salsa on the side for easy packing and reheating.'] },
  { g: 'Dinners', n: 'Chicken-and-black-bean burritos', y: '6 burritos',
    i: '3 cups cooked shredded chicken · 2 cups cooked rice · 1 can black beans · 6 large tortillas · 1 cup shredded cheese · ½ cup salsa',
    s: ['Warm chicken, rice, drained beans and salsa together.', 'Divide among tortillas, add cheese, roll. Toast seam-side down if you want them crisp.', 'Save extras for Sunday lunch — the filling also works as a bowl.'] },
  { g: 'Dinners', n: 'Sheet-pan chicken and vegetables', y: '5 servings',
    i: '2 lb boneless chicken · 1½ lb potatoes · 1 lb carrots · 1 lb broccoli · 2 tbsp olive oil · paprika, garlic powder, salt, pepper',
    s: ['Chop potatoes and carrots, toss with oil and seasoning, roast at 425°F for 15 minutes.', 'Add seasoned chicken and broccoli. Roast until chicken reaches 165°F and vegetables are tender (two pans if needed).', 'Add rice and fruit for anyone coming home hungry from practice.'] },
  { g: 'Breakfast + packables', n: 'Banana overnight oats', y: '1 jar (make 3 at once)',
    i: '½ cup oats · ½ cup milk or fortified soy milk · ¼ cup Greek or soy yogurt · cinnamon · ½–1 banana',
    s: ['Mix everything except the banana; refrigerate overnight.', 'Slice the banana on top in the morning.'] },
  { g: 'Breakfast + packables', n: 'Egg-and-potato tacos', y: '3 servings',
    i: '1 lb potatoes · 6 eggs · 6 small tortillas · salsa',
    s: ['Dice potatoes and cook until tender and browned (leftover potatoes save time).', 'Scramble the eggs; divide eggs and potatoes among tortillas; add salsa.'] },
  { g: 'Breakfast + packables', n: 'Turkey wrap', y: '1 lunch',
    i: '3–4 oz sliced turkey · lettuce · optional cheese · 1 large tortilla · fruit · crackers',
    s: ['Roll turkey, lettuce and cheese in the tortilla.', 'Pack with fruit and crackers; keep cold until lunch.'] },
  { g: 'Breakfast + packables', n: 'Chicken-and-rice second meal', y: '1 serving',
    i: '~1 cup cooked rice · 3–4 oz cooked chicken · small serving of cooked vegetables · fruit',
    s: ['Pack in a cold container; reheat if available.', 'A starting point — adjust to her appetite and the time before training.'] },
  { g: 'Breakfast + packables', n: 'Recovery yogurt bowl', y: '1 serving',
    i: '¾ cup Greek or higher-protein soy yogurt · ½ cup cereal · ½ cup berries or sliced banana',
    s: ['Keep the cereal separate until she eats it.'] },
  { g: 'Breakfast + packables', n: 'Banana-oat recovery smoothie', y: '1 serving',
    i: '1 banana · 1 cup milk or fortified soy milk · ½ cup Greek or soy yogurt · ¼ cup oats · ice',
    s: ['Blend until smooth. Pack it chilled, or make it at home when dinner will be late.'] },
  { g: 'Breakfast + packables', n: 'Turkey sandwich + fruit (cooler meal)', y: '1 serving',
    i: '2 slices bread · 3–4 oz turkey · apple, orange or banana',
    s: ['Make the sandwich and pack the fruit beside it.', 'Use half for a short break and keep the rest in the cooler.'] },
];

// Shopping list for three — Week 1, her version
export const SHOPPING = [
  ['Meat, fish, eggs', ['4 lb boneless chicken', 'Cooked chicken for ~6 cups shredded (or 2 rotisserie chickens)', '1½ lb lean ground beef', '1½ lb lean ground turkey', '1¼ lb salmon', '2½–3 lb deli turkey', '2 dozen eggs']],
  ['Produce', ['5 lb potatoes', '2 lb broccoli', '1 lb carrots', '12 oz green beans', '1 bag spinach', '1 head romaine', '2 bell peppers', '2 lemons', '12–14 bananas', '8 apples', '8–10 oranges', '1 lb berries']],
  ['Grains + portable fuel', ['2 lb dry rice', '1 lb pasta', '1 container rolled oats', '1 loaf bread', '6 bagels', '20 large tortillas', '12 small tortillas', '1 box cereal', '1 box crackers', '1 bag pretzels', '8–10 applesauce pouches']],
  ['Canned + pantry', ['2 cans black beans', '1 bag frozen corn', '1 jar marinara', '1 jar salsa', 'Taco seasoning', 'Jam', 'Olive oil', 'Peanut or sunflower butter', 'Seasonings (cinnamon, garlic powder, paprika)']],
  ['Refrigerated', ['Two 32-oz tubs yogurt', '½ gallon milk or fortified soy milk', '1 lb shredded cheese']],
  ['Tournament cooler', ['Ice packs', 'Refill water', 'Sports drink (if long, hard or hot)']],
];

export const PREP = [
  'Before Monday: portion pretzels into snack bags, set applesauce and crackers beside them, make the first overnight oats. Keep an extra snack in the sports bag.',
  'While cooking: set aside Tuesday’s lunch on Monday, Wednesday’s on Tuesday, and Friday’s pregame pasta on Thursday — before dinner is served.',
  'Friday + Saturday: buy or cook shredded chicken close to when you use it (freeze if prepped early). Perishables go in the cooler with ice packs.',
  'Night-before packing rule: one session tomorrow → one pre-training option + water. Double session or tournament → an easy carb, a real meal, a recovery backup and refill water.',
];

export const WATCH = [
  ['Iron', 'Include lean beef, beans, lentils or iron-fortified cereal, and pair plant sources with vitamin C (oranges, bell peppers). Persistent tiredness or a drop in endurance is worth raising with her doctor.'],
  ['Calcium + vitamin D', 'A calcium-rich food every day — yogurt, milk or a fortified soy option she likes. Salmon adds vitamin D. It matters for a growing athlete who sprints, tackles and lifts.'],
  ['Enough total food', 'Keep normal meals on lighter days too. Ongoing low energy, repeated bone-stress injuries, or cycle changes are reasons to check in with a sports-medicine doctor or a sports dietitian who works with teens.'],
];
