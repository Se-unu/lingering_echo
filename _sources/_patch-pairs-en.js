/* 一次性：index.html 内 PAIRS 第 8 列（易经句英译）改用 data-yijing.js 的 yaoEn
   顺带改 USE_YAO 坤卦英文。只动这两处英文字面，中文与结构不动。 */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.join(__dirname, '..');
const idxPath = path.join(root, 'index.html');
const yjPath = path.join(root, 'data-yijing.js');

/* 数据 */
const c = { window: {} };
vm.createContext(c);
vm.runInContext(fs.readFileSync(yjPath, 'utf8'), c, { filename: yjPath });
const YJ = c.window.YIJING;

const TRI = { 乾: '111', 兑: '110', 离: '101', 震: '100', 巽: '011', 坎: '010', 艮: '001', 坤: '000' };
const bits = h => TRI[h.lower] + TRI[h.upper];
const yaoName = (h, k) => {
  const b = bits(h)[k], y = b === '1' ? '九' : '六';
  const p = ['初', '二', '三', '四', '五', '上'][k];
  return (k === 0 || k === 5) ? p + y : y + p;
};

let src = fs.readFileSync(idxPath, 'utf8');
const backup = idxPath + '.before_pairs_en_20261206';
if (!fs.existsSync(backup)) fs.writeFileSync(backup, src, 'utf8');

const START = 'const PAIRS = [';
const i0 = src.indexOf(START);
if (i0 < 0) throw new Error('找不到 PAIRS');
let d = 0, j = i0 + START.length - 1;
for (; j < src.length; j++) {
  if (src[j] === '[') d++;
  else if (src[j] === ']') { d--; if (d === 0) break; }
}
const blockEnd = j + 1;
let block = src.slice(i0, blockEnd);

const lit = /'(?:[^'\\]|\\.)*'/g;
const unesc = s => s.slice(1, -1).replace(/\\([\s\S])/g, '$1');
const esc = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";

let done = 0, skip = [];
block = block.split('\n').map(line => {
  const lits = [...line.matchAll(lit)];
  if (lits.length !== 10) return line;
  const cn = unesc(lits[4][0]);
  const m = cn.match(/^(.+?)卦(初[九六]|[九六][二三四五]|上[九六])「([\s\S]*)」$/);
  if (!m) { skip.push('无法解析：' + cn.slice(0, 20)); return line; }
  const hex = YJ.find(x => x.name === m[1]);
  if (!hex) { skip.push('卦名无：' + m[1]); return line; }
  if (!m[2]) {
    if (hex.text !== m[3]) { skip.push('卦辞不符：' + cn.slice(0, 16)); return line; }
    const nl = esc(hex.textEn);
    return line.slice(0, lits[8].index) + nl + line.slice(lits[8].index + lits[8][0].length);
  }
  const k = hex.yao.findIndex((_, n) => yaoName(hex, n) === m[2]);
  if (k < 0) { skip.push('爻位无：' + cn.slice(0, 16)); return line; }
  if (hex.yao[k] !== m[3]) { skip.push('爻辞不符：' + cn.slice(0, 16)); return line; }
  const nl = esc(hex.yaoEn[k]);
  done++;
  return line.slice(0, lits[8].index) + nl + line.slice(lits[8].index + lits[8][0].length);
}).join('\n');

src = src.slice(0, i0) + block + src.slice(blockEnd);

/* USE_YAO 坤卦英文 */
const oldKun = "en:'Use six: it furthers one to be persevering.'";
if (src.includes(oldKun)) src = src.replace(oldKun, "en:'Use six: gain in lasting firmness.'");
const oldQian = "en:'Use nine: a flight of dragons appears without a head. Good fortune.'";
if (src.includes(oldQian)) src = src.replace(oldQian, "en:'Use nine: a flight of dragons, with no head among them. Good.'");

fs.writeFileSync(idxPath, src, 'utf8');
console.log('已改 ' + done + ' 组第 8 列 | 跳过：' + (skip.length ? skip.join(' ; ') : '无'));

/* 自校验：PAIRS 十列数量不变、前七列与备份逐字相同 */
const A = fs.readFileSync(backup, 'utf8'), B = src;
function rows(t) {
  const i = t.indexOf(START); let dd = 0, jj = i + START.length - 1;
  for (; jj < t.length; jj++) { if (t[jj] === '[') dd++; else if (t[jj] === ']') { dd--; if (!dd) break; } }
  return t.slice(i, jj + 1).split('\n').filter(l => [...l.matchAll(lit)].length === 10);
}
const ra = rows(A), rb = rows(B);
let bad = 0;
if (ra.length !== rb.length) { bad++; console.log('  行数变了', ra.length, '→', rb.length); }
ra.forEach((la, n) => {
  const a = [...la.matchAll(lit)].map(m => m[0]);
  const b = [...rb[n].matchAll(lit)].map(m => m[0]);
  for (let c2 = 0; c2 < 10; c2++) {
    if (c2 === 8) continue;
    if (a[c2] !== b[c2]) { bad++; console.log('  第 ' + (n + 1) + ' 组第 ' + c2 + ' 列变了'); }
  }
});
console.log(bad === 0 ? '自校验：十列结构与其余九列逐字未动 ✓' : '自校验：' + bad + ' 处异常 ✗');

/* 旧措辞残留 */
const tells = ['It furthers one', 'The superior man', 'supreme good fortune', 'sublime success', 'No blame', 'perseverance furthers', 'Perseverance brings'];
const hits = tells.filter(t => B.toLowerCase().includes(t.toLowerCase()));
console.log('旧措辞残留：' + (hits.length ? hits.join(' , ') : '无'));
