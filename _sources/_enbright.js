/* 一次性：全站英文注脚调亮一档（2026-12-06 已执行，勿重跑）
   1) --text-3 #6f685d → #857d6f（不透明时 3.60 → 4.87）
   2) 英文注脚规则 opacity +0.08，上限 .92
   3) Canvas 分享图英文行 alpha +0.08（bookEn / labelEn / metaEn / trans / sub）
   注：原第 3 步替换串漏了右括号，把 SH_T 写成 'rgba(190,182,168,.58'；已修。
       重跑会把 alpha 再加一次，故开头加「已执行」保护。 */
const fs = require('fs');
const path = require('path');
const p = path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(p, 'utf8');
const bak = path.join(__dirname, '..', 'index.html.before_enbright_20261206');
if (!fs.existsSync(bak)) fs.writeFileSync(bak, s, 'utf8');

if (s.includes('--text-3:#857d6f')) {
  console.log('已执行过（--text-3 已是 #857d6f），跳过。要重来请先从备份回滚。');
  process.exit(0);
}

const st = s.indexOf('<style>'), en = s.indexOf('</style>');
let css = s.slice(st, en);

/* 1) 基色 */
const before = css;
css = css.replace('--text-3:#6f685d', '--text-3:#857d6f');
if (css === before) throw new Error('未找到 --text-3 定义');

/* 2) 英文注脚透明度 */
const isEn = sel => /-en\b|\.yaoen|\.oen|\.pc-en|\.hen\b|\.st-en|\.sv-en/.test(sel);
let n = 0;
css = css.replace(/([^{}\n][^{}]*)\{([^{}]*)\}/g, (all, sel, dec) => {
  if (!isEn(sel)) return all;
  const m = dec.match(/opacity\s*:\s*(\.\d+|\d*\.?\d+)/);
  if (!m) return all;
  const old = parseFloat(m[1]);
  const nv = Math.min(0.92, Math.round((old + 0.08) * 100) / 100);
  const lit = String(nv).replace(/^0/, '');
  n++;
  return sel + '{' + dec.replace(m[0], 'opacity:' + lit) + '}';
});
s = s.slice(0, st) + css + s.slice(en);

/* 3) Canvas 英文行 alpha */
const bumps = { bookEn: 0.50, labelEn: 0.44, metaEn: 0.40, trans: 0.60, sub: 0.62 };
let c2 = 0;
for (const k of Object.keys(bumps)) {
  const re = new RegExp('(' + k + ":\\s*\\{[^}]*?c:\\s*'rgba\\(190,182,168,\\.)(\\d+)\\)'");
  s = s.replace(re, (all, pre, num) => {
    const old = parseInt(num, 10) / 100;
    const nv = String(Math.min(72, Math.round((old + 0.08) * 100))).padStart(2, '0');
    c2++;
    return pre + nv + ")'";
  });
}

fs.writeFileSync(p, s, 'utf8');
console.log('CSS 英文注脚规则调亮', n, '条 | Canvas 行', c2, '处');
console.log('--text-3 现为', (s.match(/--text-3:[^;]+/) || [])[0]);
