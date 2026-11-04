// 🎯 CGL Tier 2 (Mains) — owner ki deadline 31 Dec 2026 ("maan ke chal 31
// Dec"). Tier 1 27 Oct 2026 ko ho gaya. lib/mission (Tier 1, 32 din) se alag:
// roz ke 4–6 kaam, mock ke din, teen phase. Tick isi device par (t2.done).
//
// Tier 2 Paper 1: Maths 30 Q (90) + Reasoning 30 (90) | English 45 (135) +
// GA 25 (75) | Computer 20 (60) | DEST. Har Q 3 marks, −1 (Computer −0.5).
// Kram: English (sabse bhaari) + Maths (advance block) roz; Computer pehle
// 12 din mein pakka; GA aakhri phase; Reasoning sirf speed.
//
// Phase din-ginti ke HISSE se (38% / 35% / baaki) — tareekh badlo toh plan
// apne aap chhota-bada. 4 Nov → 31 Dec = 57 din: D1–22, D23–42, D43–57.
//
// Exam ki tareekh ek hi jagah: cgl.examDate (lib/daily) — upar ki patti aur
// ye plan dono wahi padhte hain.

import { getExamDate, setExamDate } from "./daily";

const KEY_START = "t2.start";
const KEY_DONE = "t2.done";
const KEY_VER = "t2.v";
export const DEFAULT_START = "2026-11-04";

const g = (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } };

// Ek baar: purana plan 28 Oct se tha aur exam alag key (t2.exam) mein. Tick
// din-number se the — nayi shuruaat par usi TAREEKH ke din par khiska do.
function migrate() {
  try {
    if (localStorage.getItem(KEY_VER) === "2") return;
    const oldStart = localStorage.getItem(KEY_START) || "2026-10-28";
    const shift = Math.round((new Date(DEFAULT_START + "T00:00:00") - new Date(oldStart + "T00:00:00")) / 86400000);
    const done = JSON.parse(localStorage.getItem(KEY_DONE) || "{}") || {};
    const moved = {};
    for (const [k, v] of Object.entries(done)) { const n = Number(k) - shift; if (n >= 1 && v?.length) moved[n] = v; }
    localStorage.setItem(KEY_DONE, JSON.stringify(moved));
    localStorage.removeItem(KEY_START);
    localStorage.removeItem("t2.exam");
    localStorage.setItem(KEY_VER, "2");
  } catch { /* ignore */ }
}
if (typeof window !== "undefined") migrate();

export const getExam = () => getExamDate();
export const getStart = () => g(KEY_START, DEFAULT_START);
export const setExam = (v) => setExamDate(v);
export const setStart = (v) => { try { localStorage.setItem(KEY_START, v); } catch { /* ignore */ } };
export const getDone = () => { try { return JSON.parse(localStorage.getItem(KEY_DONE) || "{}") || {}; } catch { return {}; } };
export const toggleDone = (day, i) => {
  const d = getDone(); const a = new Set(d[day] || []);
  if (a.has(i)) a.delete(i); else a.add(i);
  d[day] = [...a];
  try { localStorage.setItem(KEY_DONE, JSON.stringify(d)); } catch { /* ignore */ }
  return d;
};

const MS = 86400000;
const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
export const dateOfDay = (n) => { const d = new Date(getStart() + "T00:00:00"); d.setDate(d.getDate() + n - 1); return d; };
export const totalDays = () => Math.max(1, Math.round((new Date(getExam() + "T00:00:00") - new Date(getStart() + "T00:00:00")) / MS));
export const todayNum = () => Math.floor((new Date(iso(new Date()) + "T00:00:00") - new Date(getStart() + "T00:00:00")) / MS) + 1;
export const daysLeft = () => Math.round((new Date(getExam() + "T00:00:00") - new Date(iso(new Date()) + "T00:00:00")) / MS);
export const fmt = (d) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

const PH = [
  { k: 1, name: "Maths repair", color: "#8f9bff", note: "Sectional topic-wise, 1 mock : 1 repair din. English roz. Computer 12 din mein khatam." },
  { k: 2, name: "English + baaki Maths", color: "#5fd0c0", note: "RC / cloze / jumble roz. Algebra, DI, arithmetic ke kamzor topic. Reasoning speed." },
  { k: 3, name: "Mock + GA", color: "#ff8fb0", note: "Full mock har doosre din, beech mein repair. GA roz. Wrong book revision." },
];
// Phase ki seemaayein kul dinon ke hisse se.
export function phases() {
  const N = totalDays();
  const a = Math.max(1, Math.round(N * 0.38)), b = Math.max(a + 1, Math.round(N * 0.73));
  return [{ ...PH[0], from: 1, to: a }, { ...PH[1], from: a + 1, to: b }, { ...PH[2], from: b + 1, to: N }];
}
export const PHASES = PH;
export const phaseOf = (n) => { const ps = phases(); return ps.find((p) => n >= p.from && n <= p.to) || ps[2]; };

// Phase 1 (~22 din): sabse bada block pehle — geometry → mensuration → trig,
// har ~6 din par full mock + agle din repair.
const P1 = [
  "📏 Baseline: Tier 2 PYQ paper (2023/24) time ke saath — score likho", "📐 Geometry 1: triangles (centres, similar, area)", "📐 Geometry 2: circles (chord, tangent, angles)",
  "📐 Geometry 3: polygons + mixed PYQ 30 Q", "📦 Mensuration 2D: triangle, quad, circle, sector — 30 Q", "🧪 FULL MOCK 1 (Tier 2 pattern) + Test Recorder",
  "🔁 Repair: mock 1 ke galat (topic-wise)", "📦 Mensuration 3D 1: cube, cuboid, cylinder, cone", "📦 Mensuration 3D 2: sphere, hemisphere, pighla kar banana",
  "📐 Trigonometry 1: ratios, identities, value maan lo", "📐 Trigonometry 2: height & distance", "🧪 FULL MOCK 2 + Test Recorder",
  "🔁 Repair: mock 2 ke galat", "📊 DI: table, bar, pie (ek set 5 Q × 4)", "🔢 Algebra 1: identities, a+1/a, a+b+c=0",
  "🔢 Algebra 2: factor, quadratic, mixed PYQ", "🧮 Arithmetic 1: %, P&L, discount, ratio, mixture (Tier 2 level)", "🧪 FULL MOCK 3 + Test Recorder",
  "🔁 Repair: mock 3 ke galat", "🧮 Arithmetic 2: TSD, T&W, SI/CI sectional", "🔁 Repair: phase 1 ke sabse kamzor 3 topic + wrong book",
  "📏 Phase 1 check: Day 1 wala PYQ paper dobara — farq dekho",
];
const P2 = [
  "📚 English: para jumble 20 + RC 2", "🔢 Algebra 3 + number system: mixed 30 Q", "📚 English: cloze 3 + error 20", "🧪 FULL MOCK + Test Recorder",
  "🔁 Repair: mock ke galat (Maths + English dono)", "🧮 Arithmetic: kamzor topic 1 (mock se)", "📚 English: sentence improvement 25 + RC 2", "📐 Geometry/mensuration mixed 30 Q (bhoolo mat)",
  "🧪 FULL MOCK + Test Recorder", "🔁 Repair", "📚 English: vocab (syn/ant/idiom/OWS) 50 + RC 2", "🧠 Reasoning: puzzle + seating 30 Q timed",
  "📊 DI 2 + simplification sectional", "🧮 Mixed Maths 30 Q, 35 min (Tier 2 time)",
];
const P3 = [
  "🧪 FULL MOCK + Test Recorder", "🔁 Repair + wrong book + 🌍 GA: ek subject", "🧪 FULL MOCK + Test Recorder", "🔁 Repair + 🌍 GA: CA 1 mahina",
];

// Har din ke kaam: Maths/phase wala main kaam + roz ke fixed block.
export function tasksOf(n) {
  const ph = phaseOf(n);
  const out = [];
  if (ph.k === 1) out.push({ t: P1[(n - ph.from) % P1.length], tag: "Maths", main: true });
  else if (ph.k === 2) out.push({ t: P2[(n - ph.from) % P2.length], tag: "Main", main: true });
  else out.push({ t: P3[(n - ph.from) % P3.length], tag: "Main", main: true });
  const main = out[0].t;
  const mock = /FULL MOCK/.test(main);
  if (!/English/.test(main)) out.push({ t: mock ? "📚 English: sirf 1 RC (mock ke baad)" : "📚 English: 2 RC time ke saath + 20 Q (error / cloze)", tag: "English" });
  if (ph.k === 1 && n <= 12) out.push({ t: "💻 Computer: syllabus ka 1 hissa + 20 PYQ (12 din mein poora)", tag: "Computer" });
  else out.push({ t: "💻 Computer: 15 PYQ revise", tag: "Computer" });
  out.push({ t: "⌨️ DEST typing 10 min (2000 key / 15 min ka target)", tag: "DEST" });
  if (!mock) out.push({ t: ph.k === 3 ? "🧠 Reasoning: 30 Q, 25 min" : "🧠 Reasoning: 20 Q, 15 min (speed)", tag: "Reasoning" });
  if (ph.k === 3 && !/GA/.test(main)) out.push({ t: "🌍 GA: Fact log 20 + CA 15 min", tag: "GA" });
  if (ph.k !== 3 && n % 7 === 0) out.push({ t: "🌍 GA: hafte ka 1 ghanta — Fact log + Notes Revision", tag: "GA" });
  return out;
}
export const isMockDay = (n) => /FULL MOCK/.test(tasksOf(n)[0].t);
