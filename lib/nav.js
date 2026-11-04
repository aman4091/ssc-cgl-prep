// The one place the site's navigation is defined.
//
// The menu is a DRILL-DOWN, not an accordion: the top level is names only, and
// opening one REPLACES the list with that group's items plus a back row.
//
// The four subject groups (Maths / Reasoning / English / General Studies) were
// removed at the owner's request — they were shells around the "add / manage
// chapters" pages. What was useful inside them moved out: Pocket Rules into
// Notes, Static GK into Notes, Current Affairs up to its own group, Calculation
// up to a one-tap row.

export const NAV_GROUPS = [
  // 🚀 Sabse upar: exam tak ka 32-din ka system (lib/mission.js). Baaki sab
  // groups iske "auzaar" hain — mission ke har block ka button unhi mein le
  // jaata hai.
  {
    key: "mission",
    name: "CGL Mains · 31 Dec",
    icon: "🚀",
    match: ["/mission"],
    links: [
      // 🎯 Tier 2 (Mains, 31 Dec) — lib/tier2. Tier 1 wale page neeche, purane.
      { href: "/mission/tier2", label: "🎯 Aaj kya karna hai · Mains" },
      { href: "/mission/analysis", label: "🔍 Mock analysis" },
      { href: "/rough", label: "✍️ Rough pad · mock" },
      { href: "/mission", label: "🗂️ Tier 1 mission (ho gaya)", exact: true },
      { href: "/mission/plan", label: "📅 Tier 1 · 32-din plan" },
      { href: "/mission/progress", label: "🚩 Checkpoints" },
      { href: "/mission/topics", label: "📋 Topics & Skip list" },
      { href: "/mission/exam", label: "⏱️ Exam-day rules" },
      { href: "/mission/diagnose", label: "🩺 Maths self-test" },
    ],
  },
  {
    key: "pyq",
    name: "PYQ Bank",
    icon: "🎯",
    // A third level: PYQ Bank -> a bank -> that bank's chapters. Flattening the
    // banks to the top level (briefly) buried Current Affairs and Notes under a
    // wall of shelves and lost the grouping entirely.
    children: [
      // ⚡ Sprint — bank ke bahar ka apna raasta: 100 question, 30 second
      // har ek, DeepSeek ka jawab pehle se bana hua. Uske ★ bhi yahin.
      { key: "sprint", name: "Sprint — 100 Q", icon: "⚡",
        links: [
          { href: "/pyq/sprint", label: "⚡ Shuru karo" },
          { href: "/pyq/sprint/marks", label: "★ Bookmarks" },
        ],
        match: "/pyq/sprint" },
      // Bank ke naamon se pehle: subject chuno, uske saare bank ka saara
      // chapter ek hi list mein khulta hai (/pyq/all).
      { key: "allpyq", name: "All — subject-wise", icon: "🗂️",
        links: [
          { href: "/pyq/all/maths", label: "🧮 Maths" },
          { href: "/pyq/all/reasoning", label: "🧠 Reasoning" },
          { href: "/pyq/all/english", label: "📚 English" },
          { href: "/pyq/all/gs", label: "🌍 General Studies" },
        ],
        match: "/pyq/all" },
      { key: "warbank", name: "WAR", icon: "🎯",
        bank: { url: "/warbank/index.json", list: "subjects", href: "/pyq/war" },
        match: "/pyq/war" },
      { key: "pinnacle", name: "Pinnacle English", icon: "📚",
        bank: { url: "/engbank/index.json", list: "chapters", href: "/pyq/pinnacle" },
        match: "/pyq/pinnacle" },
      { key: "errorpro", name: "Error Pro", icon: "🎯",
        bank: { url: "/errorprobank/index.json", list: "chapters", href: "/pyq/errorpro" },
        match: "/pyq/errorpro" },
      { key: "pinmaths", name: "Pinnacle Maths", icon: "🧮",
        bank: { url: "/mathbank/index.json", list: "chapters", href: "/pyq/mathbank" },
        match: "/pyq/mathbank" },
      { key: "maths2025", name: "Maths 2025", icon: "🧮",
        bank: { url: "/sscmaths2025/index.json", list: "chapters", href: "/pyq/maths2025" },
        match: "/pyq/maths2025" },
      { key: "pinreason", name: "Pinnacle Reasoning", icon: "🧠",
        bank: { url: "/reasonbank/index.json", list: "chapters", href: "/pyq/reasonbank" },
        match: "/pyq/reasonbank" },
      { key: "gktricks", name: "GKTricks", icon: "🧠",
        bank: { url: "/gkbank/index.json", list: "topics", href: "/pyq/gk", subject: "gs" },
        match: ["/pyq/gktricks", "/pyq/gk/polity", "/pyq/gk/ancient-history"] },
      { key: "mirror", name: "Mirror of Common Errors", icon: "🪞",
        bank: { url: "/gkbank/index.json", list: "topics", href: "/pyq/gk", subject: "english" },
        match: ["/pyq/mirror", "/pyq/gk/english-noun"] },
    ],
  },
  {
    key: "notes",
    name: "Notes",
    icon: "📔",
    // A notes book names a BANK like the PYQ shelves do, so its chapters are menu
    // rows instead of a dropdown sitting on the page. The chapter list lives in
    // the book's own notes.json under meta.topics (hence the dotted `list`), and
    // the reader filters by ?topic= rather than by a path segment (hence `param`)
    // — one route serves every chapter, exactly as it did before.
    children: [
      // Vocab pehle yahan Notes ke andar tha — owner ke kehne par ab main
      // menu mein apni line (NAV_DIRECT), kyunki roz yaad karne ki cheez hai.
      { key: "notes-golden", name: "Golden Rules · English", icon: "🏅",
        bank: { url: "/goldenrules_notes/notes.json", list: "meta.topics",
                href: "/notes/goldenrules", param: "topic" },
        match: "/notes/goldenrules" },
      { key: "notes-english", name: "English · Aman Vashishth Sir", icon: "📘",
        bank: { url: "/english_notes/notes.json", list: "meta.topics",
                href: "/notes/english", param: "topic" },
        match: "/notes/english" },
      { key: "notes-polity", name: "Polity · SIMPLICRACK", icon: "📔",
        bank: { url: "/polity_notes/notes.json", list: "meta.topics",
                href: "/notes/polity", param: "topic" },
        match: "/notes/polity" },
      { key: "notes-static", name: "Static GK · Rojgar", icon: "📗",
        bank: { url: "/static_notes/notes.json", list: "meta.topics",
                href: "/notes/static-gk", param: "topic" },
        match: "/notes/static-gk" },
      { key: "notes-brahmastra", name: "Maths Formulas · Brahmastra", icon: "📐",
        bank: { url: "/brahmastra_notes/notes.json", list: "meta.topics",
                href: "/notes/brahmastra", param: "topic" },
        match: "/notes/brahmastra" },
      { key: "notes-history", name: "History · Handwritten", icon: "📜",
        bank: { url: "/history_notes/notes.json", list: "meta.topics",
                href: "/notes/history", param: "topic" },
        match: "/notes/history" },
      { key: "notes-eng-grammar", name: "English Grammar · Handwritten", icon: "✍️",
        bank: { url: "/english_grammar_notes/notes.json", list: "meta.topics",
                href: "/notes/english-grammar", param: "topic" },
        match: "/notes/english-grammar" },
      { key: "notes-eng-formula", name: "English Formulas · Gopal Verma", icon: "📘",
        bank: { url: "/engformula_notes/notes.json", list: "meta.topics",
                href: "/notes/eng-formula", param: "topic" },
        match: "/notes/eng-formula" },
      // Parmar GK/GS is one book, nine subjects — a sub-group so the drawer reads
      // Notes → Parmar Notes → History / Polity / Geography / Economy / Physics /
      // Chemistry / Biology / Environment / Static GK → chapters.
      { key: "notes-parmar", name: "Parmar Notes · GK/GS", icon: "🗂️",
        children: [
          { key: "notes-parmar-geo", name: "Geography", icon: "🌍",
            bank: { url: "/parmar_geography_notes/notes.json", list: "meta.topics",
                    href: "/notes/parmar-geography", param: "topic" },
            match: "/notes/parmar-geography" },
          { key: "notes-parmar-hist", name: "History", icon: "📜",
            bank: { url: "/parmar_history_notes/notes.json", list: "meta.topics",
                    href: "/notes/parmar-history", param: "topic" },
            match: "/notes/parmar-history" },
          { key: "notes-parmar-pol", name: "Polity", icon: "🏛️",
            bank: { url: "/parmar_polity_notes/notes.json", list: "meta.topics",
                    href: "/notes/parmar-polity", param: "topic" },
            match: "/notes/parmar-polity" },
          { key: "notes-parmar-eco", name: "Economy", icon: "💰",
            bank: { url: "/parmar_economy_notes/notes.json", list: "meta.topics",
                    href: "/notes/parmar-economy", param: "topic" },
            match: "/notes/parmar-economy" },
          { key: "notes-parmar-phy", name: "Physics", icon: "⚛️",
            bank: { url: "/parmar_physics_notes/notes.json", list: "meta.topics",
                    href: "/notes/parmar-physics", param: "topic" },
            match: "/notes/parmar-physics" },
          { key: "notes-parmar-bio", name: "Biology", icon: "🧬",
            bank: { url: "/parmar_biology_notes/notes.json", list: "meta.topics",
                    href: "/notes/parmar-biology", param: "topic" },
            match: "/notes/parmar-biology" },
          { key: "notes-parmar-chem", name: "Chemistry", icon: "🧪",
            bank: { url: "/parmar_chemistry_notes/notes.json", list: "meta.topics",
                    href: "/notes/parmar-chemistry", param: "topic" },
            match: "/notes/parmar-chemistry" },
          { key: "notes-parmar-env", name: "Environment", icon: "🌱",
            bank: { url: "/parmar_environment_notes/notes.json", list: "meta.topics",
                    href: "/notes/parmar-environment", param: "topic" },
            match: "/notes/parmar-environment" },
          { key: "notes-parmar-static", name: "Static GK", icon: "🎭",
            bank: { url: "/parmar_static_notes/notes.json", list: "meta.topics",
                    href: "/notes/parmar-static", param: "topic" },
            match: "/notes/parmar-static" },
        ] },
    ],
    links: [
      { href: "/english/pocket", label: "Pocket Rules" },
      { href: "/static-gk", label: "Static GK · topics" },
    ],
  },
  {
    key: "practice",
    name: "Practice & Tests",
    icon: "📝",
    links: [
      // Sabse upar: apna test. Baaki sab banaya-banaya hai (bank ka chapter,
      // imported paper); ye ek hi jagah hai jahan chapter aur ginti dono khud
      // chunte ho — "aaj Trigonometry aur Biology padhi thi" wala test.
      { href: "/make-test", label: "🧪 Apna test banao" },
      { href: "/quiz-bank", label: "Quiz Bank · topic-wise" },
      // Notes Quiz yahan se hata diya — wo neeche NAV_DIRECT mein apni line par
      // hai, aur menu mein do jagah ek hi cheez dikhna sirf uljhan hai.
      { href: "/mock-tests", label: "Mock Tests" },
      // "My Quizzes" hata diya gaya. Ab quiz submit hote hi apne aap delete ho
      // jata hai (galat questions Mistake Notebook mein ja chuke hote hain), to
      // us list mein dikhane ko kuch bachta hi nahi tha.
    ],
  },
  {
    key: "mock",
    name: "Mock Marks",
    icon: "📊",
    // One bucket per subject + Full mock; the tracker filters by ?cat=.
    links: [
      { href: "/mock-marks?cat=full", label: "🎯 Full Mock", isDefault: true },
      { href: "/mock-marks?cat=reasoning", label: "🧠 Reasoning" },
      { href: "/mock-marks?cat=maths", label: "🧮 Maths" },
      { href: "/mock-marks?cat=english", label: "📘 English" },
      { href: "/mock-marks?cat=gk", label: "🌍 GK / GS" },
    ],
  },
  {
    key: "wrong",
    name: "Answers & Mistakes",
    icon: "📖",
    // Mistake Notebook ki apni line yahan se HAT gayi hai — ab wo isi page ka
    // ek hissa hai, alag jagah nahi. Menu mein do naam rakhne ka matlab hota
    // "do jagah dekho", jabki dono ab ek hi board hai (upar wala dropdown).
    //
    // /mistakes zinda hai (purane bookmark aur andar ke link), isliye `match`
    // mein bhi hai — us URL par aane par menu yahi group kholta hai.
    match: ["/answers", "/mistakes"],
    // Har subject ka apna button, `?subject=` se. `isDefault` wo shelf hai jo
    // /answers bina query ke kholta hai. Shelf wali do line (External Mock,
    // PYQ/Quiz ke galat) hata di gayi — ab dono ek hi list hain.
    //
    // Pehle ye /wrong par jate the. Wo page hata diya gaya — ab wahi questions
    // /answers par overlay wale layout mein dikhte hain (image + Gemini ka
    // answer + ✍️ Solve), aur data wahi wrong book ka hai.
    links: [
      { href: "/answers?subject=all&src=all", label: "📚 Sab" },
      { href: "/answers?subject=math", label: "🧮 Maths", isDefault: true },
      { href: "/answers?subject=reasoning", label: "🧠 Reasoning" },
      { href: "/answers?subject=gs", label: "🌍 GS" },
      { href: "/answers?subject=english", label: "📘 English" },
    ],
  },
];

// Reached in one tap from the top level — no group to open first.
//
// Track & Revise is gone: Today's Targets, AI Roadmap, Checklist and Saved
// Answers were deleted, and the two rows worth keeping — Bookmarks and Settings
// — came out here rather than sitting alone behind a group.
export const NAV_DIRECT = [
  // 🔥 GS Sprint — 27 Oct ke paper tak "GS HOT 22 TOPICS" PDF ka 7-din plan,
  // notes, traps aur MCQ (app/gs-sprint, data lib/gssprint). Exam tak sabse
  // upar; baad mein hata dena.
  { href: "/gs-sprint", label: "GS Sprint · 27 Oct", icon: "🔥", pin: true },
  // ⏱️ Notes ka poora revision, 1-1 ghante ke batch priority se (app/revision).
  { href: "/revision", label: "Revision · 1 ghante batch", icon: "⏱️", pin: true },
  // `pin` wali line groups se PEHLE dikhti hai. Fact log roz ka kaam hai
  // (har galat sawaal ka cluster yahin aata hai aur yahin se revise hota
  // hai), isliye owner ne ise sabse upar maanga — CGL Mission group ke
  // andar wali line hata di gayi, do jagah ek hi cheez sirf uljhan hai.
  // ✂️ Maths option elimination — CGL 2025 PYQ par kaatna seekho (paper se pehle).
  { href: "/elim", label: "Option kaato", icon: "✂️", pin: true },
  // ✍️ Rough pad — tablet par mock ke saath har sawaal ka rough (app/rough), PC ke Test Recorder ka saathi.
  { href: "/rough", label: "Rough pad · mock", icon: "✍️", pin: true },
  // 📘 Notes — PYQ Notes, GS Hot 22, Maths, English, Vocab ki slides (app/pyq-notes).
  { href: "/pyq-notes", label: "Notes · slides", icon: "📘", pin: true },
  { href: "/mission/facts", label: "Fact log · revise", icon: "🧠", pin: true },
  // Daily aur Yearly hata diye — ab sirf mahine hain, aur ye link seedha
  // sabse naye mahine par khulta hai (mahina badalna upar ke dropdown se).
  { href: "/current-affairs", label: "Current Affairs · monthly", icon: "📰", pin: true },
  // Notes ke page par ✨ dabane ke baad jo one-liner paste kiye — sab ek jagah,
  // book · chapter · page ke naam se. Notes ke andar nahi: ye padhne ki apni
  // jagah hai, kisi ek book ka hissa nahi.
  //
  // `oneliner` wali nishaani: ye line SEEDHA link nahi, ek khulne wala khaana
  // hai — jis book se notes bane hain (Parmar Polity, Geography, …) unka apna
  // naam iske andar aata hai, aur us naam ke andar us book ke page. Ye list
  // har waqt badalti hai (jaise-jaise paste karte ho), isliye yahan likhi
  // nahi ja sakti — components/Navbar ise lib/pastednotes se banata hai.
  // Ek bhi note na ho to ye saada link hi rehta hai.
  { href: "/notes/paste", label: "Notesliner", icon: "📝", pin: true, oneliner: true },
  // 🔤 Vocab (OWS + Idiom/Phrase + Vocab + khud pakde New words, sab mix) —
  // pehle Notes ke andar tha; roz ka kaam hai isliye main menu mein.
  { href: "/vocab", label: "Vocab", icon: "🔤", pin: true },
  // Overlay (aur PYQ card) ke 📝 se aayi ek-line notes. Pehle ye ek khaana
  // tha jisme chaar subject the; ab sirf English bachi hai, to khaana kholne
  // ka koi matlab nahi — seedha page.
  { href: "/oneliners", label: "One-liners", icon: "📝", pin: true },
  // 🧮 Wo ginti jo paper mein bina soche aani chahiye — table, square, cube,
  // fraction %, SI/CI, formula. Har topic: pehle dekho, phir uska test.
  { href: "/calculation", label: "Calculation", icon: "🧮", pin: true },
  // 📐 Brahmastra ke chapter — formula, trick, example one-liner mein (fatafat revision).
  { href: "/formulas", label: "Formula Revision", icon: "📐", pin: true },
  // 🎯 Kisi bhi question ke 🎯 se bane 5-5 similar — sab ek jagah, mila-jula.
  // 🪔 Bharat Sanskriti — Parmar Static ki jodiyan (Jodi milao) + apni jodi
  // select menu → 📝 One-liner → 🪔 Statics se. (Purana "States GK" hata diya.)
  { href: "/culture", label: "Bharat Sanskriti", icon: "🪔", pin: true },
  // 🕒 Din ki Timeline — purane Home ka roop "B": poora din ek samay-rekha par.
  { href: "/din", label: "Din ki Timeline", icon: "🕒", pin: true },
  // 📋 CGL/CHSL/Steno 2025 ke saare shift — subject-wise, har paper 1–5 tick.
  { href: "/shifts", label: "2025 Shifts", icon: "📋", pin: true },
  { href: "/panic", label: "Panic Button", icon: "🚨" },
  // 🔁 PYQ set test ke galat / chhode sawaal — 25-25 ke set (lib/wrongsets).
  { href: "/wrong-sets", label: "Wrong Sets", icon: "🔁", pin: true },
  // 📄 Apni PDFs — tablet par stylus se har page par likho (✍️ Notes / ⭐ IMP).
  { href: "/pdfs", label: "Meri PDFs", icon: "📄", pin: true },
  // ⭐ Stylus se likhe saare IMP — Fact log / Vocab / Answers / PYQ ek jagah.
  { href: "/imps", label: "Saare IMP", icon: "⭐", pin: true },
  // "GS · 121 chapter × 6" (/gs30) hata diya — owner ne maanga. 17 Aug se ek bhi
  // chapter tick nahi hua tha; GS ab CGL Mission ke andar PYQ-first chalta hai.
  { href: "/today", label: "RBE 50-Day Plan", icon: "🎯" },
  // "New Words" ki apni line yahan se HAT gayi: revision ab ek hi jagah
  // hai (/vocab — din wale aur khud pakde hue words ek saath). Wo page
  // ab bhi hai (naam badalna, ek word hatana, din-wise list) par uska
  // raasta /vocab/manage ke andar se jata hai — menu mein do vocab
  // dikhne ka matlab tha "dono kholo", jabki padhna ek hi jagah hai.
  // "Mistake Notebook" yahan se hata diya gaya — wo ab Answers ke saath ek hi
  // page hai, aur uske upar wale "Answers & Mistakes" group mein apna button
  // rakhta hai. Menu mein do naam sirf uljhan the.
  { href: "/settings", label: "Settings", icon: "⚙️" },
];

// Menu hrefs may carry a query (Current Affairs opens a tab), but a pathname
// never does — so always compare on the path half.
export const pathOf = (href) => String(href || "").split("?")[0];

// The trail of keys leading to the group a path belongs to — ["pyq","pinmaths"]
// for a Pinnacle Maths chapter — so landing deep in the app opens the right
// level rather than the top of the menu.
export function trailForPath(pathname) {
  if (!pathname || pathname === "/") return [];
  if (NAV_DIRECT.some((d) => pathname === d.href || pathname.startsWith(d.href + "/"))) return [];

  let best = [];
  let bestLen = 0;
  const walk = (nodes, trail) => {
    for (const n of nodes) {
      for (const m of [].concat(n.match || [])) {
        if ((pathname === m || pathname.startsWith(m + "/")) && m.length > bestLen) {
          best = [...trail, n.key];
          bestLen = m.length;
        }
      }
      for (const l of n.links || []) {
        const p = pathOf(l.href);
        if ((pathname === p || pathname.startsWith(p + "/")) && p.length > bestLen) {
          best = [...trail, n.key];
          bestLen = p.length;
        }
      }
      if (n.children) walk(n.children, [...trail, n.key]);
    }
  };
  walk(NAV_GROUPS, []);
  return best;
}

// Resolve a trail to the node it names.
export function nodeAt(trail) {
  let nodes = NAV_GROUPS;
  let node = null;
  for (const k of trail) {
    node = (nodes || []).find((n) => n.key === k) || null;
    if (!node) return null;
    nodes = node.children;
  }
  return node;
}
