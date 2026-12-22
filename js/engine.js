'use strict';
/* Engine: Zustand, Laufen, Hotspots, Inventar, Dialog, Speichern */
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));

const WHO = { F: ['Fenna', '#f0b13c'], A: ['Ara', '#ff8d5c'], H: ['Hilde', '#e88a9a'], P: ['Prof. Immerklug', '#b9a5e8'], K: ['Pim', '#9bd86a'], G: ['Grete', '#ffd94f'], V: ['Dr. Vektoria Nahe', '#8fc4ff'], S: ['Schmeichel-Siggi', '#ff9fd0'], E: ['ELISA', '#d6d6d6'], J: ['Jaro', '#86d9cc'], W: ['Das Wortwerk', '#ffe9a0'] };
const Scenes = {}, Items = {}, Notes = {};
const fresh = () => ({ v: 1, scene: 'werkstatt', x: 560, y: 610, face: 1, inv: [], f: {}, notes: [], seen: {}, t: 0 });
let S = fresh(), busy = false, epoch = 0, selItem = null, lookMode = false, lastSnap = null, playing = false;
const f = S_ => S.f;
const has = i => S.inv.includes(i);

/* ---------- Einstellungen & Speicher ---------- */
const mem = {};
const store = {
  get(k) { try { return localStorage.getItem('dnw.' + k); } catch (e) { return mem[k] || null; } },
  set(k, v) { mem[k] = v; try { localStorage.setItem('dnw.' + k, v); return true; } catch (e) { return false; } }
};
const Opt = Object.assign({ music: .5, sfx: .7, voice: .6, speed: 2, tts: true, blip: true }, JSON.parse(store.get('opt') || '{}'));
function saveOpt() { Object.assign(Snd.vol, { music: Opt.music, sfx: Opt.sfx, voice: Opt.voice }); Snd.setVol(); store.set('opt', JSON.stringify(Opt)); }
const pack = () => JSON.stringify(Object.assign({}, S, { d: Date.now(), n: Scenes[S.scene].name }));
function snap() { lastSnap = pack(); store.set('auto', lastSnap); }
function saveSlot(i) { if (!lastSnap) return false; return store.set('slot' + i, busy ? lastSnap : pack()); }
const readSlot = k => { try { const o = JSON.parse(store.get(k)); return o && Scenes[o.scene] ? o : null; } catch (e) { return null; } };
function loadState(o) {
  epoch++; busy = false; selItem = null; Snd.hush();
  for (const id of ['dlg', 'mini', 'overlay']) { $('#' + id).className = ''; $('#' + id).innerHTML = ''; }
  S = Object.assign(fresh(), JSON.parse(JSON.stringify(o))); delete S.d; delete S.n;
  playing = true; document.body.classList.remove('titel'); drawScene(); snap();
}
setInterval(() => { if (playing && !document.hidden) S.t++; }, 1000);

/* ---------- Szene zeichnen ---------- */
const bgCache = {};
let actors = {}, pl = null;
function bgURL(id) {
  if (!bgCache[id]) bgCache[id] = URL.createObjectURL(new Blob([Art.wrap(Art.scene[id]())], { type: 'image/svg+xml' }));
  return bgCache[id];
}
function drawScene() {
  const sc = Scenes[S.scene]; $('#bg').src = bgURL(S.scene); $('#fx').innerHTML = sc.fx || ''; $('#over').innerHTML = sc.over ? sc.over(S.f) : '';
  $('#label').className = ''; Snd.music(sc.music); refresh();
}
const val = v => typeof v === 'function' ? v(S.f) : v;
function scaleAt(y) { const w = Scenes[S.scene].walk; const k = (y - w[2]) / Math.max(1, w[3] - w[2]); return (Scenes[S.scene].size || [.86, 1])[0] * (1 - k) + (Scenes[S.scene].size || [.86, 1])[1] * k; }
function refresh() {
  const sc = Scenes[S.scene]; $('#dyn').innerHTML = sc.dyn ? sc.dyn(S.f) : '';
  const A = $('#actors'); A.innerHTML = ''; actors = {};
  const list = [];
  for (const p of (sc.props || [])) list.push({ y: p.y, html: val(p.svg) });
  for (const n of (sc.npcs || [])) if (!n.show || n.show(S.f)) list.push({ y: n.y, id: n.id, html: Art.char[n.id](S.f), t: `translate(${n.x},${n.y}) scale(${(n.s || 1) * (n.flip ? -1 : 1)},${n.s || 1})` });
  if (!sc.noPlayer) list.push({ y: S.y, id: 'F', html: Art.char.F(S.f), t: '' });
  list.sort((a, b) => a.y - b.y).forEach(o => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = o.html; if (o.t) g.setAttribute('transform', o.t); A.append(g);
    if (o.id) { actors[o.id] = g; g._y = o.y; }
  });
  pl = actors.F; placePl(); drawSpots(); drawInv();
}
function placePl() { if (!pl) return; const s = scaleAt(S.y); pl.setAttribute('transform', `translate(${S.x.toFixed(1)},${S.y.toFixed(1)}) scale(${s * S.face},${s})`); }
function sortPl() { // Tiefe beim Laufen
  const A = $('#actors'); for (const k in actors) if (k !== 'F') { const o = actors[k], after = pl.compareDocumentPosition(o) & 4; if (S.y > o._y && after) A.append(pl); else if (S.y < o._y && !after) A.insertBefore(pl, o); }
}
const nm = h => val(h.name);
function drawSpots() {
  const box = $('#spots'); box.innerHTML = '';
  for (const h of Scenes[S.scene].spots) {
    if (h.show && !h.show(S.f)) continue;
    const d = el('div', 'spot' + (h.exit ? ' exit' : '')); const [x, y, w, hh] = h.r;
    d.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${hh}px`; d.dataset.n = nm(h); d.dataset.id = h.id;
    d.onpointermove = e => label(nm(h), e); d.onpointerleave = () => $('#label').className = '';
    d.onclick = e => { e.stopPropagation(); act(h, lookMode ? 'look' : 'use'); };
    d.oncontextmenu = e => { e.preventDefault(); e.stopPropagation(); if (selItem) return deselect(); act(h, 'look'); };
    let lp; d.ontouchstart = () => { lp = setTimeout(() => act(h, 'look'), 550); }; d.ontouchend = d.ontouchmove = () => clearTimeout(lp);
    box.append(d);
  }
}
function pt(e) { const r = $('#stage').getBoundingClientRect(); return [(e.clientX - r.left) * 1280 / r.width, (e.clientY - r.top) * 720 / r.height]; }
function label(t, e) {
  if (busy) { $('#label').className = ''; return; }
  const L = $('#label'), [x, y] = pt(e); L.textContent = selItem ? `${Items[selItem].name} benutzen mit: ${t}` : (lookMode ? 'Ansehen: ' : '') + t;
  L.className = 'on'; L.style.left = Math.min(x + 16, 1260 - L.offsetWidth) + 'px'; L.style.top = Math.max(4, y - 42) + 'px';
}

/* ---------- Laufen ---------- */
let walkTok = 0;
function walkTo(x, y, fast) {
  const w = Scenes[S.scene].walk; x = Math.max(w[0], Math.min(w[1], x)); y = Math.max(w[2], Math.min(w[3], y));
  const tok = ++walkTok, ep = epoch; if (!pl) return Promise.resolve(true);
  return new Promise(res => {
    let last = performance.now(), foot = 0;
    const fin = ok => { clearInterval(iv); if (pl && tok === walkTok) pl.classList.remove('walk'); res(ok); };
    const iv = setInterval(() => { // Intervall statt rAF: läuft auch im Hintergrund-Tab weiter
      if (tok !== walkTok || ep !== epoch) return fin(false);
      const now = performance.now(), dt = Math.min(.25, (now - last) / 1000); last = now;
      const dx = x - S.x, dy = y - S.y, d = Math.hypot(dx, dy * 1.8), sp = (fast ? 720 : 330) * dt;
      if (Math.abs(dx) > 3) S.face = dx > 0 ? 1 : -1;
      if (d <= sp + .5) { S.x = x; S.y = y; placePl(); sortPl(); return fin(true); }
      S.x += dx * sp / d; S.y += dy * sp / d; pl.classList.add('walk'); placePl(); sortPl();
      if ((foot += sp) > 74) { foot = 0; Snd.fx('step'); }
    }, 16);
  });
}
let lastClick = 0;
function groundClick(e) {
  if (busy) return; if (selItem) { deselect(); return; }
  const [x, y] = pt(e), n = Date.now(), fast = n - lastClick < 380; lastClick = n; walkTo(x, Math.max(y, Scenes[S.scene].walk[2]), fast);
}

/* ---------- Aktionen ---------- */
const NOPE = ['F: Das passt so gut zusammen wie Montag und Begeisterung.', 'F: Nein. Und ich habe schon Toaster mit Regenschirmen verheiratet.', 'F: Meine Intuition sagt ja. Meine Versicherung sagt nein.', 'F: Statistisch unwahrscheinlich, dass das was bringt.', 'F: Das probiere ich, wenn wirklich alles andere gescheitert ist.'];
let nopeI = 0;
async function act(h, mode) {
  if (busy) return; $('#label').className = '';
  const it = selItem; let fn;
  if (it) { fn = (h.with && h.with[it]) || (() => talk(NOPE[nopeI++ % NOPE.length])); deselect(); }
  else fn = mode === 'look' ? (h.look || h.use) : (h.use || h.look);
  const n = Date.now(), fast = n - lastClick < 380 || (h.exit && h.id === act.last && n - act.t < 900); act.last = h.id; act.t = n; lastClick = n;
  if (h.at && !(mode === 'look' && !it && h.farLook)) { const ok = await walkTo(h.at[0], h.at[1], fast); if (!ok) return; S.face = h.face || (h.r[0] + h.r[2] / 2 > S.x ? 1 : -1); placePl(); }
  run(fn);
}
async function run(fn) {
  if (busy) return; busy = true; const ep = epoch; $('#stage').classList.add('nobar'); $('#world').classList.add('busy');
  try { await (typeof fn === 'string' ? talk(fn) : fn(S.f)); } catch (e) { console.error(e); }
  if (ep !== epoch) return;
  busy = false; $('#dlg').className = ''; $('#stage').classList.remove('nobar'); $('#world').classList.remove('busy'); refresh(); snap();
}
async function go(scene, x, y, face = 1) {
  const ep = epoch; $('#fade').className = 'on'; $('#dlg').className = ''; await sleep(360); if (ep !== epoch) { $('#fade').className = ''; return new Promise(() => { }); }
  walkTok++; Object.assign(S, { scene, x, y, face }); drawScene(); await sleep(120); $('#fade').className = '';
  const sc = Scenes[scene]; if (sc.enter) await sc.enter(S.f);
}

/* ---------- Inventar ---------- */
function drawInv() {
  const I = $('#inv'); I.innerHTML = '';
  for (const id of S.inv) {
    const b = el('button', 'it' + (id === selItem ? ' sel' : ''), `<svg viewBox="0 0 64 64">${Art.item[id]}</svg>`); b.setAttribute('aria-label', Items[id].name); b.dataset.id = id;
    b.onclick = () => clickItem(id); b.oncontextmenu = e => { e.preventDefault(); if (!busy) run(Items[id].look); };
    b.onpointermove = e => label(Items[id].name, e); b.onpointerleave = () => $('#label').className = ''; I.append(b);
  }
}
function clickItem(id) {
  if (busy) return; Snd.fx('click');
  if (lookMode) return run(Items[id].look);
  if (!selItem) { selItem = id; return drawInv(); }
  if (selItem === id) { deselect(); return run(Items[id].look); }
  const a = selItem; deselect(); const c = (Items[a].combo || {})[id] || (Items[id].combo || {})[a]; run(c || NOPE[nopeI++ % NOPE.length]);
}
function deselect() { selItem = null; $('#label').className = ''; drawInv(); }
function give(id) { if (!has(id)) S.inv.push(id); drawInv(); Snd.fx('pick'); toast('Eingesteckt: ' + Items[id].name); }
function take(id) { S.inv = S.inv.filter(i => i !== id); drawInv(); }
let toastT; function toast(t) { const T = $('#toast'); T.textContent = t; T.className = 'on'; clearTimeout(toastT); toastT = setTimeout(() => T.className = '', 2600); }
function learn(id) { if (S.notes.includes(id)) return; S.notes.push(id); Snd.fx('page'); toast('Neu im Notizbuch: ' + Notes[id].t); const b = $('#b-buch'); if (b) b.classList.add('new'); }

/* ---------- Dialog ---------- */
const Log = [];
let advance = null;
function say(who, text) {
  const ep = epoch, D = $('#dlg'), w = WHO[who]; Log.push([who, text]); if (Log.length > 150) Log.shift();
  D.className = 'on'; $('#label').className = '';
  D.innerHTML = `<div class="box ${w ? '' : 'narr'}" style="--c:${w ? w[1] : '#cbb58a'}"><div class="por">${w ? Art.portrait(who, S.f) : ''}</div><div class="nm">${w ? w[0] : ''}</div><div class="tx"></div><div class="go">Klick ▸</div></div>`;
  const box = D.firstChild, tx = box.querySelector('.tx'); tx.innerHTML = `<span></span><span style="opacity:0">${esc(text)}</span>`;
  const [a, b] = tx.children, sv = box.querySelector('.por svg'), act = who === 'W' ? $('#wface') : actors[who === 'A' ? 'F' : who];
  if (sv) sv.classList.add('talk'); if (act && who !== 'A') act.classList.add('talk'); if (who === 'A') document.querySelectorAll('#mid .ara').forEach(n => n.classList.add('talk'));
  const spoke = w && Opt.tts && Snd.speak(who, text);
  return new Promise(res => {
    let i = 0; const cps = [0, 26, 42, 75, 9999][Opt.speed] || 42, t0 = performance.now(); let lastB = 0;
    const end = () => { clearInterval(iv); i = text.length; a.textContent = text; b.textContent = ''; box.classList.add('done'); if (sv) sv.classList.remove('talk'); document.querySelectorAll('#mid .talk').forEach(n => n.classList.remove('talk')); };
    const iv = setInterval(() => {
      if (ep !== epoch) return clearInterval(iv);
      const k = Math.min(text.length, Math.floor((performance.now() - t0) / 1000 * cps)); if (k === i) return;
      i = k; a.textContent = text.slice(0, i); b.textContent = text.slice(i);
      if (!spoke && Opt.blip && performance.now() - lastB > 95) { lastB = performance.now(); Snd.blip(who, text[i - 1] || ''); }
      if (i >= text.length) end();
    }, 24);
    const born = performance.now();
    advance = () => { if (ep !== epoch) return; if (!box.classList.contains('done')) { if (performance.now() - born > 120) end(); return; } advance = null; Snd.hush(); res(); };
    box.onclick = e => { e.stopPropagation(); advance && advance(); };
  });
}
/* Drehbuchformat: „F: Text“ je Zeile, „!name“ = Geräusch, „*: …“ = Erzähler */
async function talk(script) {
  for (const raw of script.trim().split('\n')) {
    const l = raw.trim(); if (!l) continue;
    if (l[0] === '!') { Snd.fx(l.slice(1)); continue; }
    const m = l.match(/^([A-Z*]):\s*(.*)$/); await say(m[1], m[2]);
  }
}
/* Auswahl: [Text, Wert]; bereits Gefragtes wird blass */
function choose(opts, key) {
  const ep = epoch, D = $('#dlg'); D.className = 'on'; D.innerHTML = ''; const L = el('div', 'ch-list'); D.append(L); advance = null;
  return new Promise(res => opts.filter(Boolean).forEach(([t, v]) => {
    const sk = (key || '') + '|' + t, b = el('button', S.seen[sk] ? 'old' : '', esc(t));
    b.onclick = e => { e.stopPropagation(); if (ep !== epoch) return; S.seen[sk] = 1; Snd.fx('click'); L.remove(); res(v); }; L.append(b);
  }));
}
/* Gesprächsmenü: topics = [{q, show, a (Text oder Funktion), end}] */
async function converse(key, topics, bye = 'Ich muss weiter. Die Welt repariert sich nicht von selbst.') {
  for (; ;) {
    const av = topics.filter(t => !t.show || t.show(S.f)); const i = await choose([...av.map((t, n) => [t.q, n]), [bye, -1]], key);
    if (i < 0) return; const t = av[i]; if (!t.mute) await say('F', t.say || t.q);
    if (typeof t.a === 'string') await talk(t.a); else await t.a(S.f);
    if (t.end) return;
  }
}
