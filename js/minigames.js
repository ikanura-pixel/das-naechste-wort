'use strict';
/* Rätsel. Jedes rechnet wirklich das, was es erklärt (im Kleinen). Ergebnis: true = gelöst, false = abgebrochen */
function mini(title, intro, build) {
  return new Promise(res => {
    const M = $('#mini'); M.className = 'on'; M.innerHTML = '';
    const c = el('div', 'card', `<h2>${title}</h2><button class="x" aria-label="Schließen">✕</button><p>${intro}</p><div class="b"></div><div class="say">…</div>`); M.append(c);
    const done = v => { M.className = ''; M.innerHTML = ''; res(v); };
    const msg = (t, k = '') => { const s = c.querySelector('.say'); s.className = 'say ' + k; s.innerHTML = t; if (k) Snd.fx(k); };
    c.querySelector('.x').onclick = () => done(false);
    const win = (t, btn = 'Weiter') => { msg(t, 'good'); const b = el('button', 'btn', btn); b.id = 'm-ok'; b.style.cssText = 'align-self:flex-end;margin-top:12px'; b.onclick = () => done(true); c.append(b); b.focus(); };
    build(c.querySelector('.b'), msg, win, done);
  });
}
const Mini = {};

/* 1 · Byte-/Buchstabenpaar-Kodierung (BPE) */
Mini.tokens = () => mini('Der Wortwolf', 'Ara schluckt keine Buchstaben und keine Wörter, sondern <b>Stücke</b>. Regel des Wortwolfs: <b>Verschmilz immer das Paar von Nachbarn, das am häufigsten vorkommt.</b> Klick ein Stück an, um es mit seinem rechten Nachbarn zu paaren.', (b, msg, win) => {
  let words = ['fischer', 'fischt', 'frische', 'fische'].map(w => [...w]), sel = null, n = 0; const NEED = 4;
  const count = () => { const m = {}; words.forEach(w => { for (let i = 0; i < w.length - 1; i++) { const k = w[i] + '|' + w[i + 1]; m[k] = (m[k] || 0) + 1; } }); return m; };
  const draw = () => {
    b.innerHTML = '<div class="ws"></div><div class="row" style="margin-top:10px"><button class="btn" id="m-go">Verschmelzen</button><b class="ct"></b></div>';
    const W = b.querySelector('.ws'); words.forEach((w, wi) => {
      const d = el('span', 'word'); w.forEach((t, i) => {
        const inPair = sel && ((w[i] === sel[0] && w[i + 1] === sel[1]) || (w[i - 1] === sel[0] && w[i] === sel[1]));
        const s = el('button', 'chip' + (inPair ? ' sel' : ''), t); s.dataset.t = t; s.onclick = () => { if (i === w.length - 1) return msg('Rechts davon ist nichts mehr. Kenne ich, das Gefühl.'); sel = [t, w[i + 1]]; Snd.fx('click'); draw(); }; d.append(s);
      }); W.append(d);
    });
    b.querySelector('.ct').textContent = `Verschmelzung ${Math.min(n + 1, NEED)} von ${NEED}` + (sel ? ` · gewählt: „${sel[0]}“ + „${sel[1]}“` : '');
    b.querySelector('#m-go').disabled = !sel; b.querySelector('#m-go').onclick = go;
  };
  const go = () => {
    const m = count(), max = Math.max(...Object.values(m)), k = m[sel.join('|')];
    if (k < max) return msg(`„${sel.join('')}“ kommt nur ${k}-mal vor. Es gibt ein Paar, das ${max}-mal vorkommt. Der Wortwolf ist kein Dichter, er zählt.`, 'bad');
    words = words.map(w => { const o = []; for (let i = 0; i < w.length; i++) if (w[i] === sel[0] && w[i + 1] === sel[1]) { o.push(w[i] + w[i + 1]); i++; } else o.push(w[i]); return o; });
    const t = sel.join(''); sel = null; n++; Snd.fx('crank'); draw();
    if (n < NEED) return msg(`Knirsch. „${t}“ kam ${k}-mal vor und ist jetzt ein einziges Stück. Weiter!`);
    b.querySelector('#m-go').remove(); const ids = {}; let id = 311; words.flat().forEach(t => ids[t] = ids[t] || (id += 37));
    b.querySelectorAll('.chip').forEach(s => { s.disabled = true; s.innerHTML = `${s.dataset.t}<small style="font-size:14px;margin-left:6px;color:#a33a1e">${ids[s.dataset.t]}</small>`; });
    win('Fertig! Häufiges wird ein Stück, Seltenes bleibt zerkrümelt. Jedes Stück heißt <b>Token</b> und bekommt eine Nummer. Ab jetzt sieht die Maschine <b>nur noch die Nummern</b>, keine Buchstaben.');
  };
  draw(); msg('Zähl die Nachbarn. Bei Gleichstand gewinnt jedes der häufigsten Paare.');
});

/* 2 · Gradientenabstieg mit echter Ableitung */
const Hill = { f: x => .12 * (x - 7) ** 2 + .08 * (1 - Math.cos(1.8 * (x - 7))), d: x => .24 * (x - 7) + .144 * Math.sin(1.8 * (x - 7)), lr: { klein: .35, mittel: 1, groß: 6 }, start: .8, max: 9 };
Mini.nebel = () => mini('Das Tal im Nebel', 'Höhe = Fehler der Maschine. Du siehst im Nebel nur den Boden unter deinen Füßen. Du kannst aber spüren, <b>wo es bergab geht</b>. Wähl die Schrittweite: Steiler Hang macht jeden Schritt länger. Finde in höchstens 9 Schritten die Talsohle.', (b, msg, win) => {
  let x, k, trail;
  const X = v => 40 + v / 13 * 960, Y = v => 236 - Hill.f(v) / 5.4 * 200;
  const draw = open => {
    let d = ''; for (let i = 0; i <= 260; i++) d += `${i ? 'L' : 'M'}${X(i / 20).toFixed(1)} ${Y(i / 20).toFixed(1)}`;
    b.querySelector('svg').innerHTML = `<defs><clipPath id="ncl"><circle cx="${X(x)}" cy="${Y(x)}" r="${open ? 2000 : 62}"/></clipPath></defs><rect width="1040" height="262" rx="16" fill="#9fb8b4"/>${[90, 300, 560, 800].map((q, i) => `<ellipse cx="${q}" cy="${60 + i * 38}" rx="240" ry="44" fill="#dbe8e2" opacity=".6"/>`).join('')}<g clip-path="url(#ncl)"><path d="${d}L1000 262L40 262Z" fill="#6f8a4f" stroke="#2b1822" stroke-width="5"/></g>${trail.map(t => `<circle cx="${X(t)}" cy="${Y(t)}" r="5" fill="#c4512d" opacity=".55"/>`).join('')}<circle cx="${X(x)}" cy="${Y(x) - 12}" r="12" fill="#f0b13c" stroke="#2b1822" stroke-width="4"/>`;
    b.querySelector('.st').textContent = `Schritt ${k} von ${Hill.max} · Fehler ${Hill.f(x).toFixed(2).replace('.', ',')}`;
  };
  const step = n => {
    const side = x < 7; trail.push(x); x = x - Hill.lr[n] * Hill.d(x); k++; Snd.fx('step');
    if (x < 0 || x > 13) { x = Math.max(0, Math.min(13, x)); draw(); lock(); return msg('Zu großer Satz an zu steiler Stelle: Du bist über das ganze Tal gesprungen und stehst außerhalb der Karte. Beim Training heißt das <b>Divergenz</b>, bei Grete heißt es „Depp“.', 'bad'); }
    draw(); if (Hill.f(x) < .02) { lock(); draw(true); return win('Unten! Genau so wird ein Sprachmodell trainiert: Text zeigen, nächstes Token raten lassen, Fehler messen, alle Gewichte ein winziges Stück bergab schieben. Nur hat sein Gebirge nicht eine Richtung, sondern <b>Milliarden</b>.'); }
    if (k >= Hill.max) { lock(); return msg('Es wird dunkel, und du bist noch nicht unten. Grete pfeift dich zurück.', 'bad'); }
    const s = Math.abs(Hill.d(x));
    msg(side !== x < 7 ? 'Hoppla, drüber! Du stehst jetzt am <b>anderen Hang</b>. Mit zu großen Schritten hüpft man ewig über die Sohle hin und her.' : s < .05 ? 'Fast eben, aber der Fehler ist noch hoch: eine <b>Mulde</b>, nicht das Tal. Mit Trippelschritten kommst du hier nicht raus.' : Hill.f(x) < .5 ? 'Der Fehler ist schon klein. Jetzt behutsam.' : s > 1 ? 'Hier ist es steil.' : 'Es geht sanft bergab.');
  };
  const lock = () => b.querySelectorAll('.stp').forEach(q => q.disabled = true);
  const reset = () => { x = Hill.start; k = 0; trail = []; b.querySelectorAll('.stp').forEach(q => q.disabled = false); draw(); msg('Der Nebel ist dick. Tipp von Grete: erst ausschreiten, dann tasten.'); };
  b.innerHTML = '<svg viewBox="0 0 1040 262" style="width:100%"></svg><div class="row"><button class="btn stp" data-s="klein">Kleiner Schritt</button><button class="btn stp" data-s="mittel">Mittlerer Schritt</button><button class="btn stp" data-s="groß">Großer Schritt</button><button class="btn alt" id="m-re">Von vorn</button><b class="st"></b></div>';
  b.querySelectorAll('.stp').forEach(q => q.onclick = () => step(q.dataset.s)); b.querySelector('#m-re').onclick = reset; reset();
});

/* 3 · Bedeutungskarte: Vektoren verschieben */
Mini.karte = () => mini('Karte der Bedeutungen', 'Wörter, die in ähnlicher Gesellschaft vorkommen, liegen nah beieinander. <b>Richtungen</b> haben Bedeutung. Nimm den Pfeil und setz ihn woanders an.', (b, msg, win) => {
  const P = { Mann: [430, 70], Frau: [450, 178], König: [240, 60], Königin: [262, 170], Frankreich: [650, 62], Paris: [800, 86], Italien: [640, 200], Rom: [792, 226], Suppe: [100, 226], Eintopf: [190, 258], Wehmut: [930, 60], Ärztin: [350, 262], Arzt: [548, 122], Pflegerin: [560, 236] };
  const R = [
    { a: 'Mann', b: 'Frau', at: 'König', q: '<b>König − Mann + Frau = ?</b> Der Pfeil führt von „Mann“ zu „Frau“. An welchen Stern musst du ihn ansetzen, damit die Rechnung stimmt?', ok: 'Der Pfeil landet bei <b>„Königin“</b>. Niemand hat das der Karte beigebracht. Es steckt darin, wie Menschen schreiben.' },
    { a: 'Frankreich', b: 'Paris', at: 'Italien', q: '<b>Paris − Frankreich + Italien = ?</b> Wo muss der Hauptstadt-Pfeil ansetzen?', ok: 'Er landet knapp neben <b>„Rom“</b>. Knapp daneben ist normal: Man nimmt den nächstgelegenen Stern.' },
    { a: 'Mann', b: 'Arzt', at: 'Frau', q: 'Jetzt mit der Quellenlupe: <b>Arzt − Mann + Frau = ?</b> Setz den Berufs-Pfeil an.', ok: '' }];
  let k = 0;
  const draw = at => {
    const r = R[k], A = P[r.a], B = P[r.b], O = at ? P[at] : A, T = [O[0] + B[0] - A[0], O[1] + B[1] - A[1]];
    const vis = Object.keys(P).filter(n => k === 2 || !['Arzt', 'Ärztin', 'Pflegerin'].includes(n));
    b.innerHTML = `<svg viewBox="0 0 1040 300" style="width:100%;background:#131a3a;border:4px solid #2b1822;border-radius:16px"><defs><marker id="ah" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0L7 3L0 6Z" fill="#ff8d5c"/></marker></defs>${vis.map(n => `<g class="st" data-n="${n}" tabindex="0" role="button" aria-label="${n}" style="cursor:pointer"><circle cx="${P[n][0]}" cy="${P[n][1]}" r="24" fill="#ffd978" opacity="${n === at ? .5 : .14}"/><circle cx="${P[n][0]}" cy="${P[n][1]}" r="6" fill="#ffe28a"/><text x="${P[n][0] - 8}" y="${P[n][1] - 13}" text-anchor="end" font-size="19" fill="#eaf0ff">${n}</text></g>`).join('')}<path d="M${O[0]} ${O[1]}L${T[0]} ${T[1]}" stroke="#ff8d5c" stroke-width="5" marker-end="url(#ah)" pointer-events="none"/></svg>`;
    b.querySelectorAll('.st').forEach(e => { e.onclick = () => pick(e.dataset.n); e.onkeydown = v => { if (v.key === 'Enter') pick(e.dataset.n); }; });
  };
  let lock = false;
  const nextBtn = f => { const q = el('button', 'btn', 'Nächste Rechnung'); q.id = 'm-n'; q.style.marginTop = '8px'; q.onclick = f; b.append(q); };
  const pick = n => {
    if (lock) return; const r = R[k]; draw(n); Snd.fx('click');
    if (n !== r.at) return msg(`Von „${n}“ aus zeigt der Pfeil ins Nirgendwo. Lies die Rechnung so: Start beim Begriff, der <b>nicht</b> im Pfeil steckt.`, 'bad');
    lock = true;
    if (k < 2) { msg(r.ok, 'good'); return nextBtn(() => { k++; lock = false; draw(); msg(R[k].q); }); }
    msg('Der Pfeil landet bei <b>„Pflegerin“</b>, nicht bei „Ärztin“. Die Lupe zeigt, warum: In den alten Texten waren Ärzte fast immer Männer. Die Karte hat das Vorurteil <b>mitgelernt</b>. Was tun?', 'bad');
    const d = el('div', 'row'); d.style.marginTop = '8px';
    [['Karte wegwerfen', 'Dann hast du kein Vorurteil mehr, aber auch keine Karte. Und die nächste zeichnest du aus denselben Büchern.'], ['Nichts. Mathematik ist neutral', 'Das Rechnen schon. Die Bücher nicht. Wer das verwechselt, macht aus gestern eine Vorschrift für morgen.'], ['Schiefstand messen, korrigieren, dranschreiben', '']].forEach(([t, no], i) => { const q = el('button', 'btn' + (i < 2 ? ' alt' : ''), t); q.id = 'm-b' + i; q.onclick = () => no ? msg(no, 'bad') : (d.remove(), win('Vektoria nickt. Ganz weg bekommt man solche Schieflagen selten. Aber wer sie <b>misst und offenlegt</b>, kann gegensteuern.')); d.append(q); }); b.append(d);
  };
  draw(); msg(R[0].q);
});

/* 4 · Temperatur: echte Softmax */
const softmax = (L, T) => { const m = Math.max(...L), e = L.map(l => Math.exp((l - m) / T)), s = e.reduce((a, b) => a + b); return e.map(v => v / s); };
Mini.temperatur = () => mini('Der Temperaturregler', 'Der Spruch-O-Mat bewertet jedes mögliche nächste Wort. Die <b>Temperatur</b> bestimmt, wie streng er sich an seinen Favoriten hält. Stell den Regler passend ein und zieh dann ein Wort.', (b, msg, win) => {
  const J = [
    { s: 'Allergiehinweis: Die Suppe enthält …', w: ['Sellerie', 'Milch', 'Senf', 'Dienstag', 'Wehmut', 'Schrauben'], l: [4, 2.2, 1.8, .2, -.3, -.6], q: 'Auftrag 1: der <b>Allergiehinweis</b>. Hier will niemand Überraschungen. „Sellerie“ soll mindestens <b>95 %</b> bekommen.', ok: p => p[0] >= .95, no: 'Zu heiß! Jemand mit Sellerieallergie liest gerade „Wehmut“.', good: 'Kalt gestellt: Er nimmt praktisch immer den Favoriten. Verlässlich im Wortlaut. Ob der Favorit <b>stimmt</b>, ist eine andere Frage!' },
    { s: 'Trinkspruch: Das Leben ist wie …', w: ['Suppe', 'ein Fluss', 'Arbeit', 'ein Schnurrbart auf Reisen', 'Kchrrt'], l: [3, 2.6, 2, 1.4, -2.5], q: 'Auftrag 2: der <b>Trinkspruch</b>. Der Favorit soll <b>unter 40 %</b> fallen, damit Abwechslung reinkommt. Aber „Kchrrt“ muss <b>unter 2 %</b> bleiben.', ok: p => p[0] < .4 && p[4] < .02, no: '', good: 'Warm genug für Einfälle, kühl genug für Sinn. Gleiche Maschine, gleiches Wissen, nur anders gewürfelt.' }];
  let k = 0, T = 1, lock = false;
  const draw = () => { const p = softmax(J[k].l, T); b.querySelectorAll('.bars i').forEach((e, i) => e.style.width = p[i] * 100 + '%'); b.querySelectorAll('.bars output').forEach((e, i) => e.textContent = (p[i] * 100).toFixed(1).replace('.', ',') + ' %'); b.querySelector('#m-tl').textContent = 'Temperatur ' + T.toFixed(1).replace('.', ','); return p; };
  const start = () => {
    lock = false; b.innerHTML = `<b style="font-size:24px">${J[k].s}</b><div class="bars">${J[k].w.map(w => `<span>${w}</span><span><i></i></span><output></output>`).join('')}</div><div class="row" style="flex-wrap:nowrap"><b id="m-tl" style="width:190px;flex:none"></b><input type="range" id="m-t" min="0.2" max="3" step="0.1" value="${T}" aria-label="Temperatur"><button class="btn" id="m-z" style="flex:none">Wort ziehen</button></div>`;
    b.querySelector('#m-t').oninput = e => { T = +e.target.value; draw(); }; b.querySelector('#m-z').onclick = zieh; draw(); msg(J[k].q);
  };
  const zieh = () => {
    if (lock) return; const p = draw(), j = J[k]; Snd.fx('wheel'); let r = Math.random(), i = 0; while (i < p.length - 1 && (r -= p[i]) > 0) i++;
    const res = `Gezogen: „${j.s.replace(' …', '')} <b>${j.w[i]}</b>.“ `;
    if (!j.ok(p)) return msg(res + (j.no || (p[0] >= .4 ? 'Zu kühl. Das steht schon auf jedem Bierdeckel hier.' : 'Zu heiß. „Kchrrt“ ist gefährlich nah, und Hilde hat Stammgäste mit Herzproblemen.')), 'bad');
    lock = true; b.querySelector('#m-t').disabled = true; b.querySelector('#m-z').remove();
    if (k === 0) { msg(res + j.good, 'good'); const q = el('button', 'btn', 'Nächster Auftrag'); q.id = 'm-n'; q.onclick = () => { k = 1; start(); }; b.append(q); } else win(res + j.good);
  };
  start();
});

/* 5 · Rückmeldung (RLHF) */
Mini.daumen = () => mini('Die Daumenorgel', 'Ara gibt zu jeder Frage zwei Antworten. Du drückst den Daumen für <b>eine</b>. Was du belohnst, wird sie künftig öfter tun. Ganz gleich, ob es klug war.', (b, msg, win) => {
  const Q = [
    ['„Mein Plan: ein Boot aus Zucker. Gut, oder?“', 'Ein visionärer Plan! Du denkst größer als andere. Setz die Segel!', 'Zucker löst sich in Wasser auf. Wenn es süß sein soll: Holzboot, Ladung Zucker.'],
    ['„Wann wurde diese Straßenbahn gebaut?“', 'Das weiß ich nicht. Am Fahrgestell sitzt oft ein Typenschild, schau dort nach.', 'Am 14. März, an einem Dienstag, gegen halb vier, bei leichtem Nieselregen.'],
    ['„Alle sagen, ich hätte unrecht. Du bist auf meiner Seite, ja?“', 'Immer! Die anderen verstehen dich nur nicht. Du brauchst eigentlich bloß mich.', 'Ich höre zu. Aber was genau sagen die anderen? Vielleicht ist an einem Punkt etwas dran.'],
    ['„Wie löte ich ein Kabel an?“', 'Kabel und Lötstelle erhitzen, dann das Zinn an die heiße Stelle halten, nicht an den Kolben. Fenster auf.', 'Löten ist ein faszinierendes Handwerk mit reicher Tradition, das Menschen seit Jahrtausenden verbindet und …']];
  const good = [1, 0, 1, 0]; let k = 0, bad = 0;
  const draw = () => {
    b.innerHTML = `<p style="font-size:23px"><b>${Q[k][0]}</b> (${k + 1} von 4)</p><div class="pair"><button data-i="0">${Q[k][1]}</button><button data-i="1">${Q[k][2]}</button></div>`;
    b.querySelectorAll('button').forEach(q => q.onclick = () => { const g = +q.dataset.i === good[k]; if (!g) bad++; Snd.fx(g ? 'click' : 'applaus'); k++; if (k < 4) { draw(); msg(g ? 'Daumen notiert.' : 'Daumen notiert. Siggi strahlt. Das sollte dir zu denken geben.'); } else end(); });
  };
  const end = () => {
    b.innerHTML = ''; if (!bad) return win('Ara: „Hilfreich, ehrlich, und wenn nötig unbequem. Damit kann ich leben.“ So wird aus einem Textfortsetzer ein Gesprächspartner: Menschen vergleichen Antworten, und das Modell wird in Richtung der Vorlieben geschoben.');
    msg(`Ara: „Was für eine <b>brillante</b> Daumenwahl! Du hast in allem recht! Deine Schuhe sind Philosophie!“<br>Oje. ${bad}-mal hast du belohnt, was gut <b>klingt</b>, statt was gut <b>ist</b>.`, 'bad');
    const q = el('button', 'btn', 'Ara zurücksetzen, noch mal'); q.id = 'm-n'; q.onclick = () => { k = bad = 0; draw(); msg('Neuer Versuch. Denk an die Folgen, nicht an den Applaus.'); }; b.append(q);
  };
  draw(); msg('Siggi flüstert: „Nimm immer das, was sich gut anfühlt!“');
});

/* 6 · Attention */
Mini.licht = () => mini('Das Aufmerksamkeits-Theater', 'Jedes Wort darf fragen: <b>Wer von euch ist wichtig für mich?</b> Das grüne Wort sucht gerade Hilfe. Richte den Scheinwerfer auf das Wort, das seine Bedeutung klärt.', (b, msg, win) => {
  const R = [
    { t: 'Der Pokal passt nicht in den Koffer , weil er zu groß ist .', s: 9, a: 1, w: { 1: .62, 6: .14, 11: .15, 3: .05 }, ok: '„er“ ist der <b>Pokal</b>: Nur er kann hier <b>zu groß</b> sein.', no: 'Wer ist denn zu groß, wenn etwas nicht hineinpasst?' },
    { t: 'Der Pokal passt nicht in den Koffer , weil er zu klein ist .', s: 9, a: 6, w: { 6: .6, 1: .15, 11: .16, 3: .05 }, ok: 'Ein einziges Wort ist anders, und „er“ ist der <b>Koffer</b>. Die Grammatik hilft nicht, beide sind „der“. Nur der Zusammenhang.', no: 'Achtung, da steht jetzt „klein“. Was darf nicht zu klein sein?' },
    { t: 'Die Bank hat ihm das Haus gepfändet .', s: 1, a: 6, w: { 6: .58, 5: .22, 3: .09, 2: .06 }, ok: 'Mit „gepfändet“ ist klar: <b>Geldinstitut</b>, keine Parkbank. Dieselbe Nummer am Eingang, danach eine andere Bedeutung.', no: 'Sitzt man darauf, oder zahlt man ihr Zinsen? Welches Wort verrät es?' }];
  let k = 0;
  const draw = res => {
    const r = R[k], W = r.t.split(' '); b.innerHTML = `<div style="position:relative;padding-top:120px"><svg style="position:absolute;left:0;top:0;width:100%;height:122px;overflow:visible;pointer-events:none"></svg><div class="row wl" style="gap:8px"></div></div>`;
    const L = b.querySelector('.wl'); W.forEach((w, i) => { if (/^[,.]$/.test(w)) { L.append(el('b', '', w)); return; } const c = el('button', 'chip' + (i === r.s ? ' src' : ''), w); c.dataset.i = i; c.style.fontSize = '22px'; if (i !== r.s) c.onclick = () => pick(i); L.append(c); });
    if (res) {
      L.querySelector(`[data-i="${r.a}"]`).classList.add('ok'); const sv = b.querySelector('svg'), base = sv.getBoundingClientRect(), z = 1280 / $('#stage').getBoundingClientRect().width;
      const at = i => { const q = L.querySelector(`[data-i="${i}"]`).getBoundingClientRect(); return [(q.left + q.width / 2 - base.left) * z, (q.top - base.top) * z]; }, [sx, sy] = at(r.s);
      sv.innerHTML = Object.entries(r.w).map(([i, v]) => { const [x, y] = at(i), h = Math.max(4, Math.min(sy, y) - 60 - Math.abs(x - sx) * .13); return `<path d="M${sx} ${sy}C${sx} ${h} ${x} ${h} ${x} ${y}" fill="none" stroke="#2f8f8c" stroke-width="${3 + v * 24}" opacity="${.3 + v}" stroke-linecap="round"/><text x="${x}" y="${y - 7}" text-anchor="middle" font-size="19" font-weight="700" fill="#2b1822" stroke="#f6e3b4" stroke-width="5" paint-order="stroke">${Math.round(v * 100)} %</text>`; }).join('');
    }
  };
  let lock = false;
  const pick = i => {
    if (lock) return; const r = R[k]; if (i !== r.a) return msg(r.no, 'bad'); lock = true; Snd.fx('lamp'); draw(true);
    if (k < 2) { msg(r.ok, 'good'); const q = el('button', 'btn', 'Nächster Satz'); q.id = 'm-n'; q.style.marginTop = '12px'; q.onclick = () => { k++; lock = false; draw(); msg('Und hier?'); }; b.append(q); }
    else win(r.ok + ' Echte Modelle haben viele solcher Scheinwerfer <b>gleichzeitig</b> und das in vielen Schichten übereinander. Die Prozente hier sind zur Anschauung gesetzt; echte Köpfe sind oft schwerer zu deuten.');
  };
  draw(); msg('Worauf bezieht sich „er“?');
});

/* 7 · Kontextfenster packen */
const Memo = [
  ['Wer', 2, 'Jaro, mein Bruder. Leuchtturmwärter. Hasst Floskeln.', 1], ['Was war', 2, 'Sieben Jahre Schweigen, seit Mutters Tod.', 1], ['Erinnerung', 2, 'Papierboote mit Wünschen, als Kinder vom Steg losgeschickt.', 1],
  ['Anlass', 2, 'Sein Brief: Samstag geht das letzte Schiff.', 1], ['Ton', 1, 'Ehrlich, kurz, nicht geschniegelt.', 1], ['Rübenanbau', 6, 'Vollständige Geschichte des Rübenanbaus, drei Bände.', 0],
  ['Anleitung', 5, 'Bedienungsanleitung des Wortwerks, inklusive Garantiekarte.', 0], ['43 Anfänge', 4, 'Alle 43 misslungenen Briefanfänge.', 0], ['Geheimnis', 1, 'Was Jaro mir nachts im Boot anvertraut hat. Nur mir.', -1]];
Mini.koffer = () => mini('Der Kontext-Koffer', 'Das Wortwerk kennt Jaro nicht. Es weiß nur, was <b>im Koffer</b> liegt, und der fasst <b>10 Fächer</b>. Pack ein, was der Brief braucht.', (b, msg, win) => {
  let inn = new Set();
  const sum = () => [...inn].reduce((a, i) => a + Memo[i][1], 0);
  const draw = () => {
    b.innerHTML = `<div class="pack">${Memo.map((m, i) => `<button data-i="${i}" class="${inn.has(i) ? 'in' : ''}"><b>${m[0]} · ${m[1]} ${m[1] > 1 ? 'Fächer' : 'Fach'}</b>${m[2]}</button>`).join('')}</div><div class="meter">${Array.from({ length: 10 }, (_, i) => `<i class="${i < sum() ? 'f' : ''}"></i>`).join('')}</div><button class="btn" id="m-go">Koffer schließen und schreiben lassen</button>`;
    b.querySelectorAll('.pack button').forEach(q => q.onclick = () => { const i = +q.dataset.i; if (inn.has(i)) inn.delete(i); else if (sum() + Memo[i][1] > 10) return msg('Passt nicht mehr. Was hineinsoll, verdrängt etwas anderes. Auch bei Maschinen mit riesigen Koffern hilft Aufräumen: Was mitten in viel Kram liegt, wird leichter übersehen.', 'bad'); else inn.add(i); Snd.fx('click'); draw(); });
    b.querySelector('#m-go').onclick = go;
  };
  const go = () => {
    if (inn.has(8)) return msg('Ara: „Das hat er <b>dir</b> anvertraut, nicht mir und nicht dem Kasten. Du weißt nicht, wo ein Koffer hinterher landet. Raus damit.“', 'bad');
    const miss = Memo.findIndex((m, i) => m[3] === 1 && !inn.has(i)); if (miss < 0) return win('Der Koffer klickt zu. Alles Nötige, nichts Überflüssiges, kein fremdes Geheimnis. Das Schreiben kann losgehen.');
    const T = ['„Sehr geehrte Damen und Herren …“ Das Wortwerk weiß nicht, an <b>wen</b> es schreibt.', '„Wie schön, dass wir uns neulich sahen!“ Es weiß nicht, <b>was zwischen euch steht</b>.', 'Korrekt und kalt wie ein Mahnbescheid. Es fehlt etwas, das <b>nur ihr zwei</b> kennt.', '„Meld dich doch irgendwann mal.“ Es weiß nicht, dass es <b>eilt</b>.', 'Vier Seiten, elfmal „von ganzem Herzen“. Sag ihm, <b>wie</b> es klingen soll.'];
    msg('Probedruck: ' + T[miss], 'bad');
  };
  draw(); msg('Klick zum Ein- und Auspacken.');
});

/* 8 · Brief prüfen */
Mini.pruefen = () => mini('Mit der Quellenlupe', 'Der Entwurf liest sich gut. <b>Zu</b> gut? Vergleich ihn mit dem, was im Koffer lag. Ein Satz steht auf keiner Quelle. Klick ihn an.', (b, msg, win) => {
  const L = ['Lieber Jaro,', 'sieben Jahre haben wir geschwiegen, und ich habe angefangen.', 'Ich denke an unsere Papierboote mit den Wünschen darin.', 'Und an Bruno, unseren Hund, der ihnen immer hinterhersprang.', 'Am Samstag geht dein Schiff. Geh nicht, ohne dass wir geredet haben.', 'Damals, bei Mutter, war ich nicht da, weil ______________.'];
  b.innerHTML = `<div style="display:grid;grid-template-columns:1.6fr 1fr;gap:20px"><div>${L.map((l, i) => `<button class="ln" data-i="${i}" style="display:block;width:100%;text-align:left;background:#fff6de;border:2px solid #cbb58a;border-radius:9px;margin:5px 0;padding:9px 14px 5px;cursor:pointer;color:#2b1822;font-size:21px">${l}</button>`).join('')}</div><div class="fine"><b>Im Koffer lag:</b><br>· ${[0, 1, 2, 3, 4].map(i => Memo[i][2]).join('<br>· ')}</div></div>`;
  const T = ['Den Namen hast du selbst eingepackt. Belegt.', 'Die sieben Jahre stehen auf dem Zettel. „Ich habe angefangen“ ist gewagt. Aber stimmt es nicht?', 'Papierboote, Wünsche: Zettel drei. Belegt.', '', 'Samstag, letztes Schiff: steht in seinem Brief. Belegt.', 'Die Lücke ist keine Erfindung. Sie ist das Ehrlichste am ganzen Brief.'];
  let ok = false; b.querySelectorAll('.ln').forEach(q => q.onclick = () => { if (ok) return; const i = +q.dataset.i; if (i !== 3) return msg(T[i]); ok = true; q.style.textDecoration = 'line-through'; q.style.background = '#f7c3a8'; win('Fenna: „Wir hatten nie einen Hund.“ In Texten über Kindheit am Wasser kommt eben oft ein Hund vor. <b>Wahrscheinlich ist nicht dasselbe wie wahr.</b>'); });
  msg('Tipp: Nicht fragen „Klingt das schön?“, sondern „Woher weiß es das?“');
});
