/* 全站内容核查（文本层）
 * 只做能自动判定的断言：完整性、标点、字符、术语、比例离群、重复。
 * 判不了的一律不猜——列成"待人看"，不当作结论。
 *
 *   node _sources/_content_audit.js
 */
const fs = require('fs');
const path = require('path');

const R = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
function load(f, k) { const w = {}; new Function('window', R(f))(w); return w[k]; }

const TAROT = load('data.js', 'TAROT');
const ORACLE = load('data-oracle.js', 'ORACLE');
const YIJING = load('data-yijing.js', 'YIJING');
const HTML = R('index.html');

const issues = [];
const note = (kind, where, msg, sample) => issues.push({ kind, where, msg, sample: sample || '' });

/* ---------- 字段清单 ---------- */
const ZH_EN_PAIRS = [
  ['key', 'keyEn'], ['sym', 'symEn'], ['up', 'upEn'], ['rev', 'revEn'],
  ['text', 'textEn'], ['yao', 'yaoEn'], ['textRead', null], ['yaoRead', null], ['read', null]
];

/* ---------- 1. 完整性：中文有、英文无 ---------- */
TAROT.forEach(t => {
  ZH_EN_PAIRS.forEach(([z, e]) => {
    if (!(z in t)) return;
    if (!e) return;
    const zv = t[z], ev = t[e];
    if (ev === undefined || ev === null) return note('缺英文', t.id + '.' + e, '字段不存在');
    if (Array.isArray(zv)) {
      if (!Array.isArray(ev)) return note('缺英文', t.id + '.' + e, '类型不匹配');
      if (zv.length !== ev.length) return note('中英不等', t.id, z + ' ' + zv.length + ' vs ' + e + ' ' + ev.length);
      zv.forEach((v, i) => { if (!ev[i] || !String(ev[i]).trim()) note('空英文', t.id + '.' + e + '[' + i + ']', ''); });
    } else if (!String(ev).trim()) note('空英文', t.id + '.' + e, '');
  });
  if (t.up && t.rev && t.up === t.rev) note('正逆相同', t.id, '');
  if (t.sym && t.symEn && t.sym.length !== t.symEn.length) note('中英不等', t.id, 'sym');
});

ORACLE.forEach(o => {
  ['up', 'rev'].forEach(k => {
    const ek = k + 'En';
    if (!o[ek] || !String(o[ek]).trim()) note('空英文', o.id + '.' + ek, '');
  });
  if (o.up === o.rev) note('正逆相同', o.id, '');
});

YIJING.forEach(h => {
  [['yao', 'yaoEn'], ['key', 'keyEn']].forEach(([z, e]) => {
    const zv = h[z], ev = h[e];
    if (!Array.isArray(ev)) return note('缺英文', '卦' + h.n + '.' + e, '字段不存在');
    if (zv.length !== ev.length) note('中英不等', '卦' + h.n, z + ' ' + zv.length + ' vs ' + e + ' ' + ev.length);
    zv.forEach((v, i) => { if (!ev[i] || !String(ev[i]).trim()) note('空英文', '卦' + h.n + '.' + e + '[' + i + ']', ''); });
  });
  if (!String(h.textEn || '').trim()) note('空英文', '卦' + h.n + '.textEn', '');
  if (!String(h.textRead || '').trim()) note('空今译', '卦' + h.n + '.textRead', '');
  if (!String(h.read || '').trim()) note('空读法', '卦' + h.n + '.read', '');
  if (h.yao.length !== 6) note('爻数异常', '卦' + h.n, h.yao.length);
  if (h.yaoRead.length !== 6) note('爻数异常', '卦' + h.n, 'yaoRead ' + h.yaoRead.length);
});

/* ---------- 2. 空串 / undefined 文本 ---------- */
const allText = [];
TAROT.forEach(t => {
  allText.push([t.id + '.up', t.up], [t.id + '.rev', t.rev], [t.id + '.upEn', t.upEn], [t.id + '.revEn', t.revEn]);
  t.sym.forEach((s, i) => allText.push([t.id + '.sym[' + i + ']', s]));
  t.symEn.forEach((s, i) => allText.push([t.id + '.symEn[' + i + ']', s]));
});
ORACLE.forEach(o => ['up', 'rev', 'upEn', 'revEn'].forEach(k => allText.push([o.id + '.' + k, o[k]])));
YIJING.forEach(h => {
  allText.push(['卦' + h.n + '.text', h.text], ['卦'+h.n+'.textEn', h.textEn], ['卦'+h.n+'.textRead', h.textRead], ['卦'+h.n+'.read', h.read], ['卦'+h.n+'.poem', h.poem]);
  h.yao.forEach((s, i) => allText.push(['卦' + h.n + '.yao[' + i + ']', s]));
  h.yaoEn.forEach((s, i) => allText.push(['卦' + h.n + '.yaoEn[' + i + ']', s]));
  h.yaoRead.forEach((s, i) => allText.push(['卦' + h.n + '.yaoRead[' + i + ']', s]));
});
allText.forEach(([w, s]) => {
  if (s === undefined || s === null) return note('未定义', w, '');
  const str = String(s);
  if (!str.trim()) return note('空串', w, '');
  if (/undefined|null|NaN|\[object/.test(str)) note('脏值', w, str.slice(0, 40));
});

/* ---------- 3. 标点与字符 ---------- */
const isCJK = s => /[\u4e00-\u9fff]/.test(s);
const S = v => (Array.isArray(v) ? v.join(' ') : String(v == null ? '' : v));
const HALF_IN_ZH = /[,;:?!]/;
const FULL_IN_EN = /[，。；：？！、，。「」【】（）]/;
YIJING.forEach(h => {
  const zhFields = [['卦' + h.n + '.text', h.text], ['卦' + h.n + '.textRead', h.textRead], ['卦' + h.n + '.read', h.read], ['卦' + h.n + '.poem', h.poem]];
  h.yao.forEach((s, i) => zhFields.push(['卦' + h.n + '.yao[' + i + ']', s]));
  h.yaoRead.forEach((s, i) => zhFields.push(['卦' + h.n + '.yaoRead[' + i + ']', s]));
  zhFields.forEach(([w, s]) => { const str = S(s); if (str && HALF_IN_ZH.test(str)) note('中文含半角标点', w, '', str.match(HALF_IN_ZH)[0] + ' → ' + str.slice(0, 40)); });

  const enFields = [['卦' + h.n + '.textEn', h.textEn]];
  h.yaoEn.forEach((s, i) => enFields.push(['卦' + h.n + '.yaoEn[' + i + ']', s]));
  enFields.forEach(([w, s]) => {
    if (!s) return;
    if (FULL_IN_EN.test(s)) note('英文含全角标点', w, '', s.slice(0, 50));
    if (/\s{2,}/.test(s)) note('英文多空格', w, '', s.slice(0, 50));
    if (/^\s|\s$/.test(s)) note('英文首尾空格', w, '');
    if (!/[.!?]$/.test(s)) note('英文无句末标点', w, '', s);
    if (!/^[A-Z"'(]/.test(s)) note('英文句首未大写', w, '', s);
  });
});
TAROT.forEach(t => {
  [['up', t.up], ['rev', t.rev]].forEach(([k, s]) => { if (s && HALF_IN_ZH.test(s)) note('中文含半角标点', t.id + '.' + k, '', s.slice(0, 40)); });
  [['upEn', t.upEn], ['revEn', t.revEn]].forEach(([k, s]) => {
    if (!s) return;
    if (FULL_IN_EN.test(s)) note('英文含全角标点', t.id + '.' + k, '', s.slice(0, 50));
    if (/\s{2,}/.test(s)) note('英文多空格', t.id + '.' + k, '');
    if (!/[.!?]$/.test(s)) note('英文无句末标点', t.id + '.' + k, '', s);
  });
});
ORACLE.forEach(o => {
  ['up', 'rev'].forEach(k => { if (o[k] && HALF_IN_ZH.test(o[k])) note('中文含半角标点', o.id + '.' + k, '', o[k].slice(0, 40)); });
  ['upEn', 'revEn'].forEach(k => {
    const s = o[k];
    if (!s) return;
    if (FULL_IN_EN.test(s)) note('英文含全角标点', o.id + '.' + k, '', s.slice(0, 50));
    if (/\s{2,}/.test(s)) note('英文多空格', o.id + '.' + k, '');
    if (!/[.!?]$/.test(s)) note('英文无句末标点', o.id + '.' + k, '', s);
  });
});

/* ---------- 4. 繁简混用 ---------- */
const TRAD = '這個們來說時會對後學國語詞義麼樣裡嗎將實點兒場讓見覺過還開關東車門間問題與為與區萬與書寫讀聽話語歲數';
let tradHit = 0;
allText.forEach(([w, s]) => {
  if (!s) return;
  const str = String(s);
  const hits = [...str].filter(ch => TRAD.includes(ch));
  if (hits.length) { tradHit++; if (tradHit <= 6) note('疑似繁体', w, '', hits.join('') + ' → ' + str.slice(0, 44)); }
});
if (tradHit > 6) note('疑似繁体', '合计', tradHit + ' 处');

/* ---------- 5. 重复 ---------- */
function dupReport(arr, label) {
  const map = new Map();
  arr.forEach(([w, s]) => { if (!s) return; const k = String(s).trim(); if (!map.has(k)) map.set(k, []); map.get(k).push(w); });
  const d = [...map.entries()].filter(([, v]) => v.length > 1);
  d.slice(0, 5).forEach(([k, v]) => note('重复文本', label, v.join(' / '), k.slice(0, 44)));
  if (d.length > 5) note('重复文本', label, '共 ' + d.length + ' 组');
  return d.length;
}
const tArr = TAROT.map(t => [t.id + '.up', t.up]);
const oArr = ORACLE.flatMap(o => [[o.id + '.up', o.up], [o.id + '.rev', o.rev]]);
const yArr = YIJING.flatMap(h => [[h.n + '.text', h.text], [h.n + '.read', h.read]]);
dupReport(tArr, '塔罗牌义');
dupReport(oArr, '答案句');
dupReport(yArr, '易经卦辞/读法');

/* ---------- 6. 中英体量比离群 ---------- */
function cjkCount(s) { return [...String(s)].filter(c => /[\u4e00-\u9fff]/.test(c)).length; }
function wordCount(s) { return String(s).trim().split(/\s+/).filter(Boolean).length; }
const ratios = [];
const pushRatio = (w, zh, en) => {
  const c = cjkCount(zh), wd = wordCount(en);
  if (c >= 6 && wd >= 3) ratios.push([w, c, wd, wd / c, zh.slice(0, 26), en.slice(0, 44)]);
};
YIJING.forEach(h => {
  pushRatio('卦' + h.n + '.text', h.text, h.textEn);
  h.yao.forEach((s, i) => pushRatio('卦' + h.n + '.yao[' + i + ']', s, h.yaoEn[i]));
});
TAROT.forEach(t => { pushRatio(t.id + '.up', t.up, t.upEn); pushRatio(t.id + '.rev', t.rev, t.revEn); });
ORACLE.forEach(o => { ['up', 'rev'].forEach(k => pushRatio(o.id + '.' + k, o[k], o[k + 'En'])); });
ratios.sort((a, b) => a[3] - b[3]);
console.log('中英词量比：最低 5 条');
ratios.slice(0, 5).forEach(r => console.log('  ' + r[3].toFixed(2) + '  ' + r[0] + '  中' + r[1] + '字/英' + r[2] + '词  ' + r[4]));
console.log('中英词量比：最高 5 条');
ratios.slice(-5).reverse().forEach(r => console.log('  ' + r[3].toFixed(2) + '  ' + r[0] + '  中' + r[1] + '字/英' + r[2] + '词  ' + r[5]));

/* ---------- 7. 术语一致性 ---------- */
const termCount = {};
[['gain in', /gain in /g], ['no fault', /no fault/gi], ['it is good', /it is (good|ill)/gi]].forEach(([k, re]) => {
  termCount[k] = (YIJING.map(h => (h.textEn + ' ' + h.yaoEn.join(' ')).match(re) || []).length ? null : null);
});
const allEn = YIJING.map(h => h.textEn + ' ' + h.yaoEn.join(' ')).join(' ');
['It furthers one', 'superior man', 'sublime success', 'supreme good fortune', 'No blame', 'perseverance furthers'].forEach(p => {
  const n = (allEn.match(new RegExp(p, 'gi')) || []).length;
  if (n) note('旧译残留', 'data-yijing.js', p + ' × ' + n);
});
const variants = [['further', /\bfurther(s|ing)?\b/gi], ['it is well', /it is well/gi], ['misfortune', /misfortune/gi], ['no blame', /no blame/gi]];
variants.forEach(([k, re]) => { const n = (allEn.match(re) || []).length; if (n) note('术语变体', 'data-yijing.js', k + ' × ' + n); });

/* ---------- 输出 ---------- */
const byKind = {};
issues.forEach(i => { (byKind[i.kind] = byKind[i.kind] || []).push(i); });
console.log('\n== 内容核查：' + issues.length + ' 处 ==');
Object.keys(byKind).sort((a, b) => byKind[b].length - byKind[a].length).forEach(k => {
  console.log('\n[' + k + '] ' + byKind[k].length + ' 处');
  byKind[k].slice(0, 8).forEach(i => console.log('  ' + i.where.padEnd(26) + (i.msg ? ' ' + i.msg : '') + (i.sample ? '  ' + i.sample : '')));
  if (byKind[k].length > 8) console.log('  …另有 ' + (byKind[k].length - 8) + ' 处');
});
