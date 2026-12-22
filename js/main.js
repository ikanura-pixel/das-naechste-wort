'use strict';
/* Titel, Menüs, Notizbuch, Start */
{
  const O = $('#overlay');
  const close = () => { O.className = ''; O.innerHTML = ''; };
  const sheet = (title, html) => { O.className = 'on'; O.innerHTML = `<div class="card"><h2>${title}</h2><button class="x" aria-label="Schließen">✕</button><div class="scroll">${html}</div></div>`; O.querySelector('.x').onclick = () => { Snd.fx('click'); titled ? titleScreen() : close(); }; return O.querySelector('.scroll'); };
  let titled = true;
  const when = o => `${new Date(o.d).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })} · ${Math.floor(o.t / 60)} Min. gespielt`;
  const startState = o => { titled = false; close(); loadState(o); };

  function titleScreen() {
    titled = true; playing = false; epoch++; busy = false; Snd.hush(); $('#dlg').className = ''; $('#mini').className = ''; $('#stage').classList.add('nobar'); Snd.music('titel');
    const a = readSlot('auto'); O.className = 'on';
    O.innerHTML = `<div id="title">${Art.title()}<h1>Das nächste<br>Wort</h1><p class="sub">Ein Point-and-Click-Adventure über Maschinen, die reden, und Menschen, die es nicht tun.</p><nav>${a ? '<button class="btn alt" id="t-c">Weiterspielen</button>' : ''}<button class="btn" id="t-n">Neues Spiel</button><button class="btn" id="t-l">Spielstände</button><button class="btn" id="t-o">Einstellungen</button></nav></div>`;
    if (a) $('#t-c').onclick = () => { Snd.fx('good'); startState(a); };
    $('#t-n').onclick = () => { Snd.fx('door'); howTo(); }; $('#t-l').onclick = saves; $('#t-o').onclick = settings;
  }
  function howTo() {
    O.innerHTML = ''; const b = sheet('Bevor es losgeht', `<p><b>Linksklick</b>: hingehen, benehmen, benutzen, reden. <b>Rechtsklick</b> (oder lange tippen): genau ansehen. Lohnt sich fast immer.</p><p><b>Gegenstand anklicken</b>, dann ein Ziel in der Szene. <b>Doppelklick</b>: rennen. <b>Leertaste</b>: zeigt alles, was man anklicken kann.</p><p><b>Dialoge</b> laufen nie weg: Es geht erst weiter, wenn du klickst. Unter „Protokoll“ kannst du alles nachlesen.</p><p><b>Hinweis</b> gibt dir einen Hinweis, beim zweiten Mal einen deutlicheren.</p><p>Die Rätsel beruhen auf echten Verfahren und Studien. Was das Spiel vereinfacht, steht mit Quelle im <b>Notizbuch</b>. Gespeichert wird automatisch, dazu gibt es sechs eigene Plätze.</p><button class="btn" id="h-go">Verstanden. Rein in den Schrott!</button>`.replace('benehmen', 'nehmen'));
    b.querySelector('#h-go').onclick = () => { startState(fresh()); run(f2 => Scenes.werkstatt.enter(f2)); };
  }
  function saves() {
    const ro = titled, a = readSlot('auto'); const row = (k, n, o) => `<div class="slot"><div><b>${n}</b>${o ? esc(Scenes[o.scene].name) + '<br>' + when(o) : 'leer'}</div>${ro || k === 'auto' ? '' : `<button class="btn alt" data-s="${k}">Speichern</button>`}${o ? `<button class="btn" data-l="${k}">Laden</button>` : ''}</div>`;
    const b = sheet('Spielstände', `<div class="slots">${row('auto', 'Automatisch', a)}${[1, 2, 3, 4, 5, 6].map(i => row('slot' + i, 'Platz ' + i, readSlot('slot' + i))).join('')}</div><h3>Spielstand mitnehmen</h3><p class="fine">Spielstände liegen in diesem Browser. Für ein anderes Gerät: Code kopieren und dort einfügen.</p><textarea id="s-code" aria-label="Spielstand-Code"></textarea><div class="row" style="margin-top:8px">${ro ? '' : '<button class="btn alt" id="s-ex">Code erzeugen</button>'}<button class="btn" id="s-im">Code laden</button><b id="s-m"></b></div>`);
    b.querySelectorAll('[data-s]').forEach(q => q.onclick = () => { const ok = saveSlot(q.dataset.s.slice(4)); Snd.fx(ok ? 'good' : 'bad'); saves(); $('#s-m').textContent = ok ? 'Gespeichert.' : 'Der Browser lässt kein Speichern zu. Nutze bitte den Code.'; });
    b.querySelectorAll('[data-l]').forEach(q => q.onclick = () => { const o = readSlot(q.dataset.l); if (o) startState(o); });
    if (!ro) $('#s-ex').onclick = () => { const t = $('#s-code'); t.value = btoa(unescape(encodeURIComponent(lastSnap))); t.select(); try { navigator.clipboard.writeText(t.value).then(() => $('#s-m').textContent = 'Kopiert.', () => { }); } catch (e) { } };
    $('#s-im').onclick = () => { try { const o = JSON.parse(decodeURIComponent(escape(atob($('#s-code').value.trim())))); if (!Scenes[o.scene] || !Array.isArray(o.inv) || o.inv.some(i => !Items[i])) throw 0; startState(o); } catch (e) { $('#s-m').textContent = 'Das ist kein gültiger Code.'; Snd.fx('bad'); } };
  }
  function settings() {
    const nat = Snd.voices().length; const b = sheet('Einstellungen', `<div class="set">${[['music', 'Musik'], ['sfx', 'Geräusche'], ['voice', 'Stimmen']].map(([k, n]) => `<label for="o-${k}">${n}</label><input type="range" id="o-${k}" data-k="${k}" min="0" max="1" step=".05" value="${Opt[k]}">`).join('')}<label for="o-sp">Texttempo</label><input type="range" id="o-sp" min="1" max="4" step="1" value="${Opt.speed}"></div>
    <h3>Gesprochene Dialoge</h3><p>${nat ? `Dein Browser hat ${nat} natürlich klingende deutsche Stimme${nat > 1 ? 'n' : ''}. Bei Online-Stimmen wird der Dialogtext zur Umwandlung an den Anbieter des Browsers geschickt.` : 'Dieser Browser bietet keine natürlich klingende deutsche Stimme. Statt einer Roboterstimme murmeln die Figuren wie kleine Instrumente. Mit Microsoft Edge bekommst du in der Regel natürliche Stimmen.'}</p><div class="row">${nat ? `<button class="btn ${Opt.tts ? '' : 'alt'}" id="o-tts">Vorlesen: ${Opt.tts ? 'an' : 'aus'}</button>` : ''}<button class="btn ${Opt.blip ? '' : 'alt'}" id="o-bl">Murmeln: ${Opt.blip ? 'an' : 'aus'}</button>${titled ? '' : '<button class="btn alt" id="o-ti">Zum Titelbild</button>'}</div>`);
    b.querySelectorAll('[data-k]').forEach(q => q.oninput = () => { Opt[q.dataset.k] = +q.value; saveOpt(); }); b.querySelector('#o-sp').oninput = e => { Opt.speed = +e.target.value; saveOpt(); };
    if (nat) $('#o-tts').onclick = () => { Opt.tts = !Opt.tts; saveOpt(); Snd.hush(); settings(); }; $('#o-bl').onclick = () => { Opt.blip = !Opt.blip; saveOpt(); settings(); }; if (!titled) $('#o-ti').onclick = titleScreen;
  }
  const noteHTML = id => { const n = Notes[id]; return `<div class="note"><h3>${n.t}</h3><p>${n.x}</p><p class="fine"><b>Vereinfacht:</b> ${n.k}</p><small>Quelle: <a href="${n.u}" target="_blank" rel="noopener">${n.q}</a></small></div>`; };
  function book() { $('#b-buch').classList.remove('new'); Snd.fx('page'); const all = Object.keys(Notes); sheet(`Fennas Notizbuch (${S.notes.length} von ${all.length})`, S.notes.length ? [...S.notes].reverse().map(noteHTML).join('') + (S.notes.length < all.length ? '<p class="fine">Manche Einträge gibt es nur, wenn man Dinge genau ansieht oder nachfragt.</p>' : '') : '<p>Noch leer. Kommt Zeit, kommt Tinte.</p>'); }
  function logbook() { const b = sheet('Protokoll', Log.length ? Log.map(([w, t]) => `<p>${WHO[w] ? `<b>${WHO[w][0]}:</b> ` : ''}${WHO[w] ? esc(t) : `<i>${esc(t)}</i>`}</p>`).join('') : '<p>Noch hat niemand etwas gesagt. Genieß es.</p>'); b.scrollTop = b.scrollHeight; }

  window.credits = k => new Promise(() => {
    const all = Object.keys(Notes), miss = all.filter(n => !S.notes.includes(n)); titled = true; playing = false; Snd.music('titel');
    const b = sheet('Ende. Oder: das nächste Wort hast du.', `<p style="font-size:23px">Fenna repariert jetzt auch Leuchttürme. Jaro hat das Schiff ohne sich fahren lassen. Das Wortwerk schreibt Beipackzettel, hilft Pim beim Nachfragen und lässt Lücken, wo es nichts weiß.</p><p style="font-size:23px">Bleibt der Widerspruch: Kann eine Maschine uns menschlicher machen? Von allein nicht. Aber sie kann Mühe abnehmen, die keine braucht, und auf jemanden zeigen, der wartet. <b>Hingehen musst du selbst.</b></p><p><b>Falls dir gerade jemand eingefallen ist:</b> Dreiundvierzig Anfänge sind nicht nötig. Einer reicht.</p><h3>Was du mitnimmst (${S.notes.length} von ${all.length} Notizen)</h3>${S.notes.map(noteHTML).join('')}${miss.length ? `<h3>Noch nicht entdeckt</h3><p>${miss.map(m => Notes[m].t).join(' · ')}</p>` : '<p><b>Alle Notizen gefunden!</b> Ara ist beeindruckt. Und sagt es ehrlich.</p>'}<button class="btn" id="c-t">Zum Titelbild</button>`);
    $('#c-t').onclick = titleScreen;
  });

  // Bedienleiste
  const hb = [['b-ara', 'Hinweis', () => { if (!busy) run(hint); }], ['b-look', 'Ansehen', () => { lookMode = !lookMode; $('#b-look').classList.toggle('on', lookMode); }], ['b-show', 'Zeigen', () => reveal(true)], ['b-buch', 'Notizen', book], ['b-log', 'Protokoll', logbook], ['b-save', 'Speichern', saves], ['b-opt', 'Menü', settings]];
  hb.forEach(([id, n, fn]) => { const b = el('button', 'hb', n); b.id = id; b.onclick = e => { e.stopPropagation(); Snd.fx('click'); fn(); b.blur(); }; $('#hud').append(b); });
  let rv; const reveal = auto => { const w = $('#world'); w.classList.add('showall'); clearTimeout(rv); if (auto) rv = setTimeout(() => w.classList.remove('showall'), 2600); };

  // Eingaben
  $('#world').onclick = e => { if (busy) { if (advance) advance(); } else groundClick(e); };
  $('#stage').oncontextmenu = e => { if (!e.target.closest('textarea,a')) e.preventDefault(); if (selItem) deselect(); };
  addEventListener('pointerdown', () => Snd.init(), true); addEventListener('keydown', () => Snd.init(), true);
  addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; const ov = O.className === 'on', mi = $('#mini').className === 'on';
    if (e.key === 'Escape') { if (ov) O.querySelector('.x') && O.querySelector('.x').click(); else if (!mi && playing) settings(); }
    else if (ov || mi) return;
    else if (e.key === ' ' || e.key === 'Enter') { if (e.target.tagName === 'BUTTON' && e.target.closest('#dlg')) return; if (busy && advance) { e.preventDefault(); advance(); } else if (!busy && e.key === ' ') { e.preventDefault(); reveal(); } }
    else if (/^[1-9]$/.test(e.key)) { const q = $('#dlg').querySelectorAll('.ch-list button')[e.key - 1]; if (q) q.click(); }
    else if (e.key === 'h' && !busy) run(hint); else if (e.key === 'n') book();
  });
  addEventListener('keyup', e => { if (e.key === ' ') $('#world').classList.remove('showall'); });

  const fit = () => { const w = $('#wrap').clientWidth, h = $('#wrap').clientHeight, k = Math.min(w / 1280, h / 720); $('#stage').style.transform = `translate(${(w - 1280 * k) / 2}px,${(h - 720 * k) / 2}px) scale(${k})`; };
  addEventListener('resize', fit); new ResizeObserver(fit).observe($('#wrap')); fit(); saveOpt();

  const start = d => { titleScreen(); if (d && d.s) try { startState(JSON.parse(d.s)); } catch (e) { titleScreen(); } };
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ s: playing ? lastSnap : null }));
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
}
