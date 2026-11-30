/* ---------- helpers ---------- */
const cat = (f = "#ffd8b5") => `<svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg"><path d="M14 36 L20 6 L44 22Z M86 36 L80 6 L56 22Z" fill="${f}" stroke="#4a3b4f" stroke-width="3" stroke-linejoin="round"/><path d="M20 14 L26 24 L17 28Z M80 14 L74 24 L83 28Z" fill="#ffb6c9"/><ellipse cx="50" cy="52" rx="40" ry="33" fill="${f}" stroke="#4a3b4f" stroke-width="3"/><ellipse cx="34" cy="48" rx="5" ry="7" fill="#4a3b4f"/><ellipse cx="66" cy="48" rx="5" ry="7" fill="#4a3b4f"/><circle cx="36" cy="45" r="2" fill="#fff"/><circle cx="68" cy="45" r="2" fill="#fff"/><circle cx="24" cy="62" r="6" fill="#ff9db8" opacity=".7"/><circle cx="76" cy="62" r="6" fill="#ff9db8" opacity=".7"/><path d="M46 58 L54 58 L50 63Z" fill="#ff7ea5"/><path d="M50 63 Q44 70 38 65 M50 63 Q56 70 62 65" stroke="#4a3b4f" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M4 54 L22 57 M4 64 L22 62 M96 54 L78 57 M96 64 L78 62" stroke="#4a3b4f" stroke-width="2" stroke-linecap="round"/></svg>`;
const L = a => "<ul>" + a.map(x => `<li>${x}</li>`).join("") + "</ul>";
const TB = (h, r) => `<div class="tbl"><table><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr>${r.map(x => `<tr>${x.map(y => `<td>${y}</td>`).join("")}</tr>`).join("")}</table></div>`;
const tip = t => `<div class="tip">${t}</div>`;
const warn = t => `<div class="warn">${t}</div>`;
const chips = (a, c) => `<div class="chips">${a.map(x => `<span class="chip" style="--c:${c}">${x}</span>`).join("")}</div>`;

const note=(l,t)=>`<div class="note"><b>${l}</b> ${t}</div>`;
const caut=(l,t)=>`<div class="caut"><b>${l}</b> ${t}</div>`;
