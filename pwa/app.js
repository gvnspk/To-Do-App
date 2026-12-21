"use strict";
/*
 * TaskFlow PWA — to-do + daily progress + analytics.
 * Learning map: Week 17 vanilla JS (this file) -> Week 18 TypeScript + React
 * -> Week 19 Redux + Jest/Playwright -> backend sync via Spring Boot API.
 * Data model:
 *   task    { id, title, category, priority, due, done, createdAt, completedAt }
 *   checkin { date, minutes, energy, notes }   (one per day)
 */
const KEY = "taskflow.v1";
let state = load() || { tasks: [], checkins: {} };

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
const $ = (id) => document.getElementById(id);
const todayStr = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

/* ---------- tasks ---------- */
function addTask(title, category, priority, due) {
  state.tasks.push({
    id: Date.now() + Math.random(), title, category, priority,
    due: due || todayStr(), done: false,
    createdAt: new Date().toISOString(), completedAt: null,
  });
  save(); render();
}
function toggleTask(id) {
  const t = state.tasks.find((x) => x.id === id);
  if (!t) return;
  t.done = !t.done;
  t.completedAt = t.done ? new Date().toISOString() : null;
  save(); render();
}
function deleteTask(id) {
  state.tasks = state.tasks.filter((x) => x.id !== id);
  save(); render();
}
function taskRow(t) {
  const li = document.createElement("li");
  li.className = "task" + (t.done ? " done" : "");
  li.innerHTML = `
    <input type="checkbox" ${t.done ? "checked" : ""} aria-label="complete">
    <span class="title"></span>
    <span class="badge">${t.category}</span>
    <span class="badge ${t.priority}">${t.priority}</span>
    <span class="badge">${t.due}</span>
    <button class="del" aria-label="delete">✕</button>`;
  li.querySelector(".title").textContent = t.title;
  li.querySelector("input").addEventListener("change", () => toggleTask(t.id));
  li.querySelector(".del").addEventListener("click", () => deleteTask(t.id));
  return li;
}

/* ---------- analytics helpers ---------- */
const doneOn = (dateStr) =>
  state.tasks.filter((t) => t.completedAt && t.completedAt.slice(0, 10) === dateStr).length;

function streak() {
  let n = 0, d = new Date();
  // today counts if active; otherwise start from yesterday
  const active = (ds) => doneOn(ds) > 0 || !!state.checkins[ds];
  if (!active(todayStr(d))) d = addDays(d, -1);
  while (active(todayStr(d))) { n++; d = addDays(d, -1); }
  return n;
}
function lastNDays(n) {
  return Array.from({ length: n }, (_, i) => addDays(new Date(), i - n + 1));
}
function barChart(canvas, labels, values, color = "#6366f1") {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.height;
  canvas.width = w * dpr; canvas.style.height = h + "px";
  const ctx = canvas.getContext("2d"); ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  const max = Math.max(1, ...values);
  const bw = w / values.length;
  ctx.font = "11px system-ui"; ctx.textAlign = "center";
  values.forEach((v, i) => {
    const bh = (h - 34) * (v / max);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(i * bw + 6, h - 20 - bh, bw - 12, bh, 4);
    ctx.fill();
    ctx.fillStyle = "#f1f5f9";
    ctx.fillText(String(v), i * bw + bw / 2, h - 26 - bh);
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(labels[i], i * bw + bw / 2, h - 6);
  });
}

/* ---------- render ---------- */
function render() {
  const today = todayStr();
  const dueToday = state.tasks.filter((t) => t.due === today);
  const doneToday = dueToday.filter((t) => t.done).length;

  $("statTodayPct").textContent =
    dueToday.length ? Math.round((doneToday / dueToday.length) * 100) + "%" : "—";
  $("statStreak").textContent = streak();
  const weekMinutes = lastNDays(7).reduce(
    (s, d) => s + (state.checkins[todayStr(d)]?.minutes || 0), 0);
  $("statWeekMinutes").textContent =
    weekMinutes >= 60 ? (weekMinutes / 60).toFixed(1) + "h" : weekMinutes + "m";
  $("statTotalDone").textContent = state.tasks.filter((t) => t.done).length;

  const tl = $("todayList"); tl.innerHTML = "";
  dueToday.forEach((t) => tl.appendChild(taskRow(t)));
  $("todayEmpty").hidden = dueToday.length > 0;

  const q = $("searchBox").value.toLowerCase();
  const f = $("filterStatus").value;
  const al = $("allList"); al.innerHTML = "";
  state.tasks
    .filter((t) => t.title.toLowerCase().includes(q))
    .filter((t) => f === "ALL" || (f === "DONE") === t.done)
    .sort((a, b) => a.done - b.done || a.due.localeCompare(b.due))
    .forEach((t) => al.appendChild(taskRow(t)));

  // check-in form prefill
  const ci = state.checkins[today];
  if (ci && document.activeElement?.id !== "checkinNotes") {
    $("checkinMinutes").value = ci.minutes || "";
    $("checkinEnergy").value = ci.energy || 3;
    $("checkinNotes").value = ci.notes || "";
  }
  renderAnalytics();
}

function renderAnalytics() {
  const days7 = lastNDays(7);
  barChart($("chartWeek"),
    days7.map((d) => d.toLocaleDateString("en", { weekday: "short" }).slice(0, 2)),
    days7.map((d) => doneOn(todayStr(d))));

  const days14 = lastNDays(14);
  barChart($("chartMinutes"),
    days14.map((d) => String(d.getDate())),
    days14.map((d) => state.checkins[todayStr(d)]?.minutes || 0),
    "#22c55e");

  // completion by category
  const cats = [...new Set(state.tasks.map((t) => t.category))];
  $("categoryBars").innerHTML = cats.length ? "" :
    '<p class="empty">Add tasks to see category analytics.</p>';
  cats.forEach((c) => {
    const all = state.tasks.filter((t) => t.category === c);
    const done = all.filter((t) => t.done).length;
    const pct = Math.round((done / all.length) * 100);
    const row = document.createElement("div");
    row.className = "cat-row";
    row.innerHTML = `${c} — ${done}/${all.length} (${pct}%)
      <div class="bar"><div class="fill" style="width:${pct}%"></div></div>`;
    $("categoryBars").appendChild(row);
  });

  // 12-week consistency heatmap (84 days)
  const hm = $("heatmap"); hm.innerHTML = "";
  lastNDays(84).forEach((d) => {
    const ds = todayStr(d);
    const score = doneOn(ds) + (state.checkins[ds] ? 1 : 0);
    const cell = document.createElement("div");
    cell.className = "cell" + (score ? " l" + Math.min(4, score) : "");
    cell.title = `${ds}: ${doneOn(ds)} done${state.checkins[ds] ? ", check-in ✓" : ""}`;
    hm.appendChild(cell);
  });

  // insights
  const total = state.tasks.length;
  const done = state.tasks.filter((t) => t.done).length;
  const overdue = state.tasks.filter((t) => !t.done && t.due < todayStr()).length;
  const avgMinutes = Math.round(
    Object.values(state.checkins).reduce((s, c) => s + (c.minutes || 0), 0) /
    Math.max(1, Object.keys(state.checkins).length));
  const bestDay = lastNDays(30)
    .map((d) => [todayStr(d), doneOn(todayStr(d))])
    .sort((a, b) => b[1] - a[1])[0];
  $("insights").innerHTML = [
    `Overall completion: ${total ? Math.round((done / total) * 100) : 0}% (${done}/${total} tasks)`,
    `Current streak: ${streak()} day(s)`,
    `Average study time on check-in days: ${avgMinutes} minutes`,
    overdue ? `⚠️ ${overdue} overdue task(s) — reschedule or drop them` : "No overdue tasks 🎉",
    bestDay && bestDay[1] ? `Best day in last 30: ${bestDay[0]} with ${bestDay[1]} completions` : "Complete a task to start your analytics",
  ].map((s) => `<li>${s}</li>`).join("");
}

/* ---------- events ---------- */
document.querySelectorAll(".tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".panel").forEach((p) =>
      p.classList.toggle("active", p.id === "tab-" + tab.dataset.tab));
    render();
  }));

$("taskForm").addEventListener("submit", (e) => {
  e.preventDefault();
  addTask($("taskTitle").value.trim(), $("taskCategory").value,
          $("taskPriority").value, $("taskDue").value);
  $("taskTitle").value = "";
});
$("searchBox").addEventListener("input", render);
$("filterStatus").addEventListener("change", render);

$("saveCheckin").addEventListener("click", () => {
  state.checkins[todayStr()] = {
    minutes: Number($("checkinMinutes").value) || 0,
    energy: Number($("checkinEnergy").value),
    notes: $("checkinNotes").value.trim(),
  };
  save(); render();
  $("checkinSaved").hidden = false;
  setTimeout(() => ($("checkinSaved").hidden = true), 2000);
});

$("seedBtn").addEventListener("click", () => {
  // Week 1 of the study plan, starting Mon 28 Dec 2026
  const start = new Date("2026-12-28T00:00:00");
  const week1 = [
    "W1: Java basics — types & control flow",
    "W1: Methods, arrays & strings",
    "W1: OOP — classes & encapsulation",
    "W1: Inheritance & polymorphism",
    "W1: Abstraction & interfaces",
    "W1: Weekend build — OOP mini-project",
    "W1: Revision + explain OOP pillars",
  ];
  week1.forEach((title, i) =>
    addTask(title, "Java", i >= 5 ? "HIGH" : "MEDIUM", todayStr(addDays(start, i))));
});

$("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "taskflow-export.json";
  a.click();
  URL.revokeObjectURL(a.href);
});
$("importFile").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const data = JSON.parse(await file.text());
  if (Array.isArray(data.tasks) && data.checkins) { state = data; save(); render(); }
});

/* ---------- PWA ---------- */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
let installPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  $("installBtn").hidden = false;
});
$("installBtn").addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $("installBtn").hidden = true;
});

$("taskDue").value = todayStr();
render();
