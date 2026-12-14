/* ================= Speak & compare =================
   Record yourself, then overlay your voice on a model reading:
   loudness (stress), pitch (melody) and timing, aligned with dynamic time warping. */
"use strict";
const SP = { ctx: null, rec: null, stream: null, timer: null, raf: 0, cur: null, attempt: null, model: null, loaded: {}, urls: [], player: null, meterCtx: null };
// Decoding only: an offline context holds no sound output open, and decodes straight to 16 kHz for analysis.
function spCtx() { if (!SP.ctx) SP.ctx = new OfflineAudioContext(1, 1, 16000); return SP.ctx; }

/* ---------- storage for your own model recordings (IndexedDB) ---------- */
const IDB = {
  db: null,
  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((res, rej) => {
      const r = indexedDB.open("latinCourseAudio", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("models");
      r.onsuccess = () => { this.db = r.result; res(this.db); };
      r.onerror = () => rej(r.error);
    });
  },
  async req(mode, fn) {
    const db = await this.open();
    return new Promise((res, rej) => { const t = db.transaction("models", mode); const q = fn(t.objectStore("models")); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); });
  },
  get(k) { return this.req("readonly", s => s.get(k)); },
  put(k, v) { return this.req("readwrite", s => s.put(v, k)); },
  del(k) { return this.req("readwrite", s => s.delete(k)); },
  keys() { return this.req("readonly", s => s.getAllKeys()); }
};

/* ---------- model audio: your recording > generated computer voice ---------- */
function loadUnitAudio(n, level) {
  const src = audioFile(level || LVL, n);
  if (SP.loaded[src]) return SP.loaded[src];
  SP.loaded[src] = new Promise(res => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => res(true); s.onerror = () => res(false);
    document.head.appendChild(s);
  });
  return SP.loaded[src];
}
function b64Blob(b64, type) { const bin = atob(b64); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], { type }); }
async function getModel(item) {
  let mine = null; try { mine = await IDB.get("model:" + item.key); } catch (e) { /* storage unavailable */ }
  if (mine && mine.blob) return { source: "mine", blob: mine.blob, name: mine.name };
  let bv = null; try { bv = await IDB.get("bvoice:" + item.key); } catch (e) { }
  if (bv && bv.blob) return { source: "browser", blob: bv.blob, name: bv.name };
  await loadUnitAudio(item.unit, item.level);
  const b64 = (window.MODEL_AUDIO || {})[item.key];
  if (b64) return { source: "computer", blob: b64Blob(b64, "audio/wav") };
  return null;
}
function trackUrl(blob) { const u = URL.createObjectURL(blob); SP.urls.push(u); return u; }

/* ---------- signal analysis ---------- */
const SR = 16000, WIN = 400, HOP = 160, NFFT = 512, NMEL = 24;
const HANN = Float32Array.from({ length: WIN }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (WIN - 1)));
const MELF = (() => {
  const h2m = h => 2595 * Math.log10(1 + h / 700), m2h = m => 700 * (10 ** (m / 2595) - 1);
  const lo = h2m(80), hi = h2m(7600), pts = [];
  for (let i = 0; i < NMEL + 2; i++) pts.push(Math.floor((NFFT + 1) * m2h(lo + (hi - lo) * i / (NMEL + 1)) / SR));
  const f = [];
  for (let m = 1; m <= NMEL; m++) {
    const a = pts[m - 1], b = pts[m], c = pts[m + 1], w = [];
    for (let k = a; k < c; k++) w.push([k, k < b ? (k - a) / ((b - a) || 1) : (c - k) / ((c - b) || 1)]);
    f.push(w);
  }
  return f;
})();
function fftPow(frame) {
  const n = NFFT, re = Float64Array.from(frame), im = new Float64Array(n);
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { const t = re[i]; re[i] = re[j]; re[j] = t; } }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const a = i + k, b = a + len / 2, tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
        const ncr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = ncr;
      }
    }
  }
  const p = new Float64Array(n / 2 + 1); for (let k = 0; k <= n / 2; k++) p[k] = re[k] * re[k] + im[k] * im[k]; return p;
}
function toMono16k(buf) {
  const ch = buf.numberOfChannels, n = buf.length, src = new Float32Array(n);
  for (let c = 0; c < ch; c++) { const d = buf.getChannelData(c); for (let i = 0; i < n; i++) src[i] += d[i] / ch; }
  const ratio = buf.sampleRate / SR; if (Math.abs(ratio - 1) < 1e-6) return src;
  const out = new Float32Array(Math.floor(n / ratio)), half = Math.max(0, Math.floor(ratio / 2));
  for (let i = 0; i < out.length; i++) {
    const c = Math.floor(i * ratio); let s = 0, k = 0;
    for (let j = Math.max(0, c - half); j <= Math.min(n - 1, c + half); j++) { s += src[j]; k++; }
    out[i] = k ? s / k : 0;
  }
  return out;
}
function pitchAt(x, center) {
  const L = 400, start = center - 320, minLag = 40, maxLag = 229;
  if (start < 0 || start + L + maxLag >= x.length) return 0;
  let best = 0, bestLag = 0;
  for (let lag = minLag; lag <= maxLag; lag++) {
    let xy = 0, xx = 0, yy = 0;
    for (let i = 0; i < L; i++) { const a = x[start + i], b = x[start + i + lag]; xy += a * b; xx += a * a; yy += b * b; }
    const r = xy / (Math.sqrt(xx * yy) + 1e-12);
    if (r > best) { best = r; bestLag = lag; }
  }
  return best > 0.55 ? SR / bestLag : 0;
}
function analyze(buf) {
  const x = toMono16k(buf);
  const nF = Math.max(0, Math.floor((x.length - WIN) / HOP) + 1);
  if (nF < 10) throw new Error("too short");
  const e = new Float32Array(nF), mel = [], frame = new Float32Array(NFFT);
  for (let f = 0; f < nF; f++) {
    const off = f * HOP; let s = 0; frame.fill(0);
    for (let i = 0; i < WIN; i++) { const v = x[off + i]; s += v * v; frame[i] = v * HANN[i]; }
    e[f] = 10 * Math.log10(s / WIN + 1e-10);
    const pw = fftPow(frame), m = new Float32Array(NMEL);
    for (let b = 0; b < NMEL; b++) { let t = 0; for (const [k, w] of MELF[b]) t += pw[k] * w; m[b] = Math.log(t + 1e-10); }
    mel.push(m);
  }
  let maxE = -Infinity; for (const v of e) if (v > maxE) maxE = v;
  if (maxE < -60) throw new Error("silent");
  const thr = maxE - 35; let a = 0, b = nF - 1;
  while (a < nF && e[a] < thr) a++; while (b > a && e[b] < thr) b--;
  a = Math.max(0, a - 3); b = Math.min(nF - 1, b + 3);
  const n = b - a + 1; if (n < 10) throw new Error("too short");
  const E = e.slice(a, b + 1), M = mel.slice(a, b + 1), F = new Float32Array(n);
  for (let i = 0; i < n; i++) if (E[i] > maxE - 30) F[i] = pitchAt(x, (a + i) * HOP + WIN / 2);
  // alignment features: floored log-mel -> cepstrum c1..c12 -> per-utterance mean/variance normalization (less speaker-dependent)
  let gmax = -Infinity; M.forEach(m => m.forEach(v => { if (v > gmax) gmax = v; }));
  const NC = 12, C = M.map(m => { const c = new Float32Array(NC); for (let k = 1; k <= NC; k++) { let s = 0; for (let b = 0; b < NMEL; b++) s += Math.max(m[b], gmax - 8) * Math.cos(Math.PI * k * (b + 0.5) / NMEL); c[k - 1] = s; } return c; });
  const mu = new Float32Array(NC), sd = new Float32Array(NC);
  C.forEach(c => c.forEach((v, k) => mu[k] += v / n)); C.forEach(c => c.forEach((v, k) => sd[k] += (v - mu[k]) ** 2 / n));
  C.forEach(c => { for (let k = 0; k < NC; k++) c[k] = (c[k] - mu[k]) / (Math.sqrt(sd[k]) + 1e-6); });
  return { e: E, mel: C, f0: F, maxE, dur: n * HOP / SR };
}
function dist(p, q) { let s = 0; for (let k = 0; k < p.length; k++) { const d = p[k] - q[k]; s += d * d; } return Math.sqrt(s / p.length); }
function dtw(A, B) {
  const N = A.length, M = B.length, W = M + 1, D = new Float32Array((N + 1) * W).fill(Infinity), dir = new Uint8Array((N + 1) * W);
  const band = Math.floor(0.3 * Math.max(N, M)) + 10; D[0] = 0;
  for (let i = 1; i <= N; i++) {
    const jc = Math.round(i * M / N), j0 = Math.max(1, jc - band), j1 = Math.min(M, jc + band);
    for (let j = j0; j <= j1; j++) {
      const c = dist(A[i - 1], B[j - 1]), d1 = D[(i - 1) * W + j - 1], d2 = D[(i - 1) * W + j] + 0.3, d3 = D[i * W + j - 1] + 0.3;
      let m = d1, k = 0; if (d2 < m) { m = d2; k = 1; } if (d3 < m) { m = d3; k = 2; }
      D[i * W + j] = m + c; dir[i * W + j] = k;
    }
  }
  if (!isFinite(D[N * W + M])) { const p = []; for (let i = 0; i < N; i++) p.push([i, Math.min(M - 1, Math.round(i * M / N))]); return p; }
  const path = []; let i = N, j = M;
  while (i > 0 && j > 0) { path.push([i - 1, j - 1]); const k = dir[i * W + j]; if (k === 0) { i--; j--; } else if (k === 1) i--; else j--; }
  return path.reverse();
}
function pearson(a, b) {
  const n = a.length; if (n < 5) return null; let ma = 0, mb = 0; for (let i = 0; i < n; i++) { ma += a[i]; mb += b[i]; } ma /= n; mb /= n;
  let sab = 0, saa = 0, sbb = 0; for (let i = 0; i < n; i++) { const x = a[i] - ma, y = b[i] - mb; sab += x * y; saa += x * x; sbb += y * y; }
  return saa && sbb ? sab / Math.sqrt(saa * sbb) : null;
}
function median(arr) { const s = arr.slice().sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; }
const clamp01 = v => Math.max(0, Math.min(1, v));
function syllables(w) { return Math.max(1, (w.toLowerCase().replace(/ae|oe|au|æ|œ|ǽ/g, "a").match(/[aeiouyáéíóúàèìòù]+/g) || []).length); }
function wordSpans(text, n) {
  const words = text.replace(/[.,;:!?"“”()\[\]…]/g, " ").split(/\s+/).filter(w => /[a-zà-ÿ]/i.test(w));
  const wts = words.map(syllables), tot = wts.reduce((a, b) => a + b, 0) || 1; let acc = 0;
  return words.map((w, i) => { const a = acc / tot * n; acc += wts[i]; return { w, a: Math.floor(a), b: Math.floor(acc / tot * n) - 1 }; });
}
function compareVoices(Mo, Us, text) {
  const path = dtw(Mo.mel, Us.mel), N = Mo.e.length, Mu = Us.e.length;
  const sumE = new Float32Array(N), cnt = new Float32Array(N), sumF = new Float32Array(N), cntF = new Float32Array(N);
  let dev = 0;
  for (const [i, j] of path) {
    cnt[i]++; sumE[i] += Us.e[j];
    if (Us.f0[j]) { sumF[i] += Us.f0[j]; cntF[i]++; }
    dev += Math.abs(i / N - j / Mu);
  }
  dev /= path.length;
  const nrm = (v, mx) => clamp01((v - mx + 40) / 40);
  const mE = Array.from(Mo.e, v => nrm(v, Mo.maxE)), uE = Array.from(sumE, (s, i) => nrm(s / (cnt[i] || 1), Us.maxE));
  const mMed = median(Array.from(Mo.f0).filter(Boolean)), uMed = median(Array.from(Us.f0).filter(Boolean));
  const st = (f, med) => f && med ? 12 * Math.log2(f / med) : NaN;
  const mF = Array.from(Mo.f0, f => st(f, mMed)), uF = Array.from(sumF, (s, i) => cntF[i] ? st(s / cntF[i], uMed) : NaN);
  const pa = [], pb = []; for (let i = 0; i < N; i++) if (isFinite(mF[i]) && isFinite(uF[i])) { pa.push(mF[i]); pb.push(uF[i]); }
  const loud = pearson(mE, uE), mel = pa.length >= 20 ? pearson(pa, pb) : null;
  // "most different" = where your stress (loudness) and melody depart most from the model
  const local = mE.map((v, i) => Math.abs(v - uE[i]) + (isFinite(mF[i]) && isFinite(uF[i]) ? Math.min(1, Math.abs(mF[i] - uF[i]) / 6) * 0.6 : 0)), sm = local.map((_, i) => { let s = 0, k = 0; for (let j = Math.max(0, i - 7); j <= Math.min(N - 1, i + 7); j++) { s += local[j]; k++; } return s / k; });
  const mu = sm.reduce((a, b) => a + b, 0) / N, sd = Math.sqrt(sm.reduce((a, b) => a + (b - mu) ** 2, 0) / N), thr = mu + 0.75 * sd;
  let regions = []; for (let i = 0; i < N;) { if (sm[i] > thr) { let j = i; let s = 0; while (j < N && sm[j] > thr) { s += sm[j]; j++; } if (j - i >= 12) regions.push({ a: i, b: j - 1, s }); i = j; } else i++; }
  regions = regions.sort((x, y) => y.s - x.s).slice(0, 3).sort((x, y) => x.a - y.a);
  const words = wordSpans(text, N);
  const hard = []; regions.forEach(r => words.forEach(w => { if (w.b >= r.a && w.a <= r.b && !hard.includes(w.w)) hard.push(w.w); }));
  const scores = {
    loud: loud == null ? null : Math.round(clamp01(loud) * 100),
    mel: mel == null ? null : Math.round(clamp01(mel) * 100),
    rhythm: Math.round(clamp01(1 - dev * 6) * 100)
  };
  const tempo = Us.dur / Mo.dur, mismatch = tempo < 0.45 || tempo > 2.2 || (scores.rhythm < 20 && (scores.loud || 0) < 50);
  const parts = [scores.loud, scores.mel, scores.rhythm].filter(v => v != null);
  scores.overall = Math.round(parts.reduce((a, b) => a + b, 0) / parts.length);
  if (mismatch) scores.overall = Math.min(scores.overall, 30);
  return { scores, tempo, mismatch, mE, uE, mF, uF, regions, words, hard };
}

/* ---------- chart ---------- */
function drawCompare(cv, R) {
  const css = getComputedStyle(document.body), col = v => css.getPropertyValue(v).trim();
  const cM = col("--gold") || "#9a6f0a", cU = col("--accent") || "#8a1c1c", ink = col("--muted") || "#666", ln = col("--line") || "#ddd";
  const dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 700, H = 290; cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + "px";
  const g = cv.getContext("2d"); g.scale(dpr, dpr); g.clearRect(0, 0, W, H);
  const L = 74, Rp = 10, n = R.mE.length, X = i => L + (W - L - Rp) * i / Math.max(1, n - 1);
  const T1 = 26, H1 = 95, T2 = 148, H2 = 95;
  g.fillStyle = "rgba(200,60,50,.13)"; R.regions.forEach(r => g.fillRect(X(r.a), T1 - 6, X(r.b) - X(r.a), T2 + H2 - T1 + 12));
  g.strokeStyle = ln; g.lineWidth = 1; [[T1, H1], [T2, H2]].forEach(([t, h]) => g.strokeRect(L, t, W - L - Rp, h));
  g.beginPath(); g.moveTo(L, T2 + H2 / 2); g.lineTo(W - Rp, T2 + H2 / 2); g.setLineDash([3, 4]); g.stroke(); g.setLineDash([]);
  g.fillStyle = ink; g.font = "12px Georgia, serif";
  g.fillText("Loudness", 6, T1 + 14); g.fillText("(stress)", 6, T1 + 29); g.fillText("Pitch", 6, T2 + 14); g.fillText("(melody)", 6, T2 + 29);
  const plot = (arr, color, top, h, lo, hi, w) => {
    g.strokeStyle = color; g.lineWidth = w; g.beginPath(); let pen = false;
    arr.forEach((v, i) => { if (!isFinite(v)) { pen = false; return; } const y = top + h - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * h; if (pen) g.lineTo(X(i), y); else { g.moveTo(X(i), y); pen = true; } });
    g.stroke();
  };
  plot(R.mE, cM, T1, H1, 0, 1, 2.5); plot(R.uE, cU, T1, H1, 0, 1, 1.8);
  plot(R.mF, cM, T2, H2, -9, 9, 2.5); plot(R.uF, cU, T2, H2, -9, 9, 1.8);
  let lastEnd = -1; g.fillStyle = ink;
  R.words.forEach(w => { const x = (X(w.a) + X(Math.max(w.a, w.b))) / 2, tw = g.measureText(w.w).width; if (x - tw / 2 > lastEnd + 4) { g.fillText(w.w, x - tw / 2, H - 8); lastEnd = x + tw / 2; } });
  g.fillStyle = cM; g.fillRect(L, 6, 18, 4); g.fillStyle = ink; g.fillText("model", L + 24, 12);
  g.fillStyle = cU; g.fillRect(L + 80, 6, 18, 4); g.fillStyle = ink; g.fillText("you", L + 104, 12);
  g.fillStyle = "rgba(200,60,50,.25)"; g.fillRect(L + 150, 3, 18, 10); g.fillStyle = ink; g.fillText("most different", L + 174, 12);
}

/* ---------- pronunciation checklist ---------- */
function checklist(text) {
  const t = text.toLowerCase(), out = [];
  if (/c(?=[eiyéíæœǽ])|cae|coe/.test(t)) out.push("**c** before e, i, ae, oe = **ch** (*church*)");
  if (/ch/.test(t)) out.push("**ch** = **k** (*Christus*)");
  if (/g(?=[eiyéíæœǽ])|gae/.test(t)) out.push("**g** before e, i = **j** (*Regina*)");
  if (/gn/.test(t)) out.push("**gn** = **ny** (*Agnus*)");
  if (/ae|oe|æ|œ|ǽ/.test(t)) out.push("**ae / oe** = one sound, **eh**");
  if (/[^stx]ti(?=[aeiouáéíóú])/.test(t)) out.push("**ti** + vowel = **tsee** (*gratia*)");
  if (/sc(?=[eiéí])/.test(t)) out.push("**sc** before e, i = **sh**");
  if (/xc(?=[eiéí])/.test(t)) out.push("**xc** before e, i = **ksh** (*excelsis*)");
  if (/qu/.test(t)) out.push("**qu** = **kw**");
  if (/\bmihi\b|\bnihil\b/.test(t)) out.push("*mihi, nihil*: **h = k**");
  else if (/h/.test(t.replace(/ch|th|ph/g, ""))) out.push("**h** is silent");
  if (/\bi(?=[aeiouáéíóú])|j/.test(t)) out.push("**i/j** before a vowel at the start = **y** (*Iesus*)");
  out.push("Pure vowels: AH, EH, EE, AW, OO, never sliding");
  if (/[áéíóúǽ]/.test(t)) out.push("Lean on the syllables with an **accent mark**");
  return out;
}

/* ---------- recording ---------- */
function spStop() {
  clearTimeout(SP.timer); cancelAnimationFrame(SP.raf); if (typeof spStopPlayback === "function" && !(SP.rec && SP.rec.state === "recording")) spStopPlayback();
  if (SP.rec && SP.rec.state === "recording") SP.rec.stop();
}
async function spRecord(asModel) {
  const st = document.getElementById("sp-status");
  if (SP.rec && SP.rec.state === "recording") { spStop(); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { st.textContent = "This browser can't record audio. Use Chrome or Edge."; return; }
  let stream;
  spStopPlayback();
  // Raw capture: with echo cancellation on, Chrome and Windows treat the page as a "call", which
  // processes and turns down other sound (the model playback). Raw is also a truer recording of your voice.
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
  catch (e) { st.innerHTML = "The microphone is blocked or missing. Allow microphone access for this page (the icon at the right of the address bar), then try again."; return; }
  SP.stream = stream; const chunks = []; const rec = new MediaRecorder(stream); SP.rec = rec;
  const btn = document.getElementById(asModel ? "sp-recmodel" : "sp-rec"); const label = btn.textContent;
  btn.textContent = "■ Stop"; btn.classList.add("recording");
  const meter = document.getElementById("sp-meter"); meter.classList.remove("hidden");
  const ac = new (window.AudioContext || window.webkitAudioContext)(); SP.meterCtx = ac;
  const an = ac.createAnalyser(); an.fftSize = 1024; const srcNode = ac.createMediaStreamSource(stream); srcNode.connect(an); const buf = new Float32Array(an.fftSize);
  const tick = () => { an.getFloatTimeDomainData(buf); let s = 0; for (const v of buf) s += v * v; meter.firstElementChild.style.width = Math.min(100, Math.sqrt(s / buf.length) * 400) + "%"; SP.raf = requestAnimationFrame(tick); }; tick();
  st.textContent = asModel ? "Recording the model… click Stop when finished." : "Recording… speak now, then click Stop.";
  rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  rec.onstop = async () => {
    stream.getTracks().forEach(t => t.stop()); cancelAnimationFrame(SP.raf); meter.classList.add("hidden");
    try { srcNode.disconnect(); ac.close(); } catch (e) { } SP.meterCtx = null; SP.stream = null;
    btn.textContent = label; btn.classList.remove("recording");
    const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
    if (asModel) { await IDB.put("model:" + SP.cur.key, { blob, name: "recorded " + new Date().toLocaleDateString(), date: Date.now() }); st.textContent = "Model saved for this item."; await spRefreshModel(); }
    else { SP.attempt = { blob, url: trackUrl(blob) }; document.getElementById("sp-me").disabled = false; await spAnalyzeAttempt(); }
  };
  rec.start();
  const maxS = SP.model && SP.model.an ? Math.min(60, SP.model.an.dur * 2.5 + 4) : 30;
  SP.timer = setTimeout(spStop, maxS * 1000);
}
async function spDecode(blob) { return spCtx().decodeAudioData(await blob.arrayBuffer()); }
async function spRefreshModel() {
  const item = SP.cur, src = document.getElementById("sp-src"), mb = document.getElementById("sp-model"), del = document.getElementById("sp-delmodel");
  SP.model = await getModel(item);
  if (!SP.model) { src.textContent = "none yet"; mb.disabled = true; del.disabled = true; document.getElementById("sp-both").disabled = true; return; }
  SP.model.url = trackUrl(SP.model.blob);
  src.textContent = SP.model.source === "mine" ? "your own recording (" + (SP.model.name || "file") + ")"
    : SP.model.source === "browser" ? "browser voice: " + (SP.model.name || "Italian") : "basic Windows computer voice (Italian, approximate)";
  mb.disabled = false; del.disabled = SP.model.source !== "mine";
  document.getElementById("sp-both").disabled = !SP.attempt;
  try { SP.model.an = analyze(await spDecode(SP.model.blob)); } catch (e) { src.textContent += " (could not be analyzed)"; SP.model.an = null; }
  if (SP.attempt) spAnalyzeAttempt();
}
// One player at a time, so clicks never stack two recordings on top of each other.
function spStopPlayback() { if (SP.player) { SP.player.onended = null; SP.player.pause(); SP.player = null; } clearTimeout(SP.chain); if (window.speechSynthesis) speechSynthesis.cancel(); }
function play(url, then) { spStopPlayback(); const a = new Audio(url); SP.player = a; a.onended = () => { if (SP.player === a) SP.player = null; if (then) then(); }; a.play().catch(() => { }); return a; }
const band = v => v == null ? "n/a" : v >= 80 ? "very close" : v >= 60 ? "close" : v >= 40 ? "some differences" : "quite different";
function bar(label, v, hint) {
  return `<div class="sbar"><div class="sl">${label}<div class="small muted">${hint}</div></div><div class="bar"><div style="width:${v == null ? 0 : v}%"></div></div><div class="sv">${v == null ? "n/a" : v + "%"}<div class="small muted">${band(v)}</div></div></div>`;
}
async function spAnalyzeAttempt() {
  const out = document.getElementById("sp-result"), st = document.getElementById("sp-status"), item = SP.cur;
  document.getElementById("sp-both").disabled = !SP.model;
  let Us; try { Us = analyze(await spDecode(SP.attempt.blob)); } catch (e) { st.textContent = "I couldn't hear anything clearly. Move closer to the microphone and try again."; out.innerHTML = ""; return; }
  if (!SP.model || !SP.model.an) {
    st.textContent = `Recorded ${Us.dur.toFixed(1)} s. Listen back with ▶ Me.`;
    out.innerHTML = `<div class="card small">There is no model recording for this item yet, so there's nothing to compare against. Open <b>Model recording for this item</b> below to record or upload one, or see <a href="#help">How to use</a> for making computer-voice models.</div>` + checklistHtml(item);
    return;
  }
  st.textContent = "Comparing…"; await new Promise(r => setTimeout(r, 20));
  const R = compareVoices(SP.model.an, Us, item.text), s = R.scores;
  const rec = (S.speak = S.speak || {})[item.key] = Object.assign({ best: 0, tries: 0 }, (S.speak || {})[item.key]);
  rec.tries++; rec.last = s.overall; rec.best = Math.max(rec.best, s.overall); save();
  const tempo = R.tempo > 1.25 ? `You took **${R.tempo.toFixed(1)}×** as long as the model: try a little faster.` : R.tempo < 0.8 ? `You were **${(1 / R.tempo).toFixed(1)}×** faster than the model: slow down.` : "Your overall speed matches the model.";
  const tips = R.mismatch ? ["**This doesn't look like the same text as the model** (the length or rhythm is very different). Check that you read the whole line shown above, then try again."] : [];
  tips.push(tempo);
  if (s.loud != null && s.loud < 60) tips.push("Your **stress pattern** differs. Compare the loudness lines: the model's peaks are its stressed syllables" + (item.say ? ` (the CAPITALS in *${item.say}*).` : " (the syllables with accent marks)."));
  if (s.mel != null && s.mel < 50) tips.push("Your **pitch movement** differs from the model's. Listen for where its voice rises and falls. (Pitch is measured relative to your own voice, so a deeper or higher voice is fine.)");
  if (R.hard.length) tips.push(`Most different around: ${R.hard.slice(0, 5).map(w => `*${w}*`).join(", ")} (approximate). Replay those words.`);
  tips.push("For the individual **sounds**, use your ears: play ▶ Model, then me, and go through the checklist below.");
  st.textContent = "";
  out.innerHTML = `<div class="card">
    <div class="toolbar" style="justify-content:space-between"><strong style="font-size:20px">Overall: ${s.overall}% <span class="small muted">(${band(s.overall)})</span></strong><span class="small muted">Best so far: ${rec.best}% · tries: ${rec.tries}</span></div>
    ${bar("Stress pattern", s.loud, "how your loudness rises and falls")}
    ${bar("Melody", s.mel, "how your pitch rises and falls")}
    ${bar("Rhythm", s.rhythm, "how evenly you keep pace with the model")}
    <canvas id="sp-chart" style="width:100%;margin-top:10px"></canvas>
    <ul>${tips.map(t => `<li>${inline(t)}</li>`).join("")}</ul>
    <p class="small muted">These scores compare the <i>shape</i> of your voice with the model's. Word positions under the chart are approximate. The scores don't judge individual sounds (whether you said *ch* or *k*), so use the checklist and your ears for those.</p>
  </div>` + checklistHtml(item);
  drawCompare(document.getElementById("sp-chart"), R);
  const badge = document.querySelector(`[data-best="${item.key}"]`); if (badge) badge.textContent = rec.best + "%";
}
function checklistHtml(item) { return `<div class="card small"><strong>Sounds to check in this ${item.kind === "word" ? "word" : "line"}:</strong><ul>${checklist(item.text).map(c => `<li>${inline(c)}</li>`).join("")}</ul></div>`; }

/* ---------- the panel ---------- */
function spMount(item, el) {
  spStop(); SP.cur = item; SP.attempt = null; SP.model = null; SP.urls.forEach(u => URL.revokeObjectURL(u)); SP.urls = [];
  el.innerHTML = `<div class="card spp">
    <div class="latin" style="font-size:20px">${inline(esc(item.text))}</div>
    ${item.say ? `<p class="muted">Say it: <i>${esc(item.say)}</i>${item.meaning ? " · " + inline(item.meaning) : ""}</p>` : ""}
    <div class="toolbar">
      <button class="btn" id="sp-model" disabled>▶ Model</button>
      <button class="btn pri" id="sp-rec">● Record me</button>
      <button class="btn" id="sp-me" disabled>▶ Me</button>
      <button class="btn" id="sp-both" disabled>▶ Model, then me</button>
      <button class="btn" id="sp-tts" title="Your browser's live voice: for listening only, it can't be compared">🔊 Live computer voice</button>
    </div>
    <div id="sp-meter" class="meter hidden"><div></div></div>
    <div id="sp-status" class="small muted" style="min-height:1.4em"></div>
    <div id="sp-result"></div>
    <details class="small"><summary>Model recording for this item: <span id="sp-src">checking…</span></summary>
      <p>The best model is a real person: a priest, a choir director, or a recording you trust. Record them here, or upload an audio file of just this ${item.kind === "word" ? "word" : "line"}. Your model replaces the computer voice for this item only, and stays in this browser.</p>
      <div class="toolbar"><button class="btn" id="sp-recmodel">● Record a model</button>
      <label class="btn">⬆ Upload audio file<input type="file" accept="audio/*" id="sp-up" style="display:none"></label>
      <button class="btn bad" id="sp-delmodel" disabled>Remove my model</button></div>
    </details>
  </div>`;
  const $ = id => document.getElementById(id);
  $("sp-model").onclick = () => SP.model && play(SP.model.url);
  $("sp-me").onclick = () => SP.attempt && play(SP.attempt.url);
  $("sp-both").onclick = () => SP.model && SP.attempt && play(SP.model.url, () => { SP.chain = setTimeout(() => play(SP.attempt.url), 400); });
  $("sp-tts").onclick = () => { spStopPlayback(); speak(item.text); };
  $("sp-rec").onclick = () => spRecord(false);
  $("sp-recmodel").onclick = () => spRecord(true);
  $("sp-up").onchange = async e => { const f = e.target.files[0]; if (!f) return; await IDB.put("model:" + item.key, { blob: f, name: f.name, date: Date.now() }); $("sp-status").textContent = "Model saved for this item."; spRefreshModel(); };
  $("sp-delmodel").onclick = async () => { if (!confirm("Remove your model recording for this item?")) return; await IDB.del("model:" + item.key); spRefreshModel(); };
  spRefreshModel();
}

/* ---------- capture the browser's own (natural) Italian voice as the model ----------
   Browsers don't let a page record their speech voice directly, so we record the computer's
   sound output instead: the user shares their screen with "Share system audio" on, we keep only
   the audio, speak each item, and save each one. */
const CAP = { running: false, cancel: false };
function capStatus(t) { const el = document.getElementById("cap-status"); if (el) el.innerHTML = t; }
function speakOnce(text, voice) {
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(latinForTTS(text));
    if (voice) u.voice = voice; u.lang = voice ? voice.lang : "it-IT"; u.rate = 0.85;
    let done = false; const fin = () => { if (!done) { done = true; clearTimeout(t); res(); } };
    const t = setTimeout(fin, 5000 + text.length * 160);
    u.onend = fin; u.onerror = fin; speechSynthesis.cancel(); speechSynthesis.speak(u);
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function captureVoice(units) {
  if (CAP.running) { CAP.cancel = true; return; }
  const voice = italianVoice();
  if (!voice) { capStatus("Your browser has no Italian voice, so there is nothing to capture."); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) { capStatus("This browser can't capture its sound. Use Edge or Chrome."); return; }
  spStop(); spStopPlayback();
  let stream;
  try { stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }, systemAudio: "include", selfBrowserSurface: "exclude" }); }
  catch (e) { capStatus("Capture was cancelled."); return; }
  stream.getVideoTracks().forEach(t => t.stop());
  const audio = stream.getAudioTracks();
  if (!audio.length) { capStatus("<b>No sound was shared.</b> Try again: choose the <b>Entire screen</b> tab and switch on <b>Share system audio</b> at the bottom of the window."); return; }
  const aStream = new MediaStream(audio), btn = document.getElementById("cap-go"), btnAll = document.getElementById("cap-all");
  CAP.running = true; CAP.cancel = false;
  const active = units.length > 1 ? btnAll : btn, label = active.textContent; active.textContent = "■ Stop capturing"; (active === btn ? btnAll : btn).disabled = true;
  const list = []; units.forEach(u => speechItems(u).forEach(it => list.push(it)));
  let saved = 0, checked = false;
  try {
    for (let i = 0; i < list.length && !CAP.cancel; i++) {
      const it = list[i];
      capStatus(`Recording ${i + 1} of ${list.length}: <i>${esc(it.text)}</i><br><span class="muted">Keep other sounds off until it finishes.</span>`);
      const chunks = [], rec = new MediaRecorder(aStream);
      rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      const stopped = new Promise(r => rec.onstop = r);
      rec.start(); await sleep(250); await speakOnce(it.text, voice); await sleep(450); rec.stop(); await stopped;
      const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
      if (!checked) {
        try { analyze(await spDecode(blob)); checked = true; }
        catch (e) { capStatus("<b>No sound came through.</b> Stop, then try again and make sure <b>Share system audio</b> is switched on, and that your volume isn't muted."); break; }
      }
      await IDB.put("bvoice:" + it.key, { blob, name: voice.name, date: Date.now() }); saved++;
    }
  } finally {
    audio.forEach(t => t.stop()); speechSynthesis.cancel(); CAP.running = false;
    active.textContent = label; btn.disabled = btnAll.disabled = false;
  }
  if (checked) capStatus(`${CAP.cancel ? "Stopped. " : "Done. "}Saved ${saved} recordings of <b>${esc(voice.name)}</b>. They are now the models (your own recordings still come first).`);
  const m = location.hash.match(/^#speak\/(\d+)\/?(.*)$/); if (m) renderSpeak(+m[1], m[2] || undefined);
}
async function deleteCaptured(n) {
  if (!confirm(`Delete the captured browser-voice models for Unit ${n}? You can capture them again any time.`)) return;
  const ks = (await IDB.keys()).filter(k => String(k).startsWith(`bvoice:${keyPrefix(unitBy(n))}-`));
  for (const k of ks) await IDB.del(k);
  renderSpeak(n);
}

/* ---------- the lab page ---------- */
async function renderSpeak(n, key) {
  spStop();
  const u = unitBy(n) || U()[0]; n = u.unit; const items = speechItems(u); S.speak = S.speak || {};
  const row = it => `<div class="spitem ${it.key === key ? "on" : ""}"><a href="#speak/${n}/${it.key}">${inline(esc(it.text))}</a>${it.say ? ` <span class="small muted">· ${esc(it.say)}</span>` : ""}<span class="small" style="margin-left:auto" data-best="${it.key}">${S.speak[it.key] ? S.speak[it.key].best + "%" : ""}</span></div>${it.key === key ? `<div id="sppanel"></div>` : ""}`;
  const lines = items.filter(i => i.kind === "line"), words = items.filter(i => i.kind === "word");
  document.getElementById("main").innerHTML = `<h2>Speak & compare</h2>
    <div class="lede">Listen to a model, record yourself, and see your voice laid over it: stress, melody and timing.</div>
    <div class="toolbar">Unit <select id="spu">${U().map(x => `<option value="${x.unit}" ${x.unit === n ? "selected" : ""}>${x.unit}. ${esc((x.short || x.title).replace(/\*/g, ""))}</option>`).join("")}</select>
      <span class="small muted" id="spsum"></span></div>
    <div class="card small">Use headphones if you can, so the model isn't picked up by your microphone. The first time you record, the browser will ask for microphone permission.${/iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? " <b>On iPhone or iPad:</b> if the live voice is silent, flip the silent switch off (no orange showing) and turn the volume up: iOS mutes web voices in silent mode." : ""}</div>
    <details class="card small" id="capcard"><summary><b>Use your browser's natural Italian voice as the model</b> <span id="cap-voice" class="muted"></span></summary>
      <p>This records the browser's voice (the 🔊 voice) reading every line and word, so it becomes the model you compare against. Browsers only allow this through screen sharing:</p>
      <ol><li>Click a capture button. A "Choose what to share" window opens.</li>
      <li>Choose <b>Entire screen</b>, switch on <b>Share system audio</b>, and click <b>Share</b>. Only the sound is kept; nothing is saved from the picture.</li>
      <li>Leave it running with other sounds off. A unit takes 1–2 minutes; all 13 take about 20.</li></ol>
      <div class="toolbar"><button class="btn pri" id="cap-go">● Capture Unit ${n}</button><button class="btn" id="cap-all">● Capture all units</button><button class="btn bad" id="cap-del">Delete Unit ${n} captures</button></div>
      <div id="cap-status" style="min-height:1.4em"></div>
    </details>
    <h3>Prayer lines</h3>${lines.map(row).join("") || "<p class='muted'>None in this unit.</p>"}
    <h3>Words</h3>${words.map(row).join("")}`;
  document.getElementById("spu").onchange = e => { location.hash = `#speak/${e.target.value}`; };
  document.getElementById("cap-go").onclick = () => captureVoice([u]);
  document.getElementById("cap-all").onclick = () => captureVoice(U().slice().sort((a, b) => a.unit - b.unit));
  document.getElementById("cap-del").onclick = () => deleteCaptured(n);
  const iv = italianVoice(); document.getElementById("cap-voice").textContent = iv ? "· " + iv.name : "· no Italian voice found in this browser";
  const it = items.find(i => i.key === key);
  if (it) { const el = document.getElementById("sppanel"); spMount(it, el); setTimeout(() => el.previousElementSibling.scrollIntoView({ block: "start", behavior: "smooth" }), 50); }
  const hasAudio = await loadUnitAudio(n); let mine = 0, bv = 0;
  try { const ks = (await IDB.keys()).map(String); const P = keyPrefix(u); mine = ks.filter(k => k.startsWith(`model:${P}-`)).length; bv = ks.filter(k => k.startsWith(`bvoice:${P}-`)).length; } catch (e) { }
  const comp = items.filter(i => (window.MODEL_AUDIO || {})[i.key]).length;
  const sum = document.getElementById("spsum");
  if (sum) sum.textContent = `Models for ${items.length} items: ${mine} your own · ${bv} browser voice · ${comp} basic Windows voice${hasAudio ? "" : " (not generated)"}`;
  if (!bv && !it) document.getElementById("capcard").open = true;
}
