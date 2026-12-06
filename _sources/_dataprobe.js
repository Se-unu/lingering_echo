/* 数据口径核查：字段长度上下限、键数、示例值是否与现行数据相符 */
const fs = require('fs'), vm = require('vm');
const ctx = { window: {}, console };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['data.js', 'data-yijing.js', 'data-oracle.js', 'notes.js']) {
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
}
const T = ctx.TAROT, Y = ctx.YIJING, O = ctx.ORACLE, N = ctx.NOTES;
const stat = (arr, fn) => {
  const v = arr.map(fn);
  return { min: Math.min(...v), max: Math.max(...v) };
};
/* 只统计非空值 */
const nonEmpty = (arr, fn) => arr.map(fn).filter(x => x != null && x !== '' && !(Array.isArray(x) && !x.length));

console.log('TAROT', T.length);
console.log('  key 长度', JSON.stringify(stat(T, c => (c.key || []).length)));
console.log('  keyEn 长度', JSON.stringify(stat(T, c => (c.keyEn || []).length)));
console.log('  sym 长度', JSON.stringify(stat(T, c => (c.sym || []).length)));
console.log('  symEn 长度', JSON.stringify(stat(T, c => (c.symEn || []).length)));
console.log('  poem 长度', JSON.stringify(stat(T, c => (c.poem || []).length)));
console.log('  poem 空值数', T.filter(c => !c.poem || !c.poem.length).length);
console.log('  字段集', Object.keys(T[0]).join(','));
console.log('  愚人 id/en', T[0].id, '/', T[0].en);
console.log('  愚人 sym[0]', T[0].sym[0]);

console.log('\nYIJING', Y.length);
const y1 = Y[0];
console.log('  卦1', y1.n, y1.name, '| en =', y1.en);
console.log('  字段集', Object.keys(y1).join(','));
console.log('  yao 长度', JSON.stringify(stat(Y, h => (h.yao || []).length)));
console.log('  poem 长度', JSON.stringify(stat(Y, h => (h.poem || []).length)));
console.log('  read 非空数', Y.filter(h => h.read).length);
console.log('  textRead 非空数', Y.filter(h => h.textRead).length);
console.log('  含 The Creative 的 en 数', Y.filter(h => /The Creative|The Receptive|The Abysmal|The Clinging|Arousing|Keeping Still|The Joyous|The Gentle/.test(h.en)).length);
console.log('  en 样例', Y.slice(0, 3).map(h => h.en).join(' | '));

console.log('\nORACLE', O.length, ' 字段', Object.keys(O[0]).join(','));
console.log('  up 非空', O.filter(o => o.up).length, ' rev 非空', O.filter(o => o.rev).length);

console.log('\nNOTES 键数', Object.keys(N).length);
const keys = Object.keys(N);
console.log('  键名样例', keys.slice(0, 2).join(','), '…', keys.slice(-2).join(','));
console.log('  非空值的键', keys.filter(k => (N[k] || []).filter(s => s && s.trim()).length).length);

/* 结构数据是否都在 index.html */
const html = fs.readFileSync('index.html', 'utf8');
['PAIRS', 'CUT', 'PAIR_FAM', 'MOTIF_EN', 'USE_YAO'].forEach(n => {
  const re = new RegExp('const ' + n + '\\s*=');
  console.log('  结构常量', n, re.test(html) ? '✓' : '✗');
});
