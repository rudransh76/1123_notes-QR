/* ---------- copy protection (deters casual copying) ---------- */
(function(){
  const stop=e=>{e.preventDefault();e.stopPropagation();return false};
  ["contextmenu","copy","cut","dragstart","selectstart"].forEach(ev=>document.addEventListener(ev,stop,true));
  document.addEventListener("keydown",e=>{
    const k=(e.key||"").toLowerCase();
    if((e.ctrlKey||e.metaKey)&&["c","x","a","s","u","p"].includes(k)) stop(e);
    if((e.ctrlKey||e.metaKey)&&e.shiftKey&&["i","j","c"].includes(k)) stop(e);
    if(e.key==="F12"||e.key==="PrintScreen"){stop(e);try{navigator.clipboard.writeText(" ")}catch(_){}}
  },true);
  window.addEventListener("beforeprint",()=>document.body.classList.add("noprint"));
  window.addEventListener("afterprint",()=>document.body.classList.remove("noprint"));
  document.addEventListener("visibilitychange",()=>{});
})();

const GROUPS = [G_READ, G_WRITE, G_AO, G_CMD];
/* ---------- app ---------- */
const flat = GROUPS.flatMap(g => g.items);
const home = { id: "home", t: "Home", e: "🏠" };
const ach = { id: "ach", t: "Achievements", e: "🏆" };
const pages = [home, ...flat, ach];

/* ---------- progress + achievements ---------- */
const KEY = "meow_english_done_v1";
let done = {};
try { done = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { done = {}; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} };
const isDone = id => !!done[id];
const doneCount = () => flat.filter(f => isDone(f.id)).length;
const pct = () => Math.round(doneCount() / flat.length * 100);
const both = (a, b) => isDone(a) && isDone(b);
const BADGES = [
  { e: "🐾", n: "First Paw Print", d: "Finish your first topic", ok: () => doneCount() >= 1 },
  { e: "🐱", n: "Reading Kitten", d: "Finish 1.1 and 1.2", ok: () => both("r11", "r12") },
  { e: "😺", n: "Writing Cat", d: "Finish 2.1 and 2.2", ok: () => both("w21", "w22") },
  { e: "🕵️", n: "AO Detective", d: "Finish 3.1 and 3.2", ok: () => both("a31", "a32") },
  { e: "🗝️", n: "Command Keeper", d: "Finish 4.1", ok: () => isDone("c41") },
  { e: "🌟", n: "Halfway Hero", d: "Reach 50% progress", ok: () => pct() >= 50 },
  { e: "👑", n: "Cat Champion", d: "Finish every topic", ok: () => pct() === 100 }
];
const unlocked = () => BADGES.filter(b => b.ok()).length;

function doneCard(i) {
  const id = pages[i].id, d = isDone(id);
  return `<div class="card finish" style="--c:#bfeedd"><h3>${d ? "You finished this topic!" : "Finished reading this topic?"}</h3><p>${d ? "Great job, little scholar! Your paw print is saved. 🐾" : "Tap the button to save it to your progress and earn badges."}</p><button class="donebtn ${d ? "isdone" : ""}" id="doneBtn">${d ? "✅ Done (tap to undo)" : "🐾 I finished this topic!"}</button></div>`;
}
function wireDone(i) {
  const b = $("doneBtn"); if (!b) return;
  b.onclick = () => {
    const id = pages[i].id, before = unlocked();
    if (isDone(id)) delete done[id]; else done[id] = 1;
    save();
    const gained = unlocked() - before;
    render(i, 1, true);
    if (gained > 0) toast("🎉 New badge unlocked!");
    else if (isDone(id)) toast("🐾 Topic saved!");
  };
}
function toast(t) {
  const d = document.createElement("div"); d.className = "toast"; d.textContent = t;
  document.body.appendChild(d); setTimeout(() => d.remove(), 2600);
}
function achHTML() {
  const p = pct(), u = unlocked();
  let o = `<div class="hero" style="background:var(--lemon)">${cat("#fff")}<div><h2>🏆 My Achievements</h2><p>See what you have covered so far and the badges you have earned.</p></div></div>`;
  o += `<div class="card" style="--c:#ffb6c9"><h3>Overall progress</h3><div class="bar big"><span style="width:${p}%"></span></div><p><b>${p}%</b> complete • ${doneCount()} of ${flat.length} topics • ${u} of ${BADGES.length} badges</p>${p === 100 ? "<div class='tip'>You covered everything! Purr-fect! 🎓</div>" : ""}</div>`;
  o += `<div class="card" style="--c:#bfe3ff"><h3>What you covered</h3><ul class="chk">${flat.map((f, k) => `<li class="${isDone(f.id) ? "yes" : ""}"><a href="#" data-go="${k + 1}">${isDone(f.id) ? "✅" : "⬜"} ${f.e} ${f.t}</a></li>`).join("")}</ul></div>`;
  o += `<div class="card" style="--c:#dccbff"><h3>Badges</h3><div class="badges">${BADGES.map(b => { const k = b.ok(); return `<div class="badge ${k ? "on" : "off"}"><div class="bi">${k ? b.e : "🔒"}</div><b>${b.n}</b><small>${b.d}</small></div>`; }).join("")}</div></div>`;
  o += `<div class="card" style="--c:#fff2a8"><button class="donebtn" id="resetBtn" style="background:#ffd0d0">🧹 Reset my progress</button></div>`;
  return o;
}
function paint() {
  document.querySelectorAll(".nav-item").forEach(b => {
    const f = pages[+b.dataset.i];
    if (f && f.id !== "home" && f.id !== "ach") b.classList.toggle("tick", isDone(f.id));
  });
  const m = $("mini"); if (m) m.innerHTML = `<div class="bar"><span style="width:${pct()}%"></span></div><small>🐾 ${doneCount()}/${flat.length} topics • ${pct()}%</small>`;
}
const $ = id => document.getElementById(id);
let cur = 0;

$("brandCat").innerHTML = cat();

// build the sidebar
let html = `<button class="nav-item" data-i="0">🏠 Home</button>`;
let n = 1;
GROUPS.forEach(g => {
  html += `<div class="grp">${g.g}</div>`;
  g.items.forEach(it => { html += `<button class="nav-item" data-i="${n++}">${it.e} ${it.t}</button>`; });
});
html += `<div class="grp">🏆 My Progress</div><button class="nav-item" data-i="${n}">🏆 Achievements</button>`;
$("nav").innerHTML = html;
document.querySelector(".brand").insertAdjacentHTML("beforeend", `<div id="mini"></div>`);

function render(i, dir, keep) {
  cur = i;
  const p = pages[i], el = $("page");
  let out;
  if (i === 0) {
    out = `<div class="hero" style="background:var(--peach)">${cat("#fff")}<div><h2>Welcome to Meow English! 🐾</h2><p>Cambridge O Level English Language (1123) • 2027 &amp; 2028 syllabus. Pick a topic on the left, or use the arrows to slide through the pages.</p></div></div>`;
    out += `<div class="card" style="--c:#bfe3ff"><h3>Pick a topic</h3>${L(flat.map((f, k) => `<a href="#" data-go="${k + 1}">${f.e} ${f.t}</a> – ${f.sub}`))}</div>`;
    out += `<div class="card" style="--c:#bfeedd"><h3>How to use</h3>${L(["Tap the 🐾 button (phone) or “hide” (computer) to slide the menu away", "Use the ⬅ ➡ buttons or your keyboard arrow keys", "Open the “Peek at the answers” boxes after trying the practice questions"])}</div>`;
  } else if (i === pages.length - 1) {
    out = achHTML();
  } else {
    out = `<div class="hero" style="background:${p.col}">${cat()}<div><h2>${p.e} ${p.t}</h2><p>${p.sub}</p></div></div>`;
    p.c.forEach((c, k) => { out += `<section class="card" style="--c:${p.col};animation-delay:${k * 60}ms"><h3>${c[0]}</h3>${c[1]}</section>`; });
    out += doneCard(i);
  }
  el.innerHTML = out;
  wireDone(i);
  if (i === pages.length - 1 && $("resetBtn")) $("resetBtn").onclick = () => { if (confirm("Reset all progress?")) { done = {}; save(); render(i, 1); } };
  el.className = dir < 0 ? "left" : "";
  el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
  document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("on", +b.dataset.i === i));
  paint();
  $("prev").disabled = i === 0;
  $("next").disabled = i === pages.length - 1;
  $("count").textContent = `🐱 ${i + 1} / ${pages.length}`;
  document.title = `${p.t} – Meow English`;
  if (!keep) window.scrollTo({ top: 0, behavior: "smooth" });
  document.body.classList.remove("open");
}
const go = i => { if (i >= 0 && i < pages.length && i !== cur) render(i, i < cur ? -1 : 1); };

$("nav").addEventListener("click", e => { const b = e.target.closest(".nav-item"); if (b) go(+b.dataset.i); });
$("page").addEventListener("click", e => { const a = e.target.closest("[data-go]"); if (a) { e.preventDefault(); go(+a.dataset.go); } });
$("prev").onclick = () => go(cur - 1);
$("next").onclick = () => go(cur + 1);
$("collapseBtn").onclick = () => document.body.classList.add("closed");
$("openBtn").onclick = () => document.body.classList.remove("closed");
$("menuBtn").onclick = () => document.body.classList.toggle("open");
$("overlay").onclick = () => document.body.classList.remove("open");
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") go(cur + 1);
  if (e.key === "ArrowLeft") go(cur - 1);
});
render(0, 1);
