/* 全站「悔」remorse → regret（方案 C）
 * 涉及两处独立副本：
 *   1) data-yijing.js 的 textEn/yaoEn（448 条，变量引用）
 *   2) index.html 里 PAIRS 第 8 列的 4 处硬写字面 + GUIDE_HEX 词条表 2 处
 * 只改 remorse→regret（含大小写），其余字符逐字不动。
 * 自校验：改完 vm 双载 data-yijing.js 逐字段比对；index.html 用 grep 确认 remorse 归零。
 *   node _sources/_patch-hui-regret.js
 */
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const stamp = '20261206';

/* ---------- 1) data-yijing.js ---------- */
const dyp = path.join(ROOT, 'data-yijing.js');
let dy = fs.readFileSync(dyp, 'utf8');
const dyBak = path.join(ROOT, 'data-yijing.js.before_hui_' + stamp);
if (!fs.existsSync(dyBak)) fs.writeFileSync(dyBak, dy, 'utf8');

function loadY(src) { const w = { window: {} }; new vm.Script(src).runInNewContext(w); return w.window.YIJING; }
const dyBefore = loadY(dy);

// remorse → regret（保留原大小写：remorse→regret 已全小写；Remorse 不在数据文件里）
const dyCount = (dy.match(/remorse/g) || []).length;
dy = dy.replace(/remorse/g, 'regret');
fs.writeFileSync(dyp, dy, 'utf8');

// 自校验：除 remorse→regret 外，逐字段一致
const dyAfter = loadY(dy);
let diff = 0;
outer:
for (let i = 0; i < dyAfter.length; i++) {
  const a = dyAfter[i], b = dyBefore[i];
  for (const k of Object.keys(b)) {
    const av = JSON.stringify(a[k]).replace(/regret/g, 'remorse');
    if (av !== JSON.stringify(b[k])) { diff++; console.error('卦' + b.n + '.' + k + ' 不一致'); break outer; }
  }
}
if (diff) { console.error('data-yijing.js 自校验失败'); process.exit(1); }
console.log('data-yijing.js：remorse→regret ' + dyCount + ' 处，其余字段逐字未动 ✓');

/* ---------- 2) index.html ---------- */
const hp = path.join(ROOT, 'index.html');
let html = fs.readFileSync(hp, 'utf8');
const htmlBak = path.join(ROOT, 'index.html.before_hui_' + stamp);
if (!fs.existsSync(htmlBak)) fs.writeFileSync(htmlBak, html, 'utf8');

// 词条表两处：Remorse / Remorse fades → Regret / Regret fades
html = html.replace("{ w:'悔', we:'Remorse'", "{ w:'悔', we:'Regret'");
html = html.replace("{ w:'悔亡', we:'Remorse fades'", "{ w:'悔亡', we:'Regret fades'");
html = html.replace("de:'A remorse that was present is dissolved.'", "de:'A regret that was present is dissolved.'");

// PAIRS 第 8 列的 remorse → regret（小写）
const htmlCount = (html.match(/remorse/g) || []).length;
html = html.replace(/remorse/g, 'regret');
fs.writeFileSync(hp, html, 'utf8');

// 确认 remorse 归零
const left = (fs.readFileSync(hp, 'utf8').match(/remorse/gi) || []).length;
if (left) { console.error('index.html 仍有 remorse 残留 ' + left + ' 处'); process.exit(1); }
console.log('index.html：remorse→regret（含 Remorse 词条表 2 处 + PAIRS ' + (htmlCount - 2) + ' 处）✓');

console.log('\n备份：data-yijing.js.before_hui_' + stamp + '、index.html.before_hui_' + stamp);
