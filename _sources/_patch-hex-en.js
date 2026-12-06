/* 重译 64 卦英文名：把 Baynes 特征词换成直译自撰。
 * 只改 en 字段，其余字段逐字不动。
 * 自校验：跑完 vm 双载，逐字段比对，除 en 外必须逐字一致。
 *   node _sources/_patch-hex-en.js
 */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const p = path.join(ROOT, 'data-yijing.js');
const NEW = JSON.parse(fs.readFileSync(path.join(__dirname, 'hex-en-new.json'), 'utf8'));

let s = fs.readFileSync(p, 'utf8');
const bak = path.join(ROOT, 'data-yijing.js.before_hexen_' + new Date().toISOString().slice(0, 10).replace(/-/g, ''));
if (!fs.existsSync(bak)) fs.writeFileSync(bak, s, 'utf8');

function load(src) {
  const w = { window: {} };
  new vm.Script(src).runInNewContext(w);
  return w.window.YIJING;
}
const before = load(s);

let hit = 0;
for (const key of Object.keys(NEW)) {
  const { name, en } = NEW[key];
  const h = before.find(x => x.name === name);
  if (!h) { console.error('未找到卦 ' + name); process.exit(1); }
  const old = h.en;
  if (old === en) continue;
  // 定位该卦块，只改 en 字段
  const blockStart = s.indexOf('n:' + key + ',');
  if (blockStart < 0) { console.error('未定位卦块 n:' + key); process.exit(1); }
  const enIdx = s.indexOf('en:"' + old + '"', blockStart);
  if (enIdx < 0 || enIdx > s.indexOf('n:' + (Number(key) + 1) + ',', blockStart) && s.indexOf('n:' + (Number(key) + 1) + ',', blockStart) > 0) {
    console.error('卦 ' + key + ' 未定位到 en 字段原文'); process.exit(1);
  }
  s = s.slice(0, enIdx) + 'en:"' + en + '"' + s.slice(enIdx + ('en:"' + old + '"').length);
  hit++;
}

fs.writeFileSync(p, s, 'utf8');

// 自校验
const after = load(s);
let diff = 0, diffDetail = [];
for (let i = 0; i < after.length; i++) {
  const a = after[i], b = before[i];
  for (const k of Object.keys(b)) {
    if (k === 'en') continue;
    if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) {
      diff++; diffDetail.push('卦' + b.n + '.' + k);
    }
  }
  if (a.en !== NEW[b.n].en) { diff++; diffDetail.push('卦' + b.n + '.en 未改成目标'); }
}
console.log('已改 ' + hit + ' 个卦名');
if (diff) { console.error('自校验失败，' + diff + ' 处不符：' + diffDetail.join('、')); process.exit(1); }
console.log('自校验：除 en 外 64 卦其余字段逐字未动 ✓');
console.log('备份：' + path.basename(bak));
