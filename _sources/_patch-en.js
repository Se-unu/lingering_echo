/* 一次性：用 _sources/en-*.json 里的自撰英译替换 data-yijing.js 的 textEn / yaoEn
   只动这两项，其余字段逐字不动（脚本末尾自校验）。 */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const target = path.join(__dirname, '..', 'data-yijing.js');
const payload = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));

let src = fs.readFileSync(target, 'utf8');
const original = src;
const backup = target + '.before_en';
if (!fs.existsSync(backup)) fs.writeFileSync(backup, original, 'utf8');

const starts = [...src.matchAll(/\n\{ n:(\d+),/g)].map(m => ({ i: m.index, n: Number(m[1]) }));
if (starts.length !== 64) { console.error('卦块定位异常：', starts.length); process.exit(1); }

let changed = 0, miss = [];
for (let k = starts.length - 1; k >= 0; k--) {
  const from = starts[k].i;
  const to = k + 1 < starts.length ? starts[k + 1].i : src.length;
  const block = src.slice(from, to);
  const n = starts[k].n;
  const data = payload[String(n)];
  if (!data) { miss.push(n); continue; }

  if (!Array.isArray(data.y) || data.y.length !== 6) { console.error('爻数不对：', n); process.exit(1); }

  const t1 = /textEn:"(?:\\[\s\S]|[^"\\])*"/;
  const t2 = /yaoEn:\[(?:\\[\s\S]|[^\]\\])*\]/;
  if (!t1.test(block) || !t2.test(block)) { console.error('字段定位失败：', n); process.exit(1); }

  let nb = block
    .replace(t1, 'textEn:' + JSON.stringify(data.t))
    .replace(t2, 'yaoEn:' + JSON.stringify(data.y));
  src = src.slice(0, from) + nb + src.slice(to);
  changed++;
}

fs.writeFileSync(target, src, 'utf8');
console.log('已替换', changed, '卦 | 未提供:', miss.length ? miss.join(',') : '无');

/* —— 自校验：除 textEn / yaoEn 外，所有字段必须与备份逐字相同 —— */
function load(file) {
  const c = { window: {} };
  vm.createContext(c);
  vm.runInContext(fs.readFileSync(file, 'utf8'), c, { filename: file });
  return c.window.YIJING;
}
const A = load(backup), B = load(target);
let bad = 0;
for (let i = 0; i < A.length; i++) {
  const a = A[i], b = B[i];
  for (const key of Object.keys(a)) {
    if (key === 'textEn' || key === 'yaoEn') continue;
    const av = JSON.stringify(a[key]), bv = JSON.stringify(b[key]);
    if (av !== bv) { bad++; console.log('  字段变了：', a.n, key); }
  }
  if (b.yaoEn.length !== 6) { bad++; console.log('  爻英译条数：', a.n); }
}
console.log(bad === 0 ? '自校验：其余字段逐字未动 ✓' : '自校验：有 ' + bad + ' 处异常 ✗');
