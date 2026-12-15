/* Hymnal: browse Latin hymns with line-by-line English and hear them read aloud.
   Data: window.HYMNS (hymnal/hymns*.js). Uses esc/inline/renderNav/italianVoice/latinForTTS from the app. */
window.HYMNS = window.HYMNS || [];
const HYMN_CATS = ["The Mass", "The Holy Eucharist", "Our Lady", "The Holy Spirit", "Advent & Christmas",
  "Lent & Holy Week", "Easter", "Praise & Thanksgiving", "Night Prayer & the Faithful Departed"];
const HY = { queue: [], i: 0, playing: false, rate: +localStorage.getItem("latinCourse.hymnRate") || 0.85, showEn: localStorage.getItem("latinCourse.hymnEn") !== "0" };

function hyNorm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function renderHymnal() {
  const q = HY.q || "";
  let h = `<h2>Hymnal</h2><div class="lede">The Church's great Latin hymns and chants, with a line-by-line English translation. Tap ▶ to hear any line, verse or whole hymn read aloud.</div>
  <div class="toolbar"><input id="hy-q" type="search" placeholder="Search a title, word or season…" value="${esc(q)}" style="flex:1;min-width:200px;font:inherit;font-size:16px;padding:7px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink)"></div>
  <div id="hy-list"></div>
  <p class="small muted" style="margin-top:24px">The English is a literal translation made for this course, to show what each Latin line says; a few prayers use older public-domain wording. It is not meant to be sung. Latin texts follow the Church's liturgical books; where hymnals differ, the notes say so.</p>`;
  document.getElementById("main").innerHTML = h;
  const box = document.getElementById("hy-q");
  box.oninput = () => { HY.q = box.value; hyList(); };
  hyList();
}
function hyList() {
  const q = hyNorm((HY.q || "").trim());
  const match = x => !q || hyNorm([x.title, x.english, x.when, x.cat, x.parts.map(p => p.t.map(l => l.join(" ")).join(" ")).join(" ")].join(" ")).includes(q);
  let h = "", any = false;
  for (const c of HYMN_CATS) {
    const list = HYMNS.filter(x => x.cat === c && match(x));
    if (!list.length) continue; any = true;
    h += `<h3>${c}</h3><div class="hylist">` + list.map(x => `<a class="hyrow" href="#hymn/${x.id}"><span class="hyt">${esc(x.title)}</span><span class="hye">${esc(x.english)}</span></a>`).join("") + `</div>`;
  }
  if (!any) h = `<p class="muted">No hymn matches “${esc(HY.q.trim())}”.</p>`;
  document.getElementById("hy-list").innerHTML = h;
}
function renderHymn(id) {
  const x = HYMNS.find(y => y.id === id);
  if (!x) { location.hash = "#hymnal"; return; }
  hyStop();
  let h = `<p class="small"><a href="#hymnal">← Hymnal</a></p><h2>${esc(x.title)}</h2><div class="lede">${esc(x.english)}</div>`;
  const info = [x.when && `<b>When:</b> ${inline(esc(x.when))}`, x.author && `<b>Author:</b> ${inline(esc(x.author))}`, x.source && `<b>Text:</b> ${inline(esc(x.source))}`].filter(Boolean);
  if (info.length) h += `<p class="small">${info.join(" · ")}</p>`;
  h += `<div class="toolbar hybar"><button class="btn pri" id="hy-all">▶ Play whole hymn</button><button class="btn" id="hy-stop">■ Stop</button>
    <label class="small">Speed <select id="hy-rate" style="font-size:16px"><option value="0.6">slow</option><option value="0.85">normal</option><option value="1">quick</option></select></label>
    <label class="small"><input type="checkbox" id="hy-en" ${HY.showEn ? "checked" : ""}> English</label></div>`;
  x.parts.forEach((p, pi) => {
    h += `<div class="card hypart"><div class="hyhead"><button class="spk hyspk" data-hyp="${pi}" title="Play this verse">▶</button><b>${esc(p.l)}</b></div><table class="hytab ${HY.showEn ? "" : "noen"}">`;
    p.t.forEach((ln, li) => {
      h += `<tr id="hyl-${pi}-${li}"><td class="hyb"><button class="spk hyspk" data-hyl="${pi}-${li}" title="Play this line">▶</button></td><td class="hyla">${inline(esc(ln[0]))}</td><td class="hyen">${inline(esc(ln[1] || ""))}</td></tr>`;
    });
    h += `</table></div>`;
  });
  if (x.notes) h += `<h3>Notes</h3><div class="small">${md(x.notes)}</div>`;
  h += `<p class="small muted" style="margin-top:18px">The voice is your device's own Italian voice, which reads Latin close to Church pronunciation. It speaks the words; it does not sing the melody. On iPhone, turn the silent switch off to hear it.</p>`;
  document.getElementById("main").innerHTML = h;
  const lines = [];
  x.parts.forEach((p, pi) => p.t.forEach((ln, li) => lines.push({ text: ln[0], row: `hyl-${pi}-${li}`, pi })));
  document.getElementById("hy-all").onclick = () => hyPlay(lines);
  document.getElementById("hy-stop").onclick = hyStop;
  const rate = document.getElementById("hy-rate"); rate.value = String(HY.rate);
  if (!rate.value) rate.value = "0.85";
  rate.onchange = () => { HY.rate = +rate.value; localStorage.setItem("latinCourse.hymnRate", rate.value); };
  document.getElementById("hy-en").onchange = e => { HY.showEn = e.target.checked; localStorage.setItem("latinCourse.hymnEn", HY.showEn ? "1" : "0"); document.querySelectorAll(".hytab").forEach(t => t.classList.toggle("noen", !HY.showEn)); };
  document.querySelectorAll("[data-hyp]").forEach(b => b.onclick = () => hyPlay(lines.filter(l => l.pi === +b.dataset.hyp)));
  document.querySelectorAll("[data-hyl]").forEach(b => b.onclick = () => hyPlay(lines.filter(l => l.row === "hyl-" + b.dataset.hyl)));
}

function hyMark(row) {
  document.querySelectorAll(".hytab tr.on").forEach(r => r.classList.remove("on"));
  const r = row && document.getElementById(row);
  if (r) { r.classList.add("on"); const b = r.getBoundingClientRect(); if (b.top < 60 || b.bottom > innerHeight - 20) r.scrollIntoView({ block: "center", behavior: "smooth" }); }
}
function hyStop() {
  HY.gen = (HY.gen || 0) + 1; HY.playing = false; HY.queue = [];
  clearTimeout(HY.watch); clearTimeout(HY.gap);
  if (window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
  hyMark(null);
}
function hyPlay(list) {
  const S = window.speechSynthesis;
  if (!S) { alert("Speech is not available in this browser."); return; }
  hyStop(); if (!voices.length) loadVoices();
  HY.queue = list.slice(); HY.i = 0; HY.playing = true; hyNext();
}
function hyNext(plain) {
  if (!HY.playing) return;
  if (HY.i >= HY.queue.length) { HY.playing = false; hyMark(null); return; }
  const g = HY.gen, item = HY.queue[HY.i], S = window.speechSynthesis;
  hyMark(item.row);
  const u = new SpeechSynthesisUtterance(latinForTTS(String(item.text).replace(/[*_]/g, "")));
  const v = plain ? null : italianVoice();
  if (v) u.voice = v; u.lang = v ? v.lang : "it-IT"; u.rate = HY.rate;
  let started = false, done = false;
  const live = () => g === HY.gen && HY.playing && !done;
  const next = () => { if (!live()) return; done = true; clearTimeout(HY.watch); HY.i++; HY.gap = setTimeout(() => { if (g === HY.gen) hyNext(); }, 250); };
  const fail = () => {
    if (!live()) return; done = true;
    if (!plain) { S.cancel(); hyNext(true); return; }
    hyStop();
    if (!HY.warned) { HY.warned = true; alert("No sound came out. Check that your volume is up" + (IS_MOBILE ? " and, on iPhone, that the silent switch is off" : "") + ", then try again."); }
  };
  u.onstart = () => { started = true; };
  u.onend = () => { if (started || S.speaking === false) next(); };
  u.onerror = e => { if (/interrupted|canceled/.test((e && e.error) || "")) return; if (!started) fail(); else next(); };
  HY.current = u; S.speak(u);
  clearTimeout(HY.watch);
  HY.watch = setTimeout(() => { if (!started && !S.speaking) fail(); }, 2500);
}