'use strict';
/* Klang: alles wird live erzeugt, es gibt keine Audiodateien. */
const Snd = (() => {
  let ctx, mus, sfxB, voxB, noiseBuf, timer, theme = null, step = 0, next = 0;
  const vol = { music: .5, sfx: .7, voice: .6 };
  const hz = m => 440 * 2 ** ((m - 69) / 12);

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
    [mus, sfxB, voxB] = [0, 0, 0].map(() => { const g = ctx.createGain(); g.connect(comp); return g; });
    // kleiner Hall für die Musik
    const d = ctx.createDelay(1), fb = ctx.createGain(), wet = ctx.createGain();
    d.delayTime.value = .27; fb.gain.value = .33; wet.gain.value = .3;
    mus.connect(d); d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(comp);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const a = noiseBuf.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    setVol(); next = ctx.currentTime + .1; timer = setInterval(sched, 60);
  }
  function setVol() { if (ctx) { mus.gain.value = vol.music * .5; sfxB.gain.value = vol.sfx; voxB.gain.value = vol.voice * .6; } }

  function tone(bus, type, f, t, dur, g, o = {}) {
    const os = ctx.createOscillator(), a = ctx.createGain(); os.type = type;
    os.frequency.setValueAtTime(f, t); if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    if (o.det) os.detune.value = o.det;
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + (o.att || .008)); a.gain.exponentialRampToValueAtTime(.0008, t + dur);
    let out = os;
    if (o.lp) { const fl = ctx.createBiquadFilter(); fl.type = o.ft || 'lowpass'; fl.frequency.setValueAtTime(o.lp, t); if (o.lpTo) fl.frequency.linearRampToValueAtTime(o.lpTo, t + dur * .6); fl.Q.value = o.q || 1; os.connect(fl); out = fl; }
    out.connect(a); a.connect(bus); os.start(t); os.stop(t + dur + .03);
  }
  function noise(bus, t, dur, g, f, type = 'bandpass', q = 1, to) {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), a = ctx.createGain();
    s.buffer = noiseBuf; s.loop = true; fl.type = type; fl.frequency.setValueAtTime(f, t); if (to) fl.frequency.exponentialRampToValueAtTime(to, t + dur); fl.Q.value = q;
    a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0008, t + dur);
    s.connect(fl); fl.connect(a); a.connect(bus); s.start(t, Math.random() * .5); s.stop(t + dur);
  }

  const FX = {
    step: t => noise(sfxB, t, .07, .16, 260 + Math.random() * 160, 'lowpass'),
    click: t => { noise(sfxB, t, .03, .3, 2400); tone(sfxB, 'square', 520, t, .04, .05); },
    page: t => noise(sfxB, t, .22, .25, 1800, 'bandpass', .7, 5200),
    pick: t => [0, .07, .14].forEach((d, i) => tone(sfxB, 'triangle', hz([67, 71, 76][i]), t + d, .2, .22)),
    good: t => [60, 64, 67, 72, 76].forEach((n, i) => { tone(sfxB, 'triangle', hz(n), t + i * .09, .5, .22); tone(sfxB, 'sawtooth', hz(n - 12), t + i * .09, .3, .05, { lp: 1200 }); }),
    bad: t => [55, 51].forEach((n, i) => tone(sfxB, 'sawtooth', hz(n), t + i * .19, .28, .16, { lp: 700, to: hz(n - 2) })),
    door: t => { tone(sfxB, 'sawtooth', 190, t, .45, .07, { to: 310, lp: 1500, q: 9, ft: 'bandpass' }); noise(sfxB, t + .45, .16, .5, 170, 'lowpass'); },
    clank: t => { [830, 1240, 2110].forEach((f, i) => tone(sfxB, 'square', f, t, .3 - i * .06, .06)); noise(sfxB, t, .06, .4, 3200); },
    crank: t => { for (let i = 0; i < 7; i++) { noise(sfxB, t + i * .11, .06, .3, 900 + i * 60, 'bandpass', 4); tone(sfxB, 'sawtooth', 90 + (i % 2) * 24, t + i * .11, .1, .1, { lp: 500 }); } },
    squawk: t => { tone(sfxB, 'sawtooth', 900, t, .13, .14, { to: 1500, lp: 2300, ft: 'bandpass', q: 3 }); tone(sfxB, 'sawtooth', 1400, t + .15, .26, .15, { to: 520, lp: 1900, ft: 'bandpass', q: 3 }); },
    oil: t => [0, .16, .32].forEach(d => tone(sfxB, 'sine', 300, t + d, .1, .25, { to: 720 })),
    bubble: t => { for (let i = 0; i < 8; i++) tone(sfxB, 'sine', 180 + Math.random() * 260, t + i * .08, .09, .16, { to: 620 }); },
    steam: t => noise(sfxB, t, 1.1, .3, 3800, 'highpass', .6),
    boot: t => { tone(sfxB, 'sawtooth', 42, t, 2.4, .25, { to: 150, lp: 260, lpTo: 1600 }); for (let i = 0; i < 14; i++) noise(sfxB, t + .3 + i * (.2 - i * .008), .05, .25, 1500 + i * 90, 'bandpass', 5); [60, 67, 72, 76].forEach((n, i) => tone(sfxB, 'triangle', hz(n), t + 2 + i * .1, .7, .16)); },
    type: t => { for (let i = 0; i < 16; i++) noise(sfxB, t + i * .07 + Math.random() * .03, .03, .3, 2200 + Math.random() * 1200, 'bandpass', 3); tone(sfxB, 'sine', 2093, t + 1.25, .6, .16); },
    water: t => { noise(sfxB, t, 1.4, .28, 500, 'lowpass', 1, 1100); FX.bubble(t + .3); },
    wind: t => noise(sfxB, t, 2.4, .4, 380, 'bandpass', 2, 1300),
    horn: t => [46, 53].forEach(n => tone(sfxB, 'sawtooth', hz(n), t, 1.6, .15, { lp: 420, att: .15 })),
    lamp: t => { noise(sfxB, t, .05, .5, 1600); tone(sfxB, 'sine', 120, t + .04, .7, .13); },
    wheel: t => { for (let i = 0; i < 9; i++) tone(sfxB, 'square', 1100, t + i * i * .011, .02, .1); tone(sfxB, 'triangle', 1320, t + .95, .3, .18); },
    applaus: t => { for (let i = 0; i < 40; i++) noise(sfxB, t + Math.random() * 1.2, .03, .13, 1200 + Math.random() * 1400, 'bandpass', 2); },
    radio: t => { noise(sfxB, t, 1.8, .14, 2600, 'bandpass', 3, 900); [69, 72, 76, 74].forEach((n, i) => tone(sfxB, 'triangle', hz(n), t + 1 + i * .3, .6, .11, { lp: 1500, ft: 'bandpass' })); }
  };
  function fx(n) { if (ctx && FX[n]) FX[n](ctx.currentTime + .01); }

  /* Musik: Stufen einer Tonleiter in Achteln; '.' = Pause */
  const MIN = [0, 2, 3, 5, 7, 8, 10], DOR = [0, 2, 3, 5, 7, 9, 10], MAJ = [0, 2, 4, 5, 7, 9, 11];
  const T = {
    titel: { bpm: 104, r: 50, sc: MIN, lead: 'acc', pr: [0, 5, 3, 4], oom: 1, m: '7.4 .5 4.2 .4 . 5.7 .5 4.3 .2 . 3.5 .7 8.7 .5 . 4.6 .8 7.. .. .' },
    werkstatt: { bpm: 92, r: 50, sc: DOR, lead: 'pl', pr: [0, 3, 0, 4], oom: 1, m: '4..2 0... 2.45 ..4. 5..4 2... 1.20 ....' },
    markt: { bpm: 118, r: 52, sc: DOR, lead: 'acc', pr: [0, 0, 3, 4], oom: 1, m: '4.45 7.5. 4.2. 0... 5.57 9.7. 8.6. 4...' },
    kneipe: { bpm: 126, r: 48, sc: MAJ, lead: 'acc', pr: [0, 4, 4, 0], oom: 1, m: '2.4. 7.4. 6.4. 1... 1.3. 6.8. 7.4. 2...' },
    hafen: { bpm: 72, r: 45, sc: MIN, lead: 'bell', pr: [0, 5, 2, 6], m: '4... ..7. 5... .... 4... 2... 3.1. ....' },
    sternwarte: { bpm: 66, r: 53, sc: [0, 2, 4, 6, 7, 9, 11], lead: 'bell', pr: [0, 1, 0, 4], m: '7..9 ..b. 8... ..5. 7..4 ..6. 5... ....' },
    innen: { bpm: 84, r: 43, sc: [0, 2, 3, 6, 7, 8, 11], lead: 'pl', pr: [0, 0, 1, 4], m: '0.4. 7.4. 3.6. ..2. 0.4. 9.7. 6... ....' },
    turm: { bpm: 60, r: 50, sc: MAJ, lead: 'bell', pr: [0, 5, 3, 4], m: '4... 2... 7... 5.4. 3... 5... 1.2. ....' }
  };
  for (const k in T) T[k].seq = [...T[k].m.replace(/ /g, '')].map(c => c === '.' ? null : parseInt(c, 16));
  const deg = (th, d) => th.r + th.sc[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7);
  function sched() {
    if (!ctx || !theme || ctx.state !== 'running') { if (ctx) next = ctx.currentTime + .1; return; }
    if (next < ctx.currentTime) next = ctx.currentTime + .05;
    while (next < ctx.currentTime + .25) {
      const th = theme, e = 30 / th.bpm, s = step % 64, bar = Math.floor(s / 8) % 4, b = s % 8, ch = th.pr[bar], t = next + (b % 2 ? e * .12 : 0);
      if (th.oom) {
        if (b === 0 || b === 4) tone(mus, 'triangle', hz(deg(th, ch + (b ? 4 : 0)) - 12), t, e * 1.7, .34);
        if (b % 4 === 2) [0, 2, 4].forEach(i => tone(mus, 'sawtooth', hz(deg(th, ch + i)), t, e * .8, .045, { lp: 1300 }));
        if (b % 2) noise(mus, t, .04, .05, 6000, 'highpass');
      } else if (b === 0) {
        [0, 2, 4].forEach(i => tone(mus, 'sawtooth', hz(deg(th, ch + i)), t, e * 9, .035, { lp: 420, att: 1, det: i * 4 }));
        tone(mus, 'sine', hz(deg(th, ch) - 12), t, e * 7, .26, { att: .1 });
      } else if (b % 2 === 0) tone(mus, 'triangle', hz(deg(th, ch + [0, 2, 4, 7][b / 2]) + 12), t, e * 3, .035);
      // Melodie pausiert jede dritte Runde, damit sie nicht nervt
      const n = th.seq[s % th.seq.length], quiet = Math.floor(step / 64) % 3 === 2;
      if (n != null && !quiet) {
        const f = hz(deg(th, n) + 12);
        if (th.lead === 'acc') [-7, 7].forEach(d => tone(mus, 'sawtooth', f, t, e * 1.9, .05, { lp: 2100, det: d, att: .03 }));
        else if (th.lead === 'pl') tone(mus, 'triangle', f, t, e * 2.2, .16);
        else { tone(mus, 'sine', f, t, e * 6, .13); tone(mus, 'sine', f * 2.76, t, e * 2, .025); }
      }
      next += e; step++;
    }
  }
  function music(n) { const th = T[n] || null; if (th !== theme) { theme = th; step = 0; } }

  /* Stimmen: „Instrumentenstimmen“ (weiches Gemurmel) oder, wenn vorhanden, natürliche Systemstimmen. */
  const INSTR = { F: [330, 'triangle'], A: [620, 'sawtooth'], H: [205, 'sawtooth'], P: [150, 'sawtooth'], K: [470, 'triangle'], G: [185, 'triangle'], V: [360, 'sine'], S: [240, 'sawtooth'], E: [290, 'sine'], J: [130, 'triangle'], W: [98, 'sine'] };
  function blip(who, ch) {
    const v = INSTR[who]; if (!ctx || !v || !/[a-zäöüß]/i.test(ch)) return;
    const vow = 'aeiouäöü'.indexOf(ch.toLowerCase()), f = v[0] * (1 + (Math.random() - .5) * .22), t = ctx.currentTime + .01;
    const fm = [900, 620, 420, 560, 380, 800, 520, 400][vow < 0 ? 3 : vow];
    tone(voxB, v[1], f, t, .13, who === 'A' ? .16 : .3, { to: f * .93, lp: fm * 1.1, lpTo: fm * 2.1, q: 2.5, att: .018 });
  }
  const FEM = /katja|amala|seraphina|ingrid|leni|anna|petra|helena|elke|gisela|klarissa|louisa|maja|tanja|marlene|vicki/i;
  let natural = [];
  function voices() {
    try { natural = speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang) && /natural|premium|enhanced|erweitert|siri/i.test(v.name)); } catch (e) { natural = []; }
    return natural;
  }
  try { voices(); speechSynthesis.addEventListener('voiceschanged', voices); } catch (e) { }
  const CAST = { F: ['f', 0, 1.06, 1.04], A: ['f', 1, 1.45, 1.1], H: ['f', 2, .82, .97], P: ['m', 0, .95, .96], K: ['f', 3, 1.4, 1.05], G: ['f', 2, .7, .88], V: ['f', 1, .95, .95], S: ['m', 1, 1.15, 1.12], E: ['f', 0, .9, .85], J: ['m', 2, .85, .93], W: ['m', 3, .75, .86] };
  function speak(who, text) {
    const c = CAST[who]; if (!c || !voices().length) return false;
    try {
      speechSynthesis.cancel();
      const pool = natural.filter(v => (c[0] === 'f') === FEM.test(v.name)), p = pool.length ? pool : natural;
      const u = new SpeechSynthesisUtterance(text.replace(/[„“»«*]/g, '')); u.voice = p[c[1] % p.length]; u.lang = u.voice.lang; u.pitch = c[2]; u.rate = c[3]; u.volume = Math.min(1, vol.voice * 1.3);
      speechSynthesis.speak(u); return true;
    } catch (e) { return false; }
  }
  function hush() { try { speechSynthesis.cancel(); } catch (e) { } }
  return { init, fx, music, blip, speak, hush, vol, setVol, voices, themes: Object.keys(T), fxNames: Object.keys(FX) };
})();
