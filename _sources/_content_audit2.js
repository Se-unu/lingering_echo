/* 内容核查第二层：风格模板化、术语映射、界面文案配对、专名存在性
 *   node _sources/_content_audit2.js
 */
const fs = require('fs');
const path = require('path');
const R = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
function load(f, k) { const w = {}; new Function('window', R(f))(w); return w[k]; }
const TAROT = load('data.js', 'TAROT'), ORACLE = load('data-oracle.js', 'ORACLE'), YIJING = load('data-yijing.js', 'YIJING');
const HTML = R('index.html');

const head = s => (String(s).match(/^[^\s，。]+/) || [''])[0];
const firstTwo = s => String(s).slice(0, 4);

function dist(label, arr) {
  const m = new Map();
  arr.forEach(s => { const k = head(s); m.set(k, (m.get(k) || 0) + 1); });
  const sorted = [...m.entries()].sort((a, b) => b[1] - a[1]);
  console.log('\n[' + label + '] 共 ' + arr.length + ' 条，起始词 ' + sorted.length + ' 种');
  sorted.slice(0, 8).forEach(([k, n]) => console.log('  ' + String(n).padStart(3) + '  ' + k));
  const top = sorted[0];
  console.log('  最高频占 ' + (top[1] / arr.length * 100).toFixed(0) + '%');
}

/* ---------- A. 塔罗牌义与答案句的句式 ---------- */
dist('塔罗 up 起始词', TAROT.map(t => t.up));
dist('塔罗 rev 起始词', TAROT.map(t => t.rev));
dist('塔罗 upEn 起始词', TAROT.map(t => t.upEn));
dist('答案句 up 起始词', ORACLE.map(o => o.up));
dist('答案句 upEn 起始词', ORACLE.map(o => o.upEn));

/* 象征/代表 这类"说明书腔"占比 */
const metaWords = ['象征', '代表', '意味着', '暗示', '预示'];
const metaHit = TAROT.filter(t => metaWords.some(w => t.up.includes(w))).length;
console.log('\n[塔罗 up 含"象征/代表"类词] ' + metaHit + ' / 78（' + (metaHit / 78 * 100).toFixed(0) + '%）');
const symWordZh = TAROT.filter(t => t.up.startsWith('象征')).length;
const symWordEn = TAROT.filter(t => /^Symbo/i.test(t.upEn)).length;
console.log('  up 以"象征"开头 ' + symWordZh + ' 条；upEn 以 Symbo 开头 ' + symWordEn + ' 条');

/* ---------- B. 术语映射（占辞 → 英译） ---------- */
const yao = YIJING.flatMap(h => h.yao.map((z, i) => ({ n: h.n, i, z, e: h.yaoEn[i] })));
const texts = YIJING.map(h => ({ n: h.n, z: h.text, e: h.textEn }));
const allPairs = [...texts, ...yao];

const MAP = [
  ['无咎', /no fault/gi],
  ['吉', /\bgood\b/gi],
  ['凶', /\bill\b|misfortune/gi],
  ['悔', /remorse/gi],
  ['吝', /stagnation|stint/gi],
  ['厉', /danger/gi],
  ['贞', /firm|firmness|steadfast/gi],
  ['亨', /way through|success/gi],
  ['利', /gain in/gi]
];
console.log('\n[占辞术语映射：出现次数]');
MAP.forEach(([zh, re]) => {
  const zhN = allPairs.filter(p => p.z.includes(zh)).length;
  const enN = allPairs.filter(p => re.test(p.e) || (re.lastIndex = 0, false)).length;
  // 逐对判定：中文含该字但英文不含 → 可能漏译
  const miss = allPairs.filter(p => {
    if (!p.z.includes(zh)) return false;
    re.lastIndex = 0;
    return !re.test(p.e);
  });
  console.log('  ' + zh.padEnd(3) + ' 中文 ' + String(zhN).padStart(3) + ' 条 / 英文含对应词 ' + String(enN).padStart(3) + ' 条 / 未对应 ' + miss.length + ' 条');
  miss.slice(0, 3).forEach(p => console.log('      卦' + p.n + '「' + p.z.slice(0, 18) + '」→ ' + p.e.slice(0, 52)));
});

/* ---------- C. 页面文案：中英成对 ---------- */
const emTotal = (HTML.match(/<em>/g) || []).length;
const iTotal = (HTML.match(/<i[ >]/g) || []).length;
const enClass = (HTML.match(/-en[{"' ,]/g) || []).length;
console.log('\n[页面文案] <em> ' + emTotal + ' 处 / <i> ' + iTotal + ' 处 / -en 类引用 ' + enClass + ' 处');
/* 抽查几个典型的"中文 + 英文小字"容器（说明弹窗在 HTML 里；读法/读卦由 JS 生成，改测常量） */
const introSeg = (HTML.match(/id="introSheet"[\s\S]{0,6000}/) || [''])[0];
const zhN = (introSeg.match(/[\u4e00-\u9fff]/g) || []).length;
const enN = (introSeg.match(/[A-Za-z]{2,}/g) || []).length;
const inEnN = (introSeg.match(/class="in-en"/g) || []).length;
const inPN = (introSeg.match(/class="in-p"/g) || []).length;
console.log('  说明弹窗：中文字 ' + zhN + ' / 英文词 ' + enN + ' / .in-p ' + inPN + ' 段 / .in-en ' + inEnN + ' 段' +
  (inEnN >= inPN ? '（每段都有英文）' : '（有段落缺英文）'));
const guideSeg2 = HTML.slice(HTML.indexOf('const GUIDE ='), HTML.indexOf('const GUIDE_HEX'));
const gZh = (guideSeg2.match(/[\u4e00-\u9fff]/g) || []).length;
const gEn = (guideSeg2.match(/[A-Za-z]{2,}/g) || []).length;
console.log('  GUIDE 常量：中文字 ' + gZh + ' / 英文词 ' + gEn);

/* ---------- D. 专名存在性：GUIDE 里提到的牌名/卦名是否在数据中 ---------- */
const names = new Set(TAROT.map(t => t.name));
const hexNames = new Set(YIJING.map(h => h.name));
const allNames = new Set([...names, ...hexNames]);
const guideSeg = HTML.slice(HTML.indexOf('const GUIDE ='), HTML.indexOf('const USE_YAO'));
/* GUIDE 里以引号包裹的 2–6 字中文，多半是花色名与术语，只作信息量；
   真正要比对的是 journey 那 22 条大牌，逐条核对中文名是否与 data.js 一致 */
const journeySeg = guideSeg.slice(guideSeg.indexOf('journey:'), guideSeg.indexOf('journey:') + 6000);
const jNames = [...journeySeg.matchAll(/\['\d+','([^']+)','([^']+)'/g)].map(m => ({ zh: m[1], en: m[2] }));
const majorZh = TAROT.filter(t => t.suit === 'major').map(t => t.name);
const majorEn = TAROT.filter(t => t.suit === 'major').map(t => t.en);
const badJ = jNames.filter((j, i) => j.zh !== majorZh[i] || j.en !== majorEn[i]);
console.log('\n[读法·愚人之旅] 22 条，与 data.js 大牌名/英文名不一致的：' + badJ.length);
badJ.slice(0, 6).forEach(j => console.log('  ' + j.zh + ' / ' + j.en));
if (jNames.length !== 22) console.log('  ⚠ 只抓到 ' + jNames.length + ' 条，抓取规则需修');

/* ---------- E. 数字型断言 ---------- */
console.log('\n[数量] 塔罗 ' + TAROT.length + ' / 答案句 ' + ORACLE.length + ' / 易经 ' + YIJING.length +
  ' / 爻辞合计 ' + YIJING.reduce((a, h) => a + h.yao.length, 0) +
  ' / 卦辞英译合计 ' + YIJING.length);
/* PAIRS 是纯字符串数组的字面量，直接取出来数 */
let pairsLen = 0;
try {
  const seg = HTML.slice(HTML.indexOf('const PAIRS = '), HTML.indexOf('const CUT ='));
  const arr = new Function('return ' + seg.replace('const PAIRS = ', '').replace(/;\s*$/, ''))();
  pairsLen = arr.length;
  console.log('  PAIRS 组数 ' + pairsLen + '，每组列数 ' + [...new Set(arr.map(r => r.length))].join('/'));
} catch (e) { console.log('  PAIRS 解析失败：' + e.message); }
