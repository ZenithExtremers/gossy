'use strict';
// 効果音：音声ファイルは使わず、その場で合成する
const SFX = (() => {
  let ac = null, master = null, noiseBuf = null;
  let on = localStorage.getItem('gossy-sound') !== 'off';
  const loops = {};
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ac = new AC(); master = ac.createGain(); master.gain.value = on ? .8 : 0; master.connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  ['pointerdown', 'touchstart', 'keydown'].forEach(e => window.addEventListener(e, init, { passive: true }));
  const ok = () => ac && on;
  const T = (d = 0) => ac.currentTime + d;
  function env(g, t0, a, peak, dec, end = .0001) { g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(peak, t0 + a); g.gain.exponentialRampToValueAtTime(end, t0 + a + dec); }
  // 音のもと
  function tone(type, f0, f1, dur, vol = .3, at = 0, dest = master) {
    if (!ok()) return; const t0 = T(at), o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t0); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t0 + dur);
    env(g, t0, .005, vol, dur); o.connect(g); g.connect(dest); o.start(t0); o.stop(t0 + dur + .05); return o;
  }
  function noise(dur, vol = .3, at = 0, ftype = 'lowpass', f0 = 1000, f1 = f0, q = 1, attack = .005) {
    if (!ok()) return; const t0 = T(at), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; s.loop = true; f.type = ftype; f.Q.value = q; f.frequency.setValueAtTime(f0, t0); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    env(g, t0, attack, vol, dur); s.connect(f); f.connect(g); g.connect(master); s.start(t0, Math.random()); s.stop(t0 + attack + dur + .05);
  }
  const thud = (at = 0, v = .9) => { tone('sine', 140, 38, .45, v, at); noise(.25, v * .5, at, 'lowpass', 900, 120); };
  const glass = (at = 0) => { for (let k = 0; k < 9; k++) tone('triangle', 2500 + Math.random() * 3500, 2000 + Math.random() * 3000, .08 + Math.random() * .15, .06, at + Math.random() * .35); noise(.3, .2, at, 'highpass', 4000, 3000); };
  const crunch = (at = 0) => { noise(.35, .7, at, 'bandpass', 1800, 300, .8); thud(at, .8); };

  // ===== 画面まわり =====
  function click() { tone('square', 1800, 1400, .03, .05); }
  function buy() { for (let k = 0; k < 6; k++) tone('square', 900 + Math.random() * 1600, 900 + Math.random() * 1600, .04, .05, k * .045); tone('sine', 1320, 1320, .12, .12, .3); tone('sine', 1980, 1980, .2, .1, .38); }
  function cancel() { tone('square', 1200, 400, .14, .08); }
  function alert() { tone('sine', 70, 50, .25, .6); tone('sine', 70, 50, .25, .5, .22); tone('sawtooth', 220, 200, .18, .05); }
  function type() { tone('square', 2200 + Math.random() * 600, 2000, .015, .03); }
  function success() { [523, 659, 784, 1046].forEach((f, k) => tone('triangle', f, f, .35, .12, k * .09)); }
  function fail() { tone('sawtooth', 330, 160, .5, .1); tone('sawtooth', 311, 150, .5, .08, .05); }
  function arrest() { siren('police', 3.5); thud(0, 1); tone('sawtooth', 110, 55, 1.6, .15, .2); }
  function chime() { tone('sine', 880, 880, .3, .1); tone('sine', 1320, 1320, .4, .08, .12); }

  // ===== 街 =====
  function ambient(start) {
    if (loops.amb) { try { loops.amb.g.gain.setTargetAtTime(0, T(), .3); loops.amb.s.stop(T(1)); } catch (e) { } loops.amb = null; }
    if (!start || !ok()) return;
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; s.loop = true; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = 0; g.gain.setTargetAtTime(.09, T(), .5);
    s.connect(f); f.connect(g); g.connect(master); s.start(); loops.amb = { s, g };
    // 遠くのクラクション
    for (let k = 0; k < 3; k++) { const at = 1 + Math.random() * 6; tone('square', 415, 415, .18, .025, at); tone('square', 523, 523, .18, .02, at); }
  }
  function tick() { tone('square', 3000, 3000, .012, .05); }
  // 事故の前ぶれ（仕掛けが動き出した瞬間）
  function prelude(an) {
    if (!ok()) return;
    if (an === 'signal') { for (let k = 0; k < 6; k++) tone('square', k % 2 ? 1000 : 1200, k % 2 ? 1000 : 1200, .08, .05, k * .12); noise(.7, .5, .35, 'bandpass', 2600, 3400, 8, .05); tone('sawtooth', 120, 180, .6, .12, .2); }
    else if (an === 'gate') { for (let k = 0; k < 7; k++) { noise(.04, .4, k * .1, 'highpass', 3000); tone('square', 1600, 1600, .03, .06, k * .1); } }
    else if (an === 'fall') { noise(.8, .25, 0, 'bandpass', 300, 2200, 2, .5); tone('sine', 300, 120, .5, .05, .1); }
    else if (an === 'tread') { tone('sawtooth', 80, 900, 1, .1); noise(1, .12, 0, 'bandpass', 400, 2500, 4, .3); for (let k = 0; k < 8; k++) tone('sine', 160, 120, .05, .12, k * .12); }
    else if (an === 'drone') { const o = tone('sawtooth', 170, 90, 1, .12); noise(1, .2, 0, 'bandpass', 900, 300, 3, .2); for (let k = 0; k < 4; k++) noise(.08, .25, .2 + k * .18, 'lowpass', 600); }
    else if (an === 'door') { for (let k = 0; k < 5; k++) { tone('sine', 110, 70, .12, .5, k * .17); noise(.06, .3, k * .17, 'bandpass', 1500, 1500, 2); } }
    else if (an === 'cart') { for (let k = 0; k < 18; k++) noise(.03, .25, k * .05, 'bandpass', 2000 + Math.random() * 2000, 2000, 6); tone('sawtooth', 90, 140, .9, .05); }
    else if (an === 'splash') { tone('sawtooth', 70, 55, .7, .08); noise(.5, .25, .2, 'bandpass', 500, 200, 6); }
    else if (an === 'ball') { [0, .22, .4, .6, .75].forEach(t => tone('sine', 1800, 1200, .05, .25, t)); }
    else if (an === 'kaden') { tone('sawtooth', 60, 60, 1.2, .1); tone('square', 120, 118, 1.2, .05); noise(1, .1, .3, 'highpass', 3000, 6000, 1, .2); }
  }
  function impact(an) {
    if (!ok()) return;
    ({
      signal: () => { crunch(); glass(.05); },
      gate: () => { noise(.12, .7, 0, 'highpass', 2500); thud(.02); },
      fall: () => { crunch(); glass(.04); noise(.9, .2, .1, 'lowpass', 800, 200); },
      tread: () => { tone('sawtooth', 900, 1600, .3, .1); thud(.15); },
      drone: () => { crunch(); glass(.03); noise(1.4, .25, .05, 'lowpass', 2000, 200); },
      door: () => { thud(0, 1); noise(.1, .5, 0, 'bandpass', 900, 900, 2); },
      cart: () => { crunch(); for (let k = 0; k < 6; k++) noise(.05, .2, .2 + k * .07, 'bandpass', 3000, 3000, 6); },
      splash: () => { noise(1.2, .8, 0, 'lowpass', 3000, 300, 1, .01); tone('sine', 200, 60, .6, .4); for (let k = 0; k < 10; k++) tone('sine', 300 + Math.random() * 600, 800 + Math.random() * 900, .06, .08, .6 + k * .15); },
      ball: () => { tone('sine', 1600, 900, .06, .4); thud(.03, .7); },
      kaden: () => { for (let k = 0; k < 10; k++) noise(.05, .6, k * .06, 'highpass', 2000 + Math.random() * 4000); tone('sawtooth', 50, 40, .9, .3); },
    }[an] || (() => thud()))();
  }
  function bodyHit() { thud(0, .5); }
  function crowd() {
    if (!ok()) return;
    for (let k = 0; k < 14; k++) { const at = Math.random() * 3.5; noise(.25 + Math.random() * .3, .06, at, 'bandpass', 500 + Math.random() * 700, 400 + Math.random() * 600, 5, .05); }
    tone('sine', 900, 1400, .35, .05, .3); // 悲鳴っぽい声
  }
  function siren(kind = 'amb', dur = 4) {
    if (!ok()) return; const t0 = T(), o = ac.createOscillator(), g = ac.createGain();
    o.type = 'triangle';
    if (kind === 'amb') { for (let k = 0; k * .65 < dur; k++) o.frequency.setValueAtTime(k % 2 ? 770 : 960, t0 + k * .65); }
    else { for (let k = 0; k < dur / 1.2; k++) { o.frequency.setValueAtTime(700, t0 + k * 1.2); o.frequency.linearRampToValueAtTime(1300, t0 + k * 1.2 + .6); o.frequency.linearRampToValueAtTime(700, t0 + k * 1.2 + 1.2); } }
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.07, t0 + dur * .6); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + .1);
  }
  function cricket() { for (let k = 0; k < 3; k++) for (let j = 0; j < 4; j++) tone('sine', 4200, 4200, .025, .05, .9 + k * .6 + j * .045); }

  // ===== ゴッシーの笑い =====
  function laugh() {
    if (!ok()) return;
    // 低いうなり（不協和な2音）
    const t0 = T(), g = ac.createGain(); g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.14, t0 + 2.5); g.gain.exponentialRampToValueAtTime(.0001, t0 + 7.5); g.connect(master);
    for (const f of [55, 58.3, 110.5]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 300; o.connect(lp); lp.connect(g); o.start(t0); o.stop(t0 + 7.6); }
    // 「…フッ」：鼻で笑う息
    noise(.18, .35, 1.1, 'bandpass', 1400, 700, 3, .02);
    // 「フフ…フフフフフ…」：息まじりの低い笑い
    const ha = [2.0, 2.25, 2.7, 2.88, 3.06, 3.24, 3.42];
    ha.forEach((at, k) => { noise(.13, .3, at, 'bandpass', 900 - k * 40, 500, 4, .015); tone('sine', 130 - k * 4, 105 - k * 4, .14, .12, at); });
    // 締めの不気味な和音
    [[146.8, 0], [155.6, 0], [207.7, .05], [3520, .1]].forEach(([f, d]) => tone(f > 1000 ? 'sine' : 'triangle', f, f * .99, 2.4, f > 1000 ? .02 : .08, 3.3 + d));
    noise(2.2, .12, 3.3, 'bandpass', 200, 2000, 1, .8);
  }
  function setOn(v) { on = v; localStorage.setItem('gossy-sound', v ? 'on' : 'off'); if (master) master.gain.value = v ? .8 : 0; if (!v) ambient(false); }
  return { click, buy, cancel, alert, type, success, fail, arrest, chime, ambient, tick, prelude, impact, bodyHit, crowd, siren, cricket, laugh, setOn, get on() { return on; } };
})();
