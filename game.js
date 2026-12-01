'use strict';
/* ================= 基本 ================= */
const $ = (s, p = document) => p.querySelector(s);
function rng(seed) { let a = seed >>> 0; return function () { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const pick = (r, a) => a[Math.floor(r() * a.length)];
const shuffle = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hstr = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const yen = n => '¥' + Math.round(n).toLocaleString();

const DOW = ['月', '火', '水', '木', '金', '土', '日'];
const HN = 18; // 6時〜23時
const PL = {
  home: { n: '自宅', g: '宅', e: '🏠', c: '#7fd1ff', b: [0, 3] },
  cross: { n: '交差点', g: '交', e: '🚦', c: '#ff7070', b: null },
  station: { n: '駅', g: '駅', e: '🚉', c: '#c49bff', b: [1, 1] },
  office: { n: '会社', g: '社', e: '🏢', c: '#9fa8ff', b: [3, 0] },
  cafe: { n: 'カフェ', g: '喫', e: '☕', c: '#e0a96d', b: [2, 0] },
  gym: { n: 'ジム', g: 'ジ', e: '🏋️', c: '#39ff7a', b: [2, 2] },
  izakaya: { n: '居酒屋', g: '酒', e: '🏮', c: '#ff9f40', b: [1, 2] },
  hospital: { n: '病院', g: '病', e: '🏥', c: '#f2f2f2', b: [3, 2] },
  park: { n: '公園', g: '園', e: '🌳', c: '#6fdc8c', b: [0, 1] },
  super: { n: 'スーパー', g: 'ス', e: '🛒', c: '#ffd84d', b: [1, 3] },
  hobby: { n: '趣味', g: '趣', e: '🎯', c: '#ff7ad9', b: [3, 3] },
  moving: { n: '移動中', g: '移', c: '#5f7f68', pseudo: 1 },
  exercise: { n: '運動中', g: '運', c: '#b6f5b6', pseudo: 1 },
  away: { n: '遠方', g: '遠', c: '#777', pseudo: 1 },
};
const REAL = ['home', 'cross', 'station', 'office', 'cafe', 'gym', 'izakaya', 'hospital', 'park', 'super', 'hobby'];
const HOBBIES = [
  { n: 'カラオケ', e: '🎤', acc: 'ミラーボールの落下', fx: '🪩', an: 'fall' },
  { n: '釣り堀', e: '🎣', acc: '桟橋の崩落', fx: '🌊', an: 'splash' },
  { n: 'ゴルフ練習場', e: '⛳', acc: '打球の跳ね返り', fx: '⚪', an: 'ball' },
];
const ACCS = [
  { p: 'cross', n: '信号の誤作動', cost: 300, wit: .25, fx: '🚦', an: 'signal' },
  { p: 'station', n: '自動改札の暴走', cost: 350, wit: .3, fx: '🎫', an: 'gate' },
  { p: 'office', n: 'エレベーターの急降下', cost: 500, wit: .1, fx: '🛗', an: 'fall' },
  { p: 'cafe', n: '看板の落下', cost: 250, wit: .15, fx: '🪧', an: 'fall' },
  { p: 'gym', n: 'ランニングマシンの暴走', cost: 300, wit: .15, fx: '🏃', an: 'tread' },
  { p: 'izakaya', n: '配達ドローンの墜落', cost: 350, wit: .2, fx: '📦', an: 'drone' },
  { p: 'izakaya', n: '提灯の落下', cost: 200, wit: .25, fx: '🏮', an: 'fall' },
  { p: 'hospital', n: '自動ドアの誤作動', cost: 300, wit: .12, fx: '🚪', an: 'door' },
  { p: 'park', n: '配達ドローンの墜落', cost: 300, wit: .08, fx: '📦', an: 'drone' },
  { p: 'super', n: '暴走ショッピングカート', cost: 200, wit: .18, fx: '🛒', an: 'cart' },
  { p: 'home', n: 'スマート家電の反乱', cost: 450, wit: .03, fx: '🤖', an: 'kaden' },
  { p: 'hobby', n: null, cost: 350, wit: .12, fx: null },
];
const SEI = ['黒川', '金森', '毒島', '大黒', '鬼塚', '闇野', '欲田', '蛇沼', '牙山', '銭田', '腹黒', '強羅', '貪田', '悪原'];
const MEI = ['権蔵', '銀次', '玲子', '剛', '美津子', '鉄男', '麗華', '三郎', '紅', '金治', '蘭', '丈', '百合', '虎彦'];
const JOBS = [
  { j: '悪徳不動産屋', c: '老人ホームの土地を三回売った' },
  { j: '闇金の社長', c: '利息が一晩で倍になる契約書を作った' },
  { j: '詐欺グループの幹部', c: '「孫です」電話を年に三千件かけさせた' },
  { j: '汚職議員の秘書', c: '公園の予算で別荘を建てた' },
  { j: '産廃の不法投棄業者', c: '川を一本、静かに埋め立てた' },
  { j: '偽ブランドの密輸商', c: 'ロゴが一文字違うバッグを十万個売った' },
  { j: '悪質な転売屋', c: '町じゅうの風邪薬を買い占めて十倍で売った' },
  { j: '霊感商法の教祖', c: 'ただの水を一本三万円で売った' },
  { j: '保険金詐欺師', c: '書類の上で三回死んで三回生き返った' },
  { j: '違法カジノの胴元', c: 'サイコロに鉛を仕込んで町を一つ破産させた' },
];
const SRC = {
  gps: { n: '位置の履歴', d: '1時間ごとの居場所。抜けと、ありえない場所への「飛び」が混ざる', lo: { cost: 450, sus: 9, miss: .35, err: .14, acc: .75 }, hi: { cost: 950, sus: 15, miss: .08, err: .02, acc: .97 } },
  shop: { n: '買い物の記録', d: '店・駅での支払い。滞在中に1回だけ記録。時刻がずれることがある', lo: { cost: 250, sus: 5, miss: .3, err: .3, acc: .7 }, hi: { cost: 600, sus: 9, miss: .05, err: .05, acc: .95 } },
  steps: { n: '歩数計', d: '場所はわからない。歩いている時間と、運動している時間だけがわかる', lo: { cost: 150, sus: 3, miss: .25, err: .3, acc: .55 }, hi: { cost: 350, sus: 6, miss: .05, err: .05, acc: .6 } },
  home: { n: 'スマート家電のログ', d: '家で家電を使った時間。タイマーの誤作動が混ざる', lo: { cost: 200, sus: 4, miss: .3, err: .2, acc: .7 }, hi: { cost: 450, sus: 7, miss: .05, err: .03, acc: .93 } },
  sns: { n: 'SNSの投稿', d: 'ときどき居場所を投稿する。見栄を張った嘘の投稿もある', lo: { cost: 100, sus: 2, post: .35, err: .25, acc: .5 }, hi: { cost: 300, sus: 5, post: .45, err: .06, acc: .85 } },
};
const TOOLS = [
  { id: 'outlier', n: '外れ値を除く', need: 0, sus: 1, d: 'ありえない「飛び」と、精度の低いデータとの食い違いを捨てる。1時間に1つの答えだけを残す' },
  { id: 'corr', n: '相関', need: 2, sus: 2, d: '「運動中」が、ほかのデータでどの場所と重なるかを調べ、重なりが強ければその場所とみなす' },
  { id: 'ts', n: '時系列', need: 4, sus: 2, d: '週ごとの並びを見る。隔週のくり返しを見つけたら、来週と同じ並びの週だけで数える' },
  { id: 'cluster', n: 'クラスタ', need: 6, sus: 2, d: '動き方が似ている曜日をグループにまとめ、まとめて数える（件数が増えて自信度が上がる）' },
  { id: 'anom', n: '異常検知', need: 8, sus: 2, d: 'いつもと大きく違う日（出張・寝込みなど）を見つけて、集計から外す' },
];
const FINAL_AT = 10;
const RANKS = [[0, '見習い'], [3, '下請け'], [8, '職人'], [15, '名人'], [25, '伝説']];
const rankOf = p => { let r = RANKS[0][1]; for (const [v, n] of RANKS) if (p >= v) r = n; return r; };
const HIDE = ['自宅', 'ネットカフェ', 'ファミレス', 'カラオケ', 'サウナ', '河川敷'];
const HIDE_E = ['🏠', '💻', '🍳', '🎤', '♨️', '🌉'];

/* ================= セーブ ================= */
let S, T = null, C = null, A = null;
const OBS = {};
function newSave() { return { money: 1500, sus: 0, succ: 0, fail: 0, pts: 0, no: 0, cur: null, final: null, cleared: false, best: 0, story: {} }; }
function save() { try { localStorage.setItem('gossy-save', JSON.stringify(S)); } catch (e) { } }
function load() { try { S = JSON.parse(localStorage.getItem('gossy-save')); } catch (e) { S = null; } if (!S) S = newSave(); }
const unlocked = id => S.succ >= TOOLS.find(t => t.id === id).need;

/* ================= 標的の自動生成 ================= */
function baseDay(T, dow, sh = 0) {
  const a = Array(HN).fill('home');
  if (T.work.includes(dow)) {
    const c = T.C + sh;
    a[c - 6] = 'cross'; a[c - 5] = 'station';
    for (let h = c + 2; h < T.E; h++) a[h - 6] = 'office';
    a[T.E - 6] = 'station';
  }
  return a;
}
function genWeek(T, w, r) {
  const days = [...Array(7)].map((_, d) => baseDay(T, d, !T.kichou && r() < .4 ? (r() < .5 ? -1 : 1) : 0));
  const p = T.kichou ? 0.95 : 0.66;
  for (const h of T.habits) for (const dw of h.dows) {
    if (h.period === 2 && w % 2 !== h.parity) continue;
    if (r() > p) continue;
    let dd = dw, hh = h.hour;
    if (!T.kichou) { if (r() < .25) dd = (dw + (r() < .5 ? 6 : 1)) % 7; if (r() < .35) hh += r() < .5 ? -1 : 1; }
    for (let k = 0; k < h.len; k++) { const i = hh - 6 + k; if (i >= 0 && i < HN) days[dd][i] = h.place; }
  }
  return days;
}
function genTarget(seed, no) {
  const r = rng(seed);
  const T = { seed, no };
  T.name = pick(r, SEI) + ' ' + pick(r, MEI);
  const jb = pick(r, JOBS); T.job = jb.j; T.crime = jb.c;
  T.hobby = pick(r, HOBBIES);
  const d = clamp(no / 10, 0, 1);
  T.kichou = r() > 0.12 + d * 0.5;
  T.noise = r() < 0.2 + d * 0.5 ? (r() < d * 0.6 ? 2 : 1) : 0;
  T.work = r() < 0.7 ? [0, 1, 2, 3, 4] : [1, 2, 3, 4, 5];
  T.off = [0, 1, 2, 3, 4, 5, 6].filter(x => !T.work.includes(x));
  T.C = 7 + (r() < .5 ? 1 : 0); T.E = 17 + Math.floor(r() * 3);
  T.sil = { hat: r() < .35, glasses: r() < .5, w: 0.85 + r() * 0.35, hair: r() < .5 };
  const nH = 3 + (no >= 2 ? 1 : 0) + (no >= 6 ? 1 : 0);
  const types = shuffle(r, ['gym', 'lunch', 'drink', 'hospital', 'hobby', 'super', 'park']).slice(0, nH);
  const eve = new Set();
  const freeWork = () => shuffle(r, T.work.filter(x => !eve.has(x)));
  T.habits = [];
  for (const t of types) {
    let h = null;
    if (t === 'gym') {
      if (r() < .6) { const ds = freeWork().slice(0, 2); ds.forEach(x => eve.add(x)); if (ds.length) h = { place: 'gym', dows: ds, hour: T.E + 1, len: 2 }; }
      else h = { place: 'gym', dows: [pick(r, T.off)], hour: 10, len: 2 };
    } else if (t === 'lunch') {
      h = { place: 'cafe', dows: shuffle(r, T.work).slice(0, 2 + (r() < .5 ? 1 : 0)), hour: 12, len: 1 };
    } else if (t === 'drink') {
      const fw = freeWork(); const ds = fw.includes(4) ? [4] : fw.slice(0, 1);
      ds.forEach(x => eve.add(x)); if (ds.length) h = { place: 'izakaya', dows: ds, hour: T.E + 1, len: 3 };
    } else if (t === 'hospital') {
      h = { place: 'hospital', dows: [pick(r, T.work)], hour: r() < .5 ? 10 : 15, len: 1, period: 2, parity: r() < .5 ? 0 : 1 };
    } else if (t === 'hobby') {
      h = { place: 'hobby', dows: [pick(r, T.off)], hour: 13, len: 3 };
    } else if (t === 'super') {
      const ds = freeWork().slice(0, 1 + (r() < .5 ? 1 : 0)); ds.forEach(x => eve.add(x));
      if (ds.length) h = { place: 'super', dows: ds, hour: T.E + 1, len: 1 };
    } else if (t === 'park') {
      h = { place: 'park', dows: [pick(r, T.off)], hour: 7 + (r() < .5 ? 1 : 0), len: 1 };
    }
    if (h) { h.period = h.period || 1; T.habits.push(h); }
  }
  T.hist = [];
  for (let w = 0; w < 4; w++) T.hist.push(...genWeek(T, w, r));
  T.anom = [];
  const nA = no < 3 ? 0 : no < 7 ? (r() < .5 ? 1 : 0) : (r() < .6 ? 2 : 1);
  for (let k = 0; k < nA; k++) {
    const dd = Math.floor(r() * 28); if (T.anom.some(x => x.d === dd)) continue;
    const type = r() < .5 ? 'away' : 'sick'; T.anom.push({ d: dd, type });
    T.hist[dd] = Array(HN).fill(type === 'away' ? 'away' : 'home');
    if (type === 'sick') T.hist[dd].sick = true;
  }
  T.next = genWeek(T, 4, r);
  T.banned = T.kichou ? ['home', 'office', 'cross', 'station'] : ['home', 'office'];
  T.reward = 1800 + no * 250 + (T.kichou ? 0 : 700) + T.noise * 400;
  T.budget = 1500 + Math.min(no, 10) * 80;
  return T;
}
const pname = k => k === 'hobby' && T ? T.hobby.n : PL[k].n;
const pemoji = k => k === 'hobby' && T ? T.hobby.e : PL[k].e;
function accsAt(p) { return ACCS.filter(a => a.p === p).map(a => a.p === 'hobby' ? { ...a, n: T.hobby.acc, fx: T.hobby.fx, an: T.hobby.an } : a); }

/* ================= データの生成 ================= */
function genObs(T, src, grade) {
  const key = src + grade; if (OBS[key]) return OBS[key];
  const g = SRC[src][grade]; const nf = [1, 1.3, 1.6][T.noise];
  const miss = Math.min(.6, (g.miss || 0) * nf), err = Math.min(.5, g.err * nf);
  const r = rng(T.seed ^ hstr(key));
  const out = []; const push = (d, i, loc) => { if (i >= 0 && i < HN) out.push({ d, i, loc, src, acc: g.acc }); };
  const other = loc => { let x; do { x = pick(r, REAL); } while (x === loc); return x; };
  for (let d = 0; d < 28; d++) {
    const day = T.hist[d];
    const runs = []; for (let i = 0; i < HN; i++) { if (i && day[i] === day[i - 1]) runs[runs.length - 1].len++; else runs.push({ s: i, len: 1, p: day[i] }); }
    if (src === 'gps') {
      for (let i = 0; i < HN; i++) { if (r() < miss) continue; let loc = day[i]; if (loc !== 'away' && r() < err) loc = other(loc); push(d, i, loc); }
    } else if (src === 'shop') {
      for (const u of runs) {
        if (!['cafe', 'izakaya', 'super', 'gym', 'hospital', 'hobby', 'station'].includes(u.p)) continue;
        const hours = u.p === 'station' ? [...Array(u.len)].map((_, k) => u.s + k) : [u.s + Math.floor(r() * u.len)];
        for (let i of hours) { if (r() < miss) continue; if (r() < err) i += r() < .5 ? -1 : 1; push(d, i, u.p); }
      }
    } else if (src === 'steps') {
      for (let i = 0; i < HN; i++) {
        const p = day[i]; let t = null;
        if (p === 'cross' || p === 'station') t = 'moving'; else if (p === 'gym' || p === 'park') t = 'exercise';
        if (t) { if (r() >= miss) push(d, i, t); }
        else if (p !== 'away' && r() < err * .12) push(d, i, r() < .5 ? 'moving' : 'exercise');
      }
    } else if (src === 'home') {
      for (let i = 0; i < HN; i++) {
        const awake = i <= 3 || i >= 12 || day.sick;
        if (day[i] === 'home' && awake) { if (r() >= miss) push(d, i, 'home'); }
        else if (day[i] !== 'home' && r() < err * .25) push(d, i, 'home');
      }
    } else if (src === 'sns') {
      for (const u of runs) {
        if (!['cafe', 'izakaya', 'gym', 'hobby', 'park', 'hospital', 'away'].includes(u.p)) continue;
        if (r() >= g.post) continue;
        let i = u.s + Math.floor(r() * u.len); if (r() < err) i++;
        push(d, i, r() < err ? other(u.p) : u.p);
      }
    }
  }
  OBS[key] = out; return out;
}

/* ================= 分析エンジン ================= */
const compatible = (a, b) => a === b || (a === 'moving' && (b === 'cross' || b === 'station')) || (b === 'moving' && (a === 'cross' || a === 'station')) || (a === 'exercise' && (b === 'gym' || b === 'park')) || (b === 'exercise' && (a === 'gym' || a === 'park'));
function analyze() {
  const set = C.set; const obs = [];
  for (const s in C.bought) obs.push(...genObs(T, s, C.bought[s]));
  const groups = new Map();
  for (const o of obs) { const k = o.d * HN + o.i; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(o); }
  // 相関
  const cc = {}; let ex = 0;
  for (const g of groups.values()) {
    if (!g.some(o => o.loc === 'exercise')) continue;
    const others = new Set(g.filter(o => o.src !== 'steps' && REAL.includes(o.loc)).map(o => o.loc));
    if (!others.size) continue; ex++;
    for (const l of others) cc[l] = (cc[l] || 0) + 1;
  }
  let corrBest = null, corrRate = 0;
  for (const l in cc) if (cc[l] / ex > corrRate) { corrRate = cc[l] / ex; corrBest = l; }
  const corrMap = set.corr && corrBest && ex >= 2 && corrRate >= .5 ? corrBest : null;
  const mapLoc = l => (l === 'exercise' && corrMap) ? corrMap : l;
  const gpsAt = (d, i) => { const g = groups.get(d * HN + i); const o = g && g.find(x => x.src === 'gps'); return o ? o.loc : null; };
  const res = new Map(); let removed = 0;
  for (const [k, g] of groups) {
    let list = g;
    if (set.outlier) {
      list = list.filter(o => { if (o.src !== 'gps') return true; const a = gpsAt(o.d, o.i - 1), b = gpsAt(o.d, o.i + 1); return !(a && b && a === b && a !== o.loc); });
      removed += g.length - list.length;
      if (list.length > 1) { const best = list.reduce((m, o) => o.acc > m.acc ? o : m); removed += list.filter(o => o !== best && !compatible(o.loc, best.loc)).length; list = [best]; }
    }
    if (!list.length) continue;
    res.set(k, new Set(list.map(o => mapLoc(o.loc))));
  }
  // 曜日×時間の最頻値（その日を除く）
  const modalOf = (dw, i, skipD, skipSet) => {
    const cnt = {}; for (let w = 0; w < 4; w++) { const d = w * 7 + dw; if (d === skipD || (skipSet && skipSet.has(d))) continue; const s = res.get(d * HN + i); if (s) for (const l of s) cnt[l] = (cnt[l] || 0) + 1; }
    let b = null, bv = 0; for (const l in cnt) if (cnt[l] > bv) { bv = cnt[l]; b = l; } return b;
  };
  // 異常検知
  const anomDays = new Set(); const anomInfo = [];
  for (let d = 0; d < 28; d++) {
    let cmp = 0, mis = 0;
    for (let i = 0; i < HN; i++) { const s = res.get(d * HN + i); if (!s) continue; const m = modalOf(d % 7, i, d); if (!m) continue; cmp++; if (!s.has(m)) mis++; }
    if (cmp >= 4 && mis / cmp >= .6) { anomDays.add(d); anomInfo.push({ d, rate: mis / cmp }); }
  }
  const skip = set.anom ? anomDays : null;
  // クラスタ（曜日のグループ）
  const modal = [...Array(7)].map((_, dw) => [...Array(HN)].map((_, i) => modalOf(dw, i, -1, skip)));
  const par = [0, 1, 2, 3, 4, 5, 6]; const find = x => par[x] === x ? x : (par[x] = find(par[x]));
  for (let a = 0; a < 7; a++) for (let b = a + 1; b < 7; b++) {
    let cmp = 0, eq = 0; for (let i = 0; i < HN; i++) { if (modal[a][i] && modal[b][i]) { cmp++; if (modal[a][i] === modal[b][i]) eq++; } }
    if (cmp >= 6 && eq / cmp >= .85) par[find(a)] = find(b);
  }
  const groupOf = [...Array(7)].map((_, d) => [0, 1, 2, 3, 4, 5, 6].filter(x => find(x) === find(d)));
  A = { res, removed, corrBest, corrRate, ex, corrMap, anomDays, anomInfo, groupOf, nObs: obs.length };
}
function countKN(loc, dows, weeks, i) {
  let k = 0, n = 0;
  for (const w of weeks) for (const dw of dows) { const d = w * 7 + dw; if (C.set.anom && A.anomDays.has(d)) continue; const s = A.res.get(d * HN + i); if (!s) continue; n++; if (s.has(loc)) k++; }
  return { k, n };
}
function est(loc, dow, i) {
  const dows = C.set.cluster ? A.groupOf[dow] : [dow];
  let weeks = [0, 1, 2, 3], parity = false;
  if (C.set.ts) { const a = countKN(loc, dows, [0, 2], i), b = countKN(loc, dows, [1, 3], i); if (a.n && b.n && Math.abs(a.k / a.n - b.k / b.n) >= .5) { weeks = [0, 2]; parity = true; } }
  const { k, n } = countKN(loc, dows, weeks, i);
  return { k, n, p: (k + 1) / (n + 2), parity, dows };
}
function weekDots(loc, dow, i) {
  return [0, 1, 2, 3].map(w => { const d = w * 7 + dow; const s = A.res.get(d * HN + i); if (!s || (C.set.anom && A.anomDays.has(d))) return '·'; return s.has(loc) ? '●' : '○'; });
}

/* ================= 画面の切り替え・共通 ================= */
function show(id) { document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === id)); window.scrollTo(0, 0); }
function susUpdate(pulse) {
  $('#susf').style.height = clamp(S.sus, 0, 100) + '%';
  if (pulse) { const b = $('#sus'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); if (navigator.vibrate) navigator.vibrate(30); }
}
function addSus(v) {
  S.sus = clamp(S.sus + v, 0, 100); susUpdate(v > 0); save();
  if (S.sus >= 100) { setTimeout(() => gameOver('怪しさが限界に達した。'), 500); return true; }
  return false;
}
function modal(html, btns = [['閉じる', null]]) {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="panel">${html}<div class="row" id="mb"></div></div>`;
  btns.forEach(([t, f, cls]) => { const b = document.createElement('button'); b.className = 'btn ' + (cls || ''); b.textContent = t; b.onclick = () => { m.remove(); f && f(); }; $('#mb', m).appendChild(b); });
  document.body.appendChild(m);
}
function silSVG(sil, color = '#39ff7a') {
  const w = 30 * sil.w;
  return `<svg viewBox="0 0 100 120"><rect x="1" y="1" width="98" height="118" rx="6" fill="#06100a" stroke="${color}" stroke-opacity=".4"/>
  <path d="M${50 - w} 120 Q${50 - w} 78 50 76 Q${50 + w} 78 ${50 + w} 120Z" fill="${color}" fill-opacity=".25"/>
  <circle cx="50" cy="50" r="19" fill="${color}" fill-opacity=".25"/>
  ${sil.hair ? `<path d="M31 47 Q33 26 50 28 Q67 26 69 47 Q60 36 50 38 Q40 36 31 47Z" fill="${color}" fill-opacity=".35"/>` : ''}
  ${sil.hat ? `<rect x="26" y="30" width="48" height="5" fill="${color}" fill-opacity=".5"/><rect x="35" y="16" width="30" height="16" fill="${color}" fill-opacity=".5"/>` : ''}
  ${sil.glasses ? `<g stroke="${color}" stroke-width="2" fill="none"><circle cx="42" cy="52" r="5"/><circle cx="58" cy="52" r="5"/><path d="M47 52h6"/></g>` : ''}
  <text x="50" y="58" font-size="14" text-anchor="middle" fill="${color}">?</text></svg>`;
}

/* ================= タイトル・拠点 ================= */
function gossyArt() {
  return `<svg viewBox="0 0 512 512" style="width:100%;max-width:340px">${defs}<rect width="512" height="512" fill="url(#bg)"/>
  <rect x="250" y="20" width="240" height="150" rx="8" fill="#041a0b" stroke="#39ff7a" stroke-width="3" opacity=".8"/>
  <polyline points="266,140 300,110 330,124 360,80 392,96 420,60 470,40" fill="none" stroke="#39ff7a" stroke-width="4"/>
  <circle cx="420" cy="60" r="10" fill="none" stroke="#ffb000" stroke-width="3"/>
  <g fill="#39ff7a" opacity=".7" font-family="monospace" font-size="18"><text x="266" y="48">target.predict()</text></g>
  <g transform="translate(26 6) scale(.9)">${face()}${hands()}</g></svg>`;
}
function title() {
  load(); susUpdate();
  $('#titleArt').innerHTML = gossyArt();
  $('#btnCont').style.display = (S.no > 0 || S.cur) ? 'block' : 'none';
  show('title');
}
function hub() {
  C = S.cur; T = null; save(); susUpdate();
  const canFinal = S.succ >= FINAL_AT && !S.cleared;
  const nextTool = TOOLS.find(t => S.succ < t.need);
  let story = '';
  if (S.succ >= 7 && !S.cleared) story = `<div class="panel small a">> 警告：追跡AIのログに「G」で始まる行が増えている。<br>> 誰かが、こちらの曜日と時間を数えている。</div>`;
  $('#hub').innerHTML = `
  <div class="row" style="align-items:center"><h2 class="glow" style="flex:1">&gt; 分析室</h2><div style="flex:none;width:64px;border-radius:10px;overflow:hidden;border:1px solid #1d7a42">${gossyArt().replace('max-width:340px','display:block')}</div></div>
  <div class="panel">
    <div class="kv"><span>ランク</span><b class="a">${rankOf(S.pts)}</b></div>
    <div class="kv"><span>所持金</span><b>${yen(S.money)}</b></div>
    <div class="kv"><span>成功 / 失敗</span><b>${S.succ} / ${S.fail}</b></div>
    <div class="kv"><span>評価ポイント</span><b>${S.pts.toFixed(1)}</b></div>
    <div style="margin-top:8px">怪しさ ${Math.round(S.sus)}%</div><div class="meter"><i style="width:${S.sus}%"></i></div>
    ${nextTool ? `<div class="small dim" style="margin-top:6px">次の道具「${nextTool.n}」まで あと${nextTool.need - S.succ}件の成功</div>` : ''}
  </div>
  ${story}
  ${S.cur ? `<button class="btn a" id="hResume">依頼のつづき</button>` : `<button class="btn" id="hNext">次の依頼を受ける</button>`}
  ${canFinal ? `<button class="btn r" id="hFinal">最終章：予測される側</button>` : ''}
  ${S.final ? `<button class="btn r" id="hFinal2">最終章のつづき</button>` : ''}
  ${S.cleared ? `<div class="small dim">※ エンディング後。依頼はいくらでも続けられる。</div>` : ''}
  <button class="btn a" id="hQuiet" ${S.cur ? 'disabled' : ''}>おとなしくする（怪しさ −25 ／ 生活費 −¥200）</button>
  <button class="btn" id="hHelp" style="border-color:#335">遊び方</button>
  <button class="btn" id="hTitle" style="border-color:#335">タイトルへ</button>`;
  if ($('#hNext')) $('#hNext').onclick = newContract;
  if ($('#hResume')) $('#hResume').onclick = () => openContract();
  if ($('#hFinal')) $('#hFinal').onclick = startFinal;
  if ($('#hFinal2')) $('#hFinal2').onclick = finalScreen;
  $('#hQuiet').onclick = () => { S.money = Math.max(0, S.money - 200); S.sus = Math.max(0, S.sus - 25); save(); susUpdate(); hub(); };
  $('#hHelp').onclick = help;
  $('#hTitle').onclick = title;
  show('hub');
}
function help() {
  modal(`<h3>遊び方</h3><div class="small">
  1. <b>依頼</b>：裏社会から標的が届く。<br>
  2. <b>データ</b>：調査予算でデータを買う。高いほど正確。買うたびに<span class="a">怪しさ</span>が上がる。<br>
  3. <b>分析</b>：曜日×時間の表で、標的が「いつ・どこに」いるかを読む。道具を使うと精度が上がるが、使うたびに少し怪しまれる。<br>
  4. <b>実行</b>：来週の曜日・時刻・場所を決め、事故を仕込む。自信度＝成功率の目安。<br>
  ・件数が少ないマスの100%は信じすぎないこと（過学習）。自信度は件数が多いほど上がる。<br>
  ・残った調査予算は報酬に上乗せ。少ないデータで当てるほど評価が上がる。<br>
  ・怪しさが100%で逮捕。依頼の合間に「おとなしくする」と下がる。</div>`);
}
function gameOver(why) {
  const best = Math.max(S.best || 0, S.pts); const succ = S.succ;
  S = newSave(); S.best = best; save(); susUpdate();
  $('#over').innerHTML = `<div class="big r glow">逮捕</div><div class="panel">${why}<br><br>ゴッシーの行動パターンは、すでに読まれていた。<br>取調室のモニターに、見覚えのあるグラフが映っている。</div>
  <div class="panel small">成功 ${succ}件 ／ 最高評価 ${best.toFixed(1)}</div><button class="btn" id="oRe">最初からやり直す</button>`;
  $('#oRe').onclick = hub; show('over');
}

/* ================= 依頼 ================= */
function newContract() {
  S.no++; addSus(-5);
  const seed = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
  S.cur = { seed, no: S.no, spent: 0, bought: {}, used: {}, set: { outlier: false, corr: false, ts: false, cluster: false, anom: false }, tab: 'job', view: 'heat', place: 'all', sel: null, pred: null };
  save(); openContract();
}
function openContract() {
  C = S.cur; for (const k in OBS) delete OBS[k];
  T = genTarget(C.seed, C.no); analyze();
  show('job'); renderJob();
}
function renderJob() {
  const left = T.budget - C.spent;
  $('#job').innerHTML = `
  <div class="head"><span>依頼 #${C.no}</span><span>予算 <b class="g">${yen(left)}</b></span><span>怪しさ <b class="a">${Math.round(S.sus)}%</b></span></div>
  <div class="tabs">${[['job', '依頼'], ['data', 'データ'], ['ana', '分析'], ['go', '実行']].map(([k, n]) => `<button class="tab ${C.tab === k ? 'on' : ''}" data-t="${k}">${n}</button>`).join('')}</div>
  <div id="jc"></div>`;
  document.querySelectorAll('.tab').forEach(b => b.onclick = () => { C.tab = b.dataset.t; save(); renderJob(); });
  ({ job: tabJob, data: tabData, ana: tabAna, go: tabGo })[C.tab]();
}
function tabJob() {
  $('#jc').innerHTML = `
  <div class="panel card">${silSVG(T.sil, '#ffb000')}<div>
    <div class="small dim">標的</div><div style="font-size:18px" class="a">${T.name}</div>
    <div>${T.job}</div><div class="small dim">罪状：${T.crime}</div></div></div>
  <div class="panel">
    <div class="kv"><span>報酬</span><b class="g">${yen(T.reward)}</b></div>
    <div class="kv"><span>調査予算</span><b>${yen(T.budget)}</b></div>
    <div class="kv"><span>期限</span><b>来週の月〜日</b></div>
    <div class="kv"><span>依頼主のメモ</span><b class="small">${T.kichou ? '時計みたいに几帳面な奴だ' : '気まぐれで、予定が読めない奴だ'}</b></div>
    <div class="kv"><span>依頼主の条件</span><b class="small r">${T.kichou ? '自宅・職場・通勤路は護衛付き。そこ以外で' : '自宅と職場は護衛付き。そこ以外で'}</b></div>
    <div class="kv"><span>データの汚れ</span><b class="small">${['少ない', 'ふつう', 'ひどい'][T.noise]}</b></div>
  </div>
  <div class="log">&gt; 依頼を受信。\n&gt; 直接は手を下さない。「事故」は予測どおりに起きる。\n&gt; まずはデータを買え。ただし追跡AIが見ている。</div>
  <button class="btn" id="toData">データを集める →</button>`;
  $('#toData').onclick = () => { C.tab = 'data'; renderJob(); };
}
function tabData() {
  const left = T.budget - C.spent;
  let h = `<div class="small dim">過去4週間分のデータを買う。正確なデータほど高く、追跡AIに見つかりやすい。</div>`;
  for (const s in SRC) {
    const o = SRC[s]; const got = C.bought[s];
    h += `<div class="src"><div class="nm">${o.n}</div><div class="small dim">${o.d}</div><div class="bt">
    ${['lo', 'hi'].map(g => { const q = o[g]; const isGot = got === g; const dis = got ? true : q.cost > left; return `<button data-s="${s}" data-g="${g}" class="${isGot ? 'got' : ''}" ${dis ? 'disabled' : ''}>${g === 'lo' ? '安物' : '高級'} ${yen(q.cost)}<br><span class="small">精度${'★'.repeat(g === 'lo' ? 2 : 4)} 怪しさ+${q.sus}</span></button>`; }).join('')}
    </div></div>`;
  }
  h += `<button class="btn" id="toAna">分析する →</button>`;
  $('#jc').innerHTML = h;
  document.querySelectorAll('.src .bt button').forEach(b => b.onclick = () => {
    const s = b.dataset.s, g = b.dataset.g; const q = SRC[s][g];
    if (C.bought[s] || q.cost > T.budget - C.spent) return;
    C.bought[s] = g; C.spent += q.cost; save();
    if (addSus(q.sus)) return;
    analyze(); renderJob();
  });
  $('#toAna').onclick = () => { C.tab = 'ana'; renderJob(); };
}
function placeCol(k) { return PL[k].c; }
function tabAna() {
  if (!Object.keys(C.bought).length) { $('#jc').innerHTML = `<div class="panel">データがまだない。<br>「データ」で何か買うか、当てずっぽうで「実行」へ。</div>`; return; }
  let h = `<div class="small dim">道具（使うと怪しさが少し上がる）</div><div class="chips">`;
  for (const t of TOOLS) { const ok = unlocked(t.id); h += `<button class="chip ${C.set[t.id] ? 'on' : ''} ${ok ? '' : 'lock'}" data-tool="${t.id}">${ok ? '' : '🔒'}${t.n}</button>`; }
  h += `</div><div id="toolInfo" class="small"></div>`;
  h += `<div class="chips"><button class="chip ${C.view === 'heat' ? 'on' : ''}" data-v="heat">曜日×時間</button><button class="chip ${C.view === 'tl' ? 'on' : ''}" data-v="tl">生データ（4週間）</button></div>`;
  if (C.view === 'heat') {
    h += `<div class="chips"><button class="chip ${C.place === 'all' ? 'on' : ''}" data-p="all">全体</button>${REAL.map(k => `<button class="chip ${C.place === k ? 'on' : ''}" data-p="${k}">${pname(k)}</button>`).join('')}</div>`;
    h += heatHTML() + `<div id="detail"></div>`;
  } else h += tlHTML();
  h += legendHTML();
  $('#jc').innerHTML = h;
  // 道具の説明
  const info = [];
  if (C.set.outlier) info.push(`外れ値：${A.removed}件を除外`);
  if (C.set.corr) info.push(A.corrBest && A.ex >= 2 ? `相関：運動中 ↔ ${pname(A.corrBest)} 一致率${Math.round(A.corrRate * 100)}%（${A.ex}件）${A.corrMap ? ' → 同じものとみなす' : ' → 弱いので使わない'}` : '相関：運動中と重なるデータが足りない（歩数計＋ほかのデータが必要）');
  if (C.set.cluster) { const seen = new Set(); const gs = []; for (let d = 0; d < 7; d++) { const g = A.groupOf[d]; const k = g.join(); if (!seen.has(k)) { seen.add(k); gs.push(g.map(x => DOW[x]).join('')); } } info.push('クラスタ：' + gs.join(' ／ ')); }
  if (C.set.anom) info.push('異常検知：' + (A.anomInfo.length ? A.anomInfo.map(x => `${Math.floor(x.d / 7) + 1}週目${DOW[x.d % 7]}`).join('、') + ' を除外' : '異常な日は見つからない'));
  if (C.set.ts) info.push('時系列：マスを選ぶと週ごとの並びが見える（来週は1・3週目と同じ並び）');
  $('#toolInfo').innerHTML = info.map(x => '&gt; ' + x).join('<br>');
  document.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => {
    const t = TOOLS.find(x => x.id === b.dataset.tool);
    if (!unlocked(t.id)) { modal(`<h3>🔒 ${t.n}</h3><div class="small">${t.d}<br><br>成功${t.need}件で解放。</div>`); return; }
    C.set[t.id] = !C.set[t.id];
    if (C.set[t.id] && !C.used[t.id]) { C.used[t.id] = 1; save(); if (addSus(t.sus)) return; if (!S.story['t_' + t.id]) { S.story['t_' + t.id] = 1; save(); modal(`<h3>${t.n}</h3><div class="small">${t.d}</div>`); } }
    save(); analyze(); renderJob();
  });
  document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { C.view = b.dataset.v; save(); renderJob(); });
  document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { C.place = b.dataset.p; save(); renderJob(); });
  document.querySelectorAll('.heat .c[data-dw]').forEach(c => c.onclick = () => { C.sel = [+c.dataset.dw, +c.dataset.i]; save(); renderJob(); });
  if (C.view === 'heat' && C.sel) detail();
}
function cellAll(dw, i) {
  let best = null, bp = 0, bk = 0, bn = 0;
  for (const k of REAL) { const e = est(k, dw, i); if (e.k && (e.k / e.n > bp || (e.k / e.n === bp && e.k > bk))) { bp = e.k / e.n; best = k; bk = e.k; bn = e.n; } }
  return { best, bp, bk, bn };
}
function heatHTML() {
  let h = `<div class="grid heat"><div class="c lb"></div>${DOW.map(d => `<div class="c lb">${d}</div>`).join('')}`;
  for (let i = 0; i < HN; i++) {
    h += `<div class="c lb">${i + 6}時</div>`;
    for (let dw = 0; dw < 7; dw++) {
      const sel = C.sel && C.sel[0] === dw && C.sel[1] === i ? 'sel' : '';
      if (C.place === 'all') {
        const c = cellAll(dw, i);
        if (!c.best) { h += `<div class="c ${sel}" data-dw="${dw}" data-i="${i}">·</div>`; continue; }
        const col = placeCol(c.best);
        h += `<div class="c ${sel}" data-dw="${dw}" data-i="${i}" style="background:${col}${Math.round(30 + c.bp * 160).toString(16).padStart(2, '0')};color:#001408">${PL[c.best].g}</div>`;
      } else {
        const e = est(C.place, dw, i);
        if (!e.n) { h += `<div class="c ${sel}" data-dw="${dw}" data-i="${i}">·</div>`; continue; }
        const a = e.k / e.n;
        h += `<div class="c ${sel}" data-dw="${dw}" data-i="${i}" style="background:rgba(57,255,122,${(.06 + a * .8).toFixed(2)});color:${a > .5 ? '#001408' : '#cfe'}">${e.k ? Math.round(e.p * 100) : ''}</div>`;
      }
    }
  }
  return h + `</div><div class="small dim">${C.place === 'all' ? '色の濃さ＝その場所にいた割合。マスをタップで詳しく' : '数字＝自信度（％）。マスをタップで詳しく'}</div>`;
}
function tlHTML() {
  let h = `<div class="small dim">1行＝1日、左から6時〜23時。記号はその時間に見えた場所（*は食い違いあり）</div><div class="grid tl"><div class="c lb"></div>${[...Array(HN)].map((_, i) => `<div class="c lb" style="font-size:8px">${i % 3 === 0 ? i + 6 : ''}</div>`).join('')}`;
  for (let d = 0; d < 28; d++) {
    const bad = C.set.anom && A.anomDays.has(d);
    h += `<div class="c lb ${bad ? 'bad' : ''}" style="font-size:9px">${bad ? '⚠' : ''}${Math.floor(d / 7) + 1}${DOW[d % 7]}</div>`;
    for (let i = 0; i < HN; i++) {
      const s = A.res.get(d * HN + i);
      if (!s) { h += `<div class="c" style="opacity:${bad ? .3 : 1}"></div>`; continue; }
      const arr = [...s]; const k = arr.find(x => REAL.includes(x)) || arr[0];
      h += `<div class="c" style="background:${placeCol(k)}${bad ? '44' : 'bb'};color:#001408">${PL[k].g}${arr.length > 1 ? '*' : ''}</div>`;
    }
  }
  return h + '</div>';
}
function legendHTML() {
  return `<div class="legend panel">${[...REAL, 'moving', 'exercise', 'away'].map(k => `<span><b style="background:${placeCol(k)}">${PL[k].g}</b>${pname(k)}</span>`).join('')}</div>`;
}
function detail() {
  const [dw, i] = C.sel;
  const rows = REAL.map(k => ({ k, e: est(k, dw, i) })).filter(x => x.e.k > 0).sort((a, b) => b.e.p - a.e.p);
  const n = rows.length ? rows[0].e.n : est('home', dw, i).n;
  let h = `<div class="panel"><h3>${DOW[dw]}曜 ${i + 6}時</h3>`;
  if (!rows.length) h += `<div class="small">観測なし（${n}日分）。ここに賭けるのは当てずっぽう。</div>`;
  for (const { k, e } of rows) {
    h += `<div class="kv"><span>${pemoji(k)} ${pname(k)} <span class="small dim">${e.k}/${e.n}日${e.dows.length > 1 ? `（${e.dows.map(x => DOW[x]).join('')}まとめ）` : ''}${e.parity ? '・隔週' : ''}</span></span><span><b class="a">${Math.round(e.p * 100)}%</b> ${T.banned.includes(k) ? '<span class="small r">護衛</span>' : `<button class="chip" data-aim="${k}">狙う</button>`}</span></div>`;
    if (C.set.ts) h += `<div class="dots small dim">　週: ${weekDots(k, dw, i).map(x => `<span>${x}</span>`).join('')} → 来週</div>`;
  }
  if (rows.length && rows[0].e.n <= 2) h += `<div class="small a">※ 根拠が${rows[0].e.n}日分しかない。たまたまかもしれない。</div>`;
  h += `</div>`;
  $('#detail').innerHTML = h;
  document.querySelectorAll('[data-aim]').forEach(b => b.onclick = () => { C.pred = { dow: dw, i, place: b.dataset.aim, acc: 0 }; C.tab = 'go'; save(); renderJob(); });
}
function tabGo() {
  const OK = REAL.filter(k => !T.banned.includes(k));
  if (!C.pred || !OK.includes(C.pred.place)) C.pred = { dow: C.pred ? C.pred.dow : 0, i: C.pred ? C.pred.i : 12, place: OK.includes('cafe') ? 'cafe' : OK[0], acc: 0 };
  const P = C.pred; const e = Object.keys(C.bought).length ? est(P.place, P.dow, P.i) : { k: 0, n: 0, p: .5 };
  const accs = accsAt(P.place); if (P.acc >= accs.length) P.acc = 0;
  let h = `<div class="small dim">来週のいつ・どこに仕掛けるか</div>
  <div class="sel3">${DOW.map((d, k) => `<button class="chip ${P.dow === k ? 'on' : ''}" data-d="${k}">${d}</button>`).join('')}</div>
  <div class="row" style="margin-top:6px"><select id="sH">${[...Array(HN)].map((_, i) => `<option value="${i}" ${P.i === i ? 'selected' : ''}>${i + 6}:00〜</option>`).join('')}</select>
  <select id="sP">${OK.map(k => `<option value="${k}" ${P.place === k ? 'selected' : ''}>${pemoji(k)} ${pname(k)}</option>`).join('')}</select></div>
  <div class="panel"><div class="small dim" style="text-align:center">予測の自信度（成功率の目安）</div>
  <div class="conf glow">${Object.keys(C.bought).length ? Math.round(e.p * 100) + '%' : '??%'}</div>
  <div class="small dim" style="text-align:center">${Object.keys(C.bought).length ? `根拠 ${e.k}/${e.n}日${e.parity ? '・隔週を考慮' : ''}${e.dows && e.dows.length > 1 ? '・' + e.dows.map(x => DOW[x]).join('') + 'まとめ' : ''}` : 'データなし'}</div></div>
  <div class="small dim">仕込む事故（所持金 ${yen(S.money)} から支払い）</div>
  ${accs.map((a, k) => `<label class="acc"><input type="radio" name="acc" value="${k}" ${P.acc === k ? 'checked' : ''}><span style="flex:1">${a.fx} ${a.n}<br><span class="small dim">${yen(a.cost)} ／ 目撃されやすさ ${'●'.repeat(Math.ceil(a.wit * 10 / 3))}</span></span></label>`).join('')}
  <button class="btn a" id="doGo" ${S.money < accs[P.acc].cost ? 'disabled' : ''}>仕掛ける</button>
  ${S.money < accs[P.acc].cost ? '<div class="small r">所持金が足りない。安い事故を選ぶか、依頼を捨てるしかない。</div><button class="btn r" id="abandon">依頼を捨てる</button>' : ''}`;
  $('#jc').innerHTML = h;
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { P.dow = +b.dataset.d; save(); renderJob(); });
  $('#sH').onchange = ev => { P.i = +ev.target.value; save(); renderJob(); };
  $('#sP').onchange = ev => { P.place = ev.target.value; P.acc = 0; save(); renderJob(); };
  document.querySelectorAll('input[name=acc]').forEach(r => r.onchange = () => { P.acc = +r.value; save(); renderJob(); });
  $('#doGo').onclick = execute;
  if ($('#abandon')) $('#abandon').onclick = () => { S.cur = null; S.fail++; save(); hub(); };
}

/* ================= 実行と結果 ================= */
function execute() {
  const P = C.pred; const a = accsAt(P.place)[P.acc];
  S.money -= a.cost;
  const r = rng(C.seed ^ 0xabc123 ^ (P.dow * 97 + P.i * 13));
  const day = T.next[P.dow];
  const success = day[P.i] === P.place;
  const witness = success && r() < a.wit;
  const plan = { day, dow: P.dow, i: P.i, place: P.place, acc: a, success, witness };
  const e = Object.keys(C.bought).length ? est(P.place, P.dow, P.i) : { p: .5 };
  plan.conf = e.p;
  save();
  City.start(plan, () => result(plan));
}
function result(plan) {
  const left = T.budget - C.spent;
  let html = '';
  if (plan.success) {
    const eff = left / T.budget; const pts = 1 + 2 * eff;
    S.money += T.reward + left; S.succ++; S.pts += pts;
    const lines = [`翌朝のニュースは天気予報より短かった。`, `町内会の回覧板に「足元にご注意を」と一行だけ載った。`, `保険会社だけが少し困った顔をした。`, `誰も泣かなかった。依頼主だけが小さく笑った。`];
    html = `<div class="big g glow">成功</div><div class="panel">${T.name}（${T.job}）は、${DOW[plan.dow]}曜${plan.i + 6}時の${pname(plan.place)}で「${plan.acc.n}」という不幸な事故に遭った。<br>${pick(rng(C.seed), lines)}</div>
    <div class="panel"><div class="kv"><span>報酬</span><b>${yen(T.reward)}</b></div><div class="kv"><span>余った調査予算</span><b>${yen(left)}</b></div><div class="kv"><span>評価</span><b class="a">+${pts.toFixed(1)}</b></div></div>`;
    if (plan.witness) html += `<div class="panel a">目撃者がいた。怪しさ +15</div>`;
  } else {
    S.fail++;
    const where = plan.day[plan.i];
    html = `<div class="big r glow">失敗</div><div class="panel">標的は来なかった。仕掛けは空振りして、回収の時に防犯カメラに映り込んだ。<br><span class="small dim">（その時間、標的は${where === 'away' ? '町の外' : pname(where)}にいたらしい）</span></div><div class="panel a">怪しさ +12</div>`;
  }
  const newly = TOOLS.filter(t => S.succ === t.need && plan.success && t.need > 0);
  for (const t of newly) html += `<div class="panel g">新しい道具「${t.n}」を解放：${t.d}</div>`;
  if (plan.success && S.succ === FINAL_AT) html += `<div class="panel r">追跡AIの予測精度が、急に上がりはじめた。<br>分析室から「最終章」へ進める。</div>`;
  S.cur = null; save();
  $('#result').innerHTML = html + `<button class="btn" id="rNext">分析室へ戻る</button>`;
  $('#rNext').onclick = hub;
  show('result');
  const over = addSus(plan.success ? (plan.witness ? 15 : 0) : 12);
  if (over) return;
}

/* ================= 街（ミニチュア） ================= */
const City = (() => {
  let cv, ctx, W, plan, done, t, raf, last, peds, cars, fxT, fxQ, houses, onEnd, fast;
  const pos = k => { if (k === 'cross') return { x: 50, y: 50, dx: 50, dy: 50 }; const [c, r] = PL[k].b; const x = c * 25 + 12.5, y = r * 25 + 12.5; return { x, y, dx: x, dy: r < 3 ? (r + 1) * 25 : r * 25 }; };
  const path = (a, b) => {
    const A = pos(a), B = pos(b); const pts = [[A.x, A.y], [A.dx, A.dy]];
    if (A.dy !== B.dy) { const m = (A.dx + B.dx) / 2; const vx = [25, 50, 75].reduce((p, v) => Math.abs(v - m) < Math.abs(p - m) ? v : p); pts.push([vx, A.dy], [vx, B.dy]); }
    pts.push([B.dx, B.dy], [B.x, B.y]); return pts;
  };
  const along = (pts, s) => {
    let L = 0; const seg = []; for (let k = 1; k < pts.length; k++) { const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); seg.push(l); L += l; }
    let d = s * L; for (let k = 0; k < seg.length; k++) { if (d <= seg[k] || k === seg.length - 1) { const f = seg[k] ? d / seg[k] : 0; return [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f]; } d -= seg[k]; }
    return pts[pts.length - 1];
  };
  const S_ = v => v * W / 100;
  function walker(speed) { const nx = Math.floor(Math.random() * 5) * 25, ny = Math.floor(Math.random() * 5) * 25; return { x: nx, y: ny, tx: nx, ty: ny, sp: speed * (0.7 + Math.random() * 0.6), off: (Math.random() - .5) * 3, col: ['#3a5', '#e55', '#36c', '#c80', '#a4c', '#555'][Math.floor(Math.random() * 6)] }; }
  function stepWalker(p, dt) {
    const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy);
    if (d < .01) { const opts = []; if (p.x > 0) opts.push([p.x - 25, p.y]); if (p.x < 100) opts.push([p.x + 25, p.y]); if (p.y > 0) opts.push([p.x, p.y - 25]); if (p.y < 100) opts.push([p.x, p.y + 25]); [p.tx, p.ty] = opts[Math.floor(Math.random() * opts.length)]; return; }
    const m = Math.min(d, p.sp * dt); p.x += dx / d * m; p.y += dy / d * m;
  }
  function targetPos(tt) {
    const h = Math.floor(tt), i = clamp(h - 6, 0, HN - 1), f = tt - h; const a = plan.day[i], b = plan.day[Math.min(i + 1, HN - 1)];
    if (a === 'away' && b === 'away') return null;
    if (a === b || f < .7 || b === 'away') { if (a === 'away') return null; const p = pos(a); return [p.x + 2.5, p.y + 3]; }
    if (a === 'away') { const p = pos(b); return [p.x + 2.5, p.y + 3]; }
    const q = along(path(a, b), (f - .7) / .3); return [q[0] + 1.5, q[1] + 1.5];
  }
  function draw() {
    ctx.fillStyle = '#bfe6a8'; ctx.fillRect(0, 0, W, W);
    // 道路
    ctx.fillStyle = '#8a8f96';
    for (let k = 0; k <= 4; k++) { ctx.fillRect(S_(k * 25 - 3), 0, S_(6), W); ctx.fillRect(0, S_(k * 25 - 3), W, S_(6)); }
    ctx.strokeStyle = '#f4f4e8'; ctx.setLineDash([S_(1.5), S_(1.5)]); ctx.lineWidth = 1;
    for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(S_(k * 25), 0); ctx.lineTo(S_(k * 25), W); ctx.moveTo(0, S_(k * 25)); ctx.lineTo(W, S_(k * 25)); ctx.stroke(); }
    ctx.setLineDash([]);
    // 区画
    for (const hs of houses) { ctx.fillStyle = hs.c; ctx.fillRect(S_(hs.x), S_(hs.y), S_(hs.w), S_(hs.h)); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(S_(hs.x), S_(hs.y + hs.h - 1), S_(hs.w), S_(1)); }
    // 場所
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const k of REAL) {
      const p = pos(k);
      if (k !== 'cross') { ctx.fillStyle = '#fffdf2'; roundRect(S_(p.x - 9), S_(p.y - 9), S_(18), S_(18), S_(2.5)); ctx.fill(); ctx.strokeStyle = PL[k].c; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.font = `${S_(k === 'cross' ? 5 : 7)}px sans-serif`; ctx.fillText(pemoji(k), S_(p.x), S_(p.y - (k === 'cross' ? 0 : 2)));
      if (k !== 'cross') { ctx.fillStyle = '#334'; ctx.font = `bold ${Math.max(9, S_(2.8))}px sans-serif`; ctx.fillText(pname(k), S_(p.x), S_(p.y + 5.5)); }
    }
    // 照準
    const tp = pos(plan.place); const pul = 1 + Math.sin(performance.now() / 200) * .15;
    ctx.strokeStyle = '#ff9d00'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(S_(tp.x), S_(tp.y), S_(11 * pul), 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(S_(tp.x - 13), S_(tp.y)); ctx.lineTo(S_(tp.x - 8), S_(tp.y)); ctx.moveTo(S_(tp.x + 8), S_(tp.y)); ctx.lineTo(S_(tp.x + 13), S_(tp.y)); ctx.stroke();
    // 車
    for (const c of cars) { const hor = Math.abs(c.tx - c.x) > Math.abs(c.ty - c.y); ctx.fillStyle = c.col; const ox = hor ? 0 : c.off, oy = hor ? c.off : 0; ctx.fillRect(S_(c.x + ox) - (hor ? S_(2) : S_(1.2)), S_(c.y + oy) - (hor ? S_(1.2) : S_(2)), hor ? S_(4) : S_(2.4), hor ? S_(2.4) : S_(4)); }
    // 人
    for (const p of peds) { ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(S_(p.x + p.off), S_(p.y + p.off), S_(1), 0, 7); ctx.fill(); if (p.wit) { ctx.font = `${S_(4)}px sans-serif`; ctx.fillText('❗', S_(p.x + p.off), S_(p.y - 4)); } }
    // 標的
    const q = fxT != null && fxQ ? fxQ : targetPos(t);
    if (fxT != null && plan.success) drawDeath(q || [pos(plan.place).x, pos(plan.place).y], fxT);
    else if (q) drawTarget(q[0], q[1], 0, 1, 1, 1);
    if (fxT != null && !plan.success) drawMiss(fxT);
  }
  // ===== 標的の描き方 =====
  function drawTarget(x, y, rot, sx, sy, al, big) {
    ctx.save(); ctx.globalAlpha = al; ctx.translate(S_(x), S_(y)); ctx.rotate(rot); ctx.scale(sx, sy);
    const k = big ? 1.8 : 1;
    ctx.fillStyle = '#1b1b3a'; ctx.beginPath(); ctx.arc(0, -S_(1.6 * k), S_(1.1 * k), 0, 7); ctx.fill();
    ctx.fillRect(-S_(1 * k), -S_(.6 * k), S_(2 * k), S_(2.4 * k));
    ctx.restore();
    if (!big && al > .5) {
      ctx.strokeStyle = '#e22'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(S_(x), S_(y), S_(3.4 + Math.sin(performance.now() / 150)), 0, 7); ctx.stroke();
      ctx.fillStyle = '#c00'; ctx.font = `bold ${Math.max(9, S_(2.6))}px sans-serif`; ctx.fillText('標的', S_(x), S_(y - 6));
    }
  }
  const emo = (e, x, y, size, rot = 0, al = 1) => { ctx.save(); ctx.globalAlpha = al; ctx.translate(S_(x), S_(y)); ctx.rotate(rot); ctx.font = `${S_(size)}px sans-serif`; ctx.fillText(e, 0, 0); ctx.restore(); };
  const word = (w, x, y, f) => { const sc = f < .15 ? f / .15 * 1.4 : 1.4 - Math.min(.4, (f - .15) * 2); ctx.save(); ctx.translate(S_(x), S_(y)); ctx.scale(sc, sc); ctx.rotate(-.12); ctx.font = `900 ${S_(w.length > 6 ? 4.6 : 6)}px sans-serif`; ctx.lineWidth = S_(1.2); ctx.strokeStyle = '#fff'; ctx.strokeText(w, 0, 0); ctx.fillStyle = '#e00'; ctx.fillText(w, 0, 0); ctx.restore(); };
  const IMPACT = .9;
  const WORDS = { signal: 'キキーッ! ドンッ!', gate: 'バチィン!', fall: 'ゴシャッ!', tread: 'ギュイーン!', drone: 'ガシャーン!', door: 'ガシッ!ガシッ!', cart: 'ドゴォ!', splash: 'ドボン…', ball: 'カコーン!', kaden: 'ビビビッ!' };
  // 決着の動き：fly（吹っ飛ぶ）/ squash（ぺちゃんこ）/ thin（はさまれる）/ sink（沈む）/ char（黒こげ）
  const REACT = { signal: 'fly', gate: 'up', fall: 'squash', tread: 'fly', drone: 'squash', door: 'thin', cart: 'fly', splash: 'sink', ball: 'fly', kaden: 'char' };
  function drawDeath(q, f) {
    const an = plan.acc.an || 'fall', tp = pos(plan.place), [x, y] = q;
    // 前ぶれ
    if (an === 'signal') {
      const cols = ['#f33', '#fd3', '#3f6']; for (let k = 0; k < 3; k++) { ctx.fillStyle = cols[(k + Math.floor(f * 12)) % 3]; ctx.beginPath(); ctx.arc(S_(tp.x - 3 + k * 3), S_(tp.y - 7), S_(1.3), 0, 7); ctx.fill(); }
      for (let k = 0; k < 3; k++) { const cx = -20 + (f - .5 + k * .12) * 160; if (cx > -10 && cx < 110) { ctx.fillStyle = ['#e33', '#36f', '#fc3'][k]; ctx.fillRect(S_(cx - 3), S_(y - 1.5 + k * 1.2), S_(6), S_(3)); ctx.fillStyle = '#ccc'; for (let j = 1; j < 4; j++) ctx.fillRect(S_(cx - 3 - j * 3), S_(y - .5 + k * 1.2), S_(2), S_(.4)); } }
    } else if (an === 'gate') {
      for (let k = 0; k < 8; k++) { const a = k * .8 + f * 6; emo('🎫', x + Math.cos(a) * (3 + f * 8), y + Math.sin(a) * (3 + f * 6), 3.5, a, Math.max(0, 1 - f / 2.5)); }
    } else if (an === 'fall') {
      if (f < IMPACT) { const s = f / IMPACT; emo(plan.acc.fx, x + 6 - 6 * s, y - 30 + 30 * s * s, 8, (1 - s) * 2.4); }
      else emo(plan.acc.fx, x, y + 1, 8, 1.57);
    } else if (an === 'tread') {
      if (f < IMPACT) { emo('💦', x + 3, y - 4 - (f * 9 % 3), 3.5); emo('💦', x - 3, y - 3 - ((f * 9 + 1.5) % 3), 3); }
      ctx.strokeStyle = '#555'; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { const lx = x - 8 + ((f * 60 + k * 4) % 16); ctx.beginPath(); ctx.moveTo(S_(lx), S_(y + 3)); ctx.lineTo(S_(lx + 2), S_(y + 3)); ctx.stroke(); }
    } else if (an === 'drone') {
      if (f < IMPACT) { const s = f / IMPACT; const dx = x + 30 * (1 - s) + Math.sin(f * 30) * 1.5, dy = y - 26 * (1 - s * s); emo('🚁', dx, dy, 7, Math.sin(f * 25) * .4 + s * .8); for (let k = 0; k < 5; k++) { ctx.fillStyle = `rgba(80,80,80,${.5 - k * .09})`; ctx.beginPath(); ctx.arc(S_(dx + 4 + k * 3), S_(dy - 2 - k * 1.5), S_(1.5 + k * .5), 0, 7); ctx.fill(); } }
      else { emo('🚁', x - 2, y + 2, 7, 2.6); emo('📦', x + 4 + Math.min(1, f - IMPACT) * 6, y - Math.abs(Math.sin((f - IMPACT) * 6)) * 5 * Math.max(0, 1 - (f - IMPACT)), 5); }
    } else if (an === 'door') {
      const c = Math.abs(Math.sin(Math.min(f, IMPACT + .6) * 9)); const g = 2 + 6 * (f < IMPACT ? c : 0);
      ctx.fillStyle = '#9cc8e8'; ctx.strokeStyle = '#557'; ctx.lineWidth = 1;
      ctx.fillRect(S_(x - g - 7), S_(y - 6), S_(7), S_(10)); ctx.strokeRect(S_(x - g - 7), S_(y - 6), S_(7), S_(10));
      ctx.fillRect(S_(x + g), S_(y - 6), S_(7), S_(10)); ctx.strokeRect(S_(x + g), S_(y - 6), S_(7), S_(10));
    } else if (an === 'cart') {
      const cx = f < IMPACT ? x - 40 + 40 * (f / IMPACT) : x + (f - IMPACT) * 60;
      emo('🛒', cx - 3, y, 7, f < IMPACT ? 0 : -.3); ctx.strokeStyle = '#888'; ctx.lineWidth = 2; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(S_(cx - 9 - k * 2), S_(y - 2 + k * 2)); ctx.lineTo(S_(cx - 16 - k * 2), S_(y - 2 + k * 2)); ctx.stroke(); }
    } else if (an === 'splash') {
      if (f > IMPACT) { for (let k = 0; k < 3; k++) emo('🌊', x - 5 + k * 5, y + 2 - Math.min(1, (f - IMPACT) * 2) * 3, 5); }
      else { ctx.strokeStyle = '#8b5a2b'; ctx.lineWidth = S_(1.2); ctx.beginPath(); ctx.moveTo(S_(x - 7), S_(y + 3 + (f > .5 ? (f - .5) * 6 : 0))); ctx.lineTo(S_(x + 7), S_(y + 3)); ctx.stroke(); }
    } else if (an === 'ball') {
      const pts = [[x - 30, y - 20], [x + 15, y - 25], [x - 15, y + 15], [x + 20, y + 5], [x, y - 1]];
      const s = Math.min(1, f / IMPACT) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(s)), u = s - i;
      const bx = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, by = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u;
      if (f < IMPACT + .8) emo('⚪', f < IMPACT ? bx : x + (f - IMPACT) * 20, f < IMPACT ? by : y - 3 - (f - IMPACT) * 10, 3.5);
    } else if (an === 'kaden') {
      const rx = f < IMPACT ? x - 18 + 15 * (f / IMPACT) : x - 4; emo('🤖', rx, y - 1 + Math.sin(f * 20) * .8, 6);
      if (f > IMPACT - .3 && f < IMPACT + .9) { ctx.strokeStyle = '#ff0'; ctx.lineWidth = 2; ctx.beginPath(); let lx = rx + 2, ly = y - 1; ctx.moveTo(S_(lx), S_(ly)); for (let k = 0; k < 4; k++) { lx += 1.2; ly += (k % 2 ? 2 : -2); ctx.lineTo(S_(lx), S_(ly)); } ctx.stroke(); }
    }
    // 標的の反応
    const r = REACT[an], g = f - IMPACT;
    if (g < 0) { const jit = an === 'tread' || an === 'kaden' && f > IMPACT - .3 ? (Math.random() - .5) * .8 : 0; drawTarget(x + jit, y, 0, 1, 1, 1, true); }
    else if (r === 'fly' || r === 'up') {
      const s = Math.min(1, g / 1.1), dir = an === 'tread' || an === 'cart' ? 1 : -1;
      const fx_ = r === 'up' ? x : x + dir * 45 * s, fy = r === 'up' ? y - 70 * s : y - 30 * s + 30 * s * s * .2;
      if (s < 1) drawTarget(fx_, fy, s * 14 * dir, 1 + s * .6, 1 + s * .6, 1, true);
      else if (g < 1.6) emo('✨', clamp(fx_, 3, 97), clamp(fy, 4, 97), 6, 0, 1 - (g - 1.1) * 2);
    } else if (r === 'squash') drawTarget(x, y + 1.6, 0, 2, .25, 1, true);
    else if (r === 'thin') drawTarget(x, y, 0, .25, 1.3, 1, true);
    else if (r === 'sink') { if (g < 1.4) drawTarget(x, y + g * 4, Math.sin(g * 8) * .3, 1, 1, 1 - g / 1.4, true); for (let k = 0; k < 3; k++) emo('🫧', x - 2 + k * 2, y - ((g * 6 + k * 2) % 8), 2.5, 0, .8); }
    else if (r === 'char') { ctx.save(); ctx.filter = 'brightness(0)'; drawTarget(x, y, 0, 1, 1, 1, true); ctx.restore(); if (g < 1.5) emo('💨', x, y - 6 - g * 4, 4, 0, 1 - g / 1.5); }
    if (g >= 0) {
      if (g < 1.2) word(WORDS[an] || 'ドンッ!', clamp(tp.x, 34, 66), tp.y - 15, g);
      if (r !== 'fly' && r !== 'up' && g < 1.4) for (let k = 0; k < 4; k++) { const a = g * 4 + k * 1.57; emo('💫', x + Math.cos(a) * 6, y - 4 + Math.sin(a) * 3, 3.5); }
      if (g > 1.2) { const u = g - 1.2; emo('👻', x + Math.sin(u * 5) * 2, y - 6 - u * 9, 8, 0, Math.max(0, 1 - u / 2.2)); }
    }
  }
  function drawMiss(f) {
    const tp = pos(plan.place);
    emo(plan.acc.fx, tp.x, f < .8 ? tp.y - 30 + 30 * (f / .8) : tp.y, 8);
    if (f > .8) { ctx.fillStyle = '#555'; ctx.font = `bold ${S_(6)}px sans-serif`; ctx.fillText('シーン…', S_(tp.x), S_(tp.y - 14)); emo('🦗', tp.x + 9, tp.y + 6, 3.5); }
  }
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function loop(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const trapT = plan.i + 6 + .45;
    if (fxT == null) {
      const speed = fast ? 12 : (t < trapT - 1.2 ? 2.6 : .7);
      t = Math.min(trapT, t + dt * speed);
      if (t >= trapT) { fxT = 0; fxQ = targetPos(t); if (plan.witness) { let best = null, bd = 1e9; const tp = pos(plan.place); for (const p of peds) { const d = Math.hypot(p.x - tp.x, p.y - tp.y); if (d < bd) { bd = d; best = p; } } if (best) best.wit = true; } if (navigator.vibrate) navigator.vibrate(plan.success ? [60, 40, 120] : 40); }
    } else fxT += dt;
    for (const p of peds) stepWalker(p, dt * 6); for (const c of cars) stepWalker(c, dt * 18);
    ctx.save(); if (fxT != null && plan.success && fxT > .9 && fxT < 1.3) ctx.translate((Math.random() - .5) * S_(2), (Math.random() - .5) * S_(2)); draw(); ctx.restore();
    const h = Math.floor(t), m = Math.floor((t - h) * 60);
    $('#clk').textContent = `来週 ${DOW[plan.dow]}曜 ${h}:${String(m).padStart(2, '0')}`;
    if (fxT != null && fxT > (plan.success ? 3.6 : 2.4) && !done) { done = true; $('#cEnd').style.display = 'block'; $('#cSkip').style.display = 'none'; }
    raf = requestAnimationFrame(loop);
  }
  function start(p, cb) {
    plan = p; onEnd = cb; done = false; fxT = null; fxQ = null; fast = false; t = 6;
    show('city');
    $('#cInfo').innerHTML = `仕掛け：${plan.acc.fx} ${plan.acc.n} ＠ ${pname(plan.place)} ／ ${plan.i + 6}時台<br><span class="small dim">自信度 ${Math.round(plan.conf * 100)}%。何も知らない街を見守る。</span>`;
    $('#cEnd').style.display = 'none'; $('#cSkip').style.display = 'block';
    $('#cEnd').onclick = () => { cancelAnimationFrame(raf); onEnd(); };
    $('#cSkip').onclick = () => { fast = true; };
    cv = $('#cv'); W = Math.min(cv.parentElement.clientWidth || 360, 460); const dpr = window.devicePixelRatio || 1;
    cv.width = W * dpr; cv.height = W * dpr; cv.style.height = W + 'px'; ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    peds = [...Array(26)].map(() => walker(1)); cars = [...Array(9)].map(() => walker(1)); cars.forEach(c => { c.col = ['#e33', '#fff', '#36f', '#fc3', '#333'][Math.floor(Math.random() * 5)]; c.off = Math.random() < .5 ? -1.4 : 1.4; });
    houses = [];
    const used = new Set(REAL.filter(k => PL[k].b).map(k => PL[k].b.join()));
    const hr = rng(7);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      const bx = c * 25 + 3, by = r * 25 + 3;
      houses.push({ x: bx, y: by, w: 19, h: 19, c: '#a9d98f' });
      if (used.has(c + ',' + r)) continue;
      for (let k = 0; k < 4; k++) houses.push({ x: bx + 1 + (k % 2) * 9.5, y: by + 1 + Math.floor(k / 2) * 9.5, w: 7.5, h: 7.5, c: ['#f6c9a0', '#cfd8ff', '#ffe08a', '#e8b4c8', '#d9d9d9'][Math.floor(hr() * 5)] });
    }
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  return { start };
})();

/* ================= 最終章 ================= */
function startFinal() {
  S.final = { night: 0, hist: [], caught: 0, decoy: 2, useDecoy: false, last: null };
  save();
  modal(`<h3 class="r">最終章：予測される側</h3><div class="small">追跡AIは、ゴッシーの買ったデータ、アクセスした時刻、帰った時刻をすべて数えていた。<br><br>これから7晩、毎晩どこかに身を隠す。AIは過去の選び方からあなたの次の行動を予測し、そこへ捜査員を送る。<br><br>・同じ場所ばかり選ぶと「最頻」で読まれる<br>・わざと順番に変えると「並び」で読まれる<br>・「囮データ」を流すと、その晩のAIの予測は狂う（2回まで）<br><br>3回包囲されたら終わり。7晩逃げ切れば、街から消えられる。</div>`, [['始める', finalScreen, 'r']]);
}
function aiPreds(hist) {
  const n = hist.length, cnt = Array(6).fill(0); hist.forEach(h => cnt[h]++);
  const last = hist[n - 1], prev = hist[n - 2];
  const argmax = (arr, ex = -1) => { let b = -1, bv = -1; arr.forEach((v, i) => { if (i !== ex && v > bv) { bv = v; b = i; } }); return b; };
  const fol = Array(6).fill(0); for (let k = 1; k < n; k++) if (hist[k - 1] === last) fol[hist[k]]++;
  const least = () => { let b = -1, bv = 1e9; cnt.forEach((v, i) => { if (i !== last && v < bv) { bv = v; b = i; } }); return b; };
  return {
    '日常パターン': 0,
    '最頻': n ? argmax(cnt) : 0,
    '直前のつながり': n >= 2 && fol.some(v => v) ? argmax(fol) : (n ? argmax(cnt) : 0),
    '逆張り読み': n ? least() : 1,
    '並び': n >= 2 ? ((last + (last - prev)) % 6 + 6) % 6 : (n ? (last + 1) % 6 : 1),
    'くり返し': n ? last : 0,
  };
}
function aiScores(hist) {
  const sc = {}; for (const k in aiPreds([])) sc[k] = 0;
  for (let t = 0; t < hist.length; t++) { const p = aiPreds(hist.slice(0, t)); for (const k in p) if (p[k] === hist[t]) sc[k]++; }
  return sc;
}
function aiSearch(F) {
  const n = F.hist.length, p = aiPreds(F.hist), sc = aiScores(F.hist);
  if (n === 0) return { spots: [0], strat: ['日常パターン'] };
  const order = Object.keys(sc).filter(k => k !== '日常パターン').sort((a, b) => sc[b] - sc[a]);
  const spots = [p[order[0]]], strat = [order[0]];
  if (n >= 3) { for (const k of order.slice(1)) if (!spots.includes(p[k])) { spots.push(p[k]); strat.push(k); break; } }
  return { spots, strat };
}
function finalScreen() {
  const F = S.final; show('final');
  const sc = aiScores(F.hist); const cnt = Array(6).fill(0); F.hist.forEach(h => cnt[h]++); const mx = Math.max(1, ...cnt);
  let h = `<h2 class="r glow">&gt; 最終章　${F.night + 1} / 7 晩目</h2>
  <div class="panel"><div class="kv"><span>包囲された回数</span><b class="r">${'●'.repeat(F.caught)}${'○'.repeat(3 - F.caught)}</b></div>
  <div class="kv"><span>囮データ</span><b class="a">残り${F.decoy}</b></div>
  <div class="small dim">AIが今夜張り込む場所：${F.night >= 3 ? '2か所' : '1か所'}</div></div>`;
  if (F.last) h += `<div class="panel small">${F.last}</div>`;
  h += `<div class="panel"><div class="small a">追跡AIが見ている、あなたの選び方</div>${HIDE.map((n, k) => `<div class="bar"><span>${HIDE_E[k]} ${n}</span><i style="width:${cnt[k] / mx * 60}%"></i><span>${cnt[k]}</span></div>`).join('')}
  <div class="small a" style="margin-top:6px">AIの読み方と、これまでの的中数</div><div class="small">${Object.keys(sc).filter(k => k !== '日常パターン').map(k => `${k} ${sc[k]}`).join('　')}</div></div>
  <label class="acc"><input type="checkbox" id="dc" ${F.useDecoy ? 'checked' : ''} ${F.decoy ? '' : 'disabled'}><span>今夜は囮データを流す</span></label>
  <div class="hide">${HIDE.map((n, k) => `<button class="btn" data-h="${k}">${HIDE_E[k]} ${n}</button>`).join('')}</div>`;
  $('#final').innerHTML = h;
  $('#dc').onchange = e => { F.useDecoy = e.target.checked; save(); };
  document.querySelectorAll('[data-h]').forEach(b => b.onclick = () => night(+b.dataset.h));
}
function night(choice) {
  const F = S.final; let ai = aiSearch(F); let note = '';
  if (F.useDecoy && F.decoy > 0) { F.decoy--; const r = Math.random; const k = ai.spots.length; ai = { spots: shuffle(r, [0, 1, 2, 3, 4, 5]).slice(0, k), strat: ai.strat.map(() => '囮に釣られた') }; note = '（囮データでAIの予測が狂った）'; }
  F.useDecoy = false;
  const caught = ai.spots.includes(choice);
  F.hist.push(choice); F.night++;
  if (caught) F.caught++;
  F.last = `${F.night}晩目：あなたは${HIDE[choice]}へ。AIは ${ai.spots.map((s, k) => `${HIDE[s]}（${ai.strat[k]}）`).join('、')} を張った。${note}<br>${caught ? '<b class="r">包囲された。かろうじて裏口から逃げた。</b>' : '<b class="g">捜査員は空振りした。</b>'}`;
  save();
  if (F.caught >= 3) { S.final = null; save(); return gameOver('追跡AIに3回包囲された。'); }
  if (F.night >= 7) return ending();
  finalScreen();
}
function ending() {
  S.final = null; S.cleared = true; S.sus = 0; save(); susUpdate();
  $('#result').innerHTML = `<div class="big g glow">逃げ切った</div><div class="panel">7日目の朝、追跡AIの予測欄は空白になった。<br><br>データの上では、ゴッシーはどこにもいない。<br>平均にも、外れ値にも、もう入っていない。<br><br>明るい街では、今日も人と車が何も知らずに動いている。<br>その中のどれか一つが、ゴッシーかもしれない。</div>
  <div class="panel small dim">― END ―<br>依頼はこのまま続けられる。</div><button class="btn" id="eB">分析室へ</button>`;
  $('#eB').onclick = hub; show('result');
}

/* ================= 起動 ================= */
window.addEventListener('DOMContentLoaded', () => {
  load(); susUpdate();
  $('#btnStart').onclick = () => { if (S.no > 0 || S.cur) { modal('セーブを消して最初から始めますか？', [['やめる', null], ['最初から', () => { const b = S.best; S = newSave(); S.best = b; save(); susUpdate(); intro(); }, 'r']]); } else intro(); };
  $('#btnCont').onclick = hub;
  title();
});
function intro() {
  modal(`<div class="log">&gt; ゴッシー、起動。\n&gt; 職業：暗殺エンジニア。\n&gt; 武器：データ。\n&gt; 手は汚さない。標的が「いつ・どこに」いるかを当て、\n&gt; そこに事故を置いておくだけだ。\n&gt; \n&gt; ただし、データに触れるたびに追跡AIが首をかしげる。</div>`, [['依頼を待つ', () => { hub(); help(); }]]);
}
