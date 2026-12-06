/* 一次性迁移：合参 54 → 39（只留「稳」），母题重新分族 */
const fs = require('fs');
const P = 'index.html';
let s = fs.readFileSync(P, 'utf8');

/* ---------- 1. 取 PAIRS ---------- */
const mark = 'const PAIRS = [';
const i = s.indexOf(mark);
let d = 0, j = i + mark.length - 1;
for (; j < s.length; j++){ const c = s[j]; if (c === '[') d++; else if (c === ']'){ d--; if (d === 0) break; } }
const PAIRS = new Function('return ' + s.slice(i + mark.length - 1, j + 1))();

/* ---------- 2. 取易经英译，按中文对齐 ---------- */
const win = {};
new Function('window', fs.readFileSync('data-yijing.js', 'utf8'))(win);
const MAP = new Map();
win.YIJING.forEach(hx => {
  (hx.yao || []).forEach((t, k) => { if (hx.yaoEn && hx.yaoEn[k]) MAP.set(t.replace(/。$/, ''), hx.yaoEn[k]); });
  if (hx.text && hx.textEn) MAP.set(hx.text.replace(/。$/, ''), hx.textEn);
});

/* ---------- 3. 过滤 + 重分族 + 排序 ---------- */
const FAM_ORDER = { A: 0, B: 1, C: 2, D: 3, E: 4 };
const MOTIF_ORDER = {
  A: ['等待', '审慎'],
  B: ['疾进', '坚守', '休整', '已足'],
  C: ['退守', '抉择', '自缚', '倾覆', '复元'],
  D: ['求教', '独处', '不对等', '相应', '给予', '合作', '言语'],
  E: ['过度', '减损', '秩序']
};
const REFAM = { '已足': 'B', '退守': 'C' };

let rows = PAIRS.filter(p => p[6] === '稳').map(p => p.slice());
const dropped = PAIRS.filter(p => p[6] !== '稳');
rows.forEach(p => { if (REFAM[p[1]]) p[0] = REFAM[p[1]]; });

let fix = 0, miss = [];
rows.forEach(p => {
  const a = p[4].indexOf('「'), b = p[4].lastIndexOf('」');
  const zh = p[4].slice(a + 1, b).replace(/。$/, '');
  const en = MAP.get(zh);
  if (!en) { miss.push(p[2]); return; }
  if (en !== p[8]) { p[8] = en; fix++; }
});

rows.sort((x, y) => {
  const fx = FAM_ORDER[x[0]], fy = FAM_ORDER[y[0]];
  if (fx !== fy) return fx - fy;
  return MOTIF_ORDER[x[0]].indexOf(x[1]) - MOTIF_ORDER[y[0]].indexOf(y[1]);
});

console.log('留 ' + rows.length + ' 组，删 ' + dropped.length + ' 组；英译同步 ' + fix + ' 条；未对上 ' + (miss.length ? miss.join(',') : '无'));
const famCount = {};
rows.forEach(p => { famCount[p[0]] = (famCount[p[0]] || 0) + 1; });
console.log('族数', famCount);

/* ---------- 4. 重写 PAIRS 块 ---------- */
const FAMNAME = { A: '等与察', B: '进与止', C: '退与转', D: '人与人', E: '节与减' };
const esc = v => String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
let out = '';
let cf = null, cm = null;
rows.forEach(p => {
  if (p[0] !== cf || p[1] !== cm){
    cf = p[0]; cm = p[1];
    const n = rows.filter(q => q[0] === cf && q[1] === cm).length;
    out += '    /* ' + cf + ' ' + FAMNAME[cf] + ' · ' + cm + ' ' + n + ' */\n';
  }
  out += '    [' + p.map(v => "'" + esc(v) + "'").join(',') + '],\n';
});
s = s.slice(0, i + mark.length) + '\n' + out + '  ]' + s.slice(j + 1);

/* ---------- 5. 重写 CUT ---------- */
const cm2 = 'const CUT = {';
const ci = s.indexOf(cm2);
let d2 = 0, cj = ci + cm2.length - 1;
for (; cj < s.length; cj++){ const c = s[cj]; if (c === '{') d2++; else if (c === '}'){ d2--; if (d2 === 0) break; } }
const CUT = new Function('return (' + s.slice(ci + cm2.length - 1, cj + 1) + ')')();
const keep = [];
const seen = new Set();
rows.forEach(p => { if (!seen.has(p[2])) { seen.add(p[2]); keep.push(p[2]); } });
const dead = Object.keys(CUT).filter(k => !seen.has(k));
const keyFam = {};
rows.forEach(p => { if (!keyFam[p[2]]) keyFam[p[2]] = p[0]; });
const w = k => [...k].reduce((n, ch) => n + (/[\u4e00-\u9fa5]/.test(ch) ? 2 : 1), 0);
const maxW = Math.max(...keep.map(k => w("'" + k + "':")));
let co = '';
let cf2 = null;
keep.forEach(k => {
  if (keyFam[k] !== cf2){
    cf2 = keyFam[k];
    co += '    /* ' + cf2 + ' ' + FAMNAME[cf2].split('').join(' ') + ' */\n';
  }
  const lab = "'" + k + "':";
  co += '    ' + lab + ' '.repeat(maxW - w(lab) + 1) + '[' + "'" + esc(CUT[k][0]) + "', '" + esc(CUT[k][1]) + "'],\n";
});
console.log('CUT 留 ' + keep.length + ' 条，删 ' + dead.length + ' 条：' + dead.join('、'));
s = s.slice(0, ci + cm2.length) + '\n' + co + '  }' + s.slice(cj + 1);

/* ---------- 6. 族名、母题表、等级表 ---------- */
s = s.replace("['C','择 与 变','Choice &amp; Turn'],", "['C','退 与 转','Withdraw &amp; Turn'],");
s = s.replace("'幻象':'Illusion', ", '').replace("'直面':'Facing', ", '')
     .replace("'谷底':'The Bottom', ", '').replace("'了结':'Closure', ", '');
s = s.replace("  const GRADE_EN = {'稳':'Solid','中':'Partial'};\n", '');

/* ---------- 7. 拆掉强度徽标 ---------- */
s = s.replace(/  \.pc-g\{[^}]*\}\n  \.pc-g i\{[^}]*\}\n  \.pc-g\.mid\{[^}]*\}\n/, '');
s = s.replace("        const solid = p[6] === '稳';\n", '');
s = s.replace(
  '`<span class="pc-g${solid ? \'\' : \' mid\'}">${p[6]}<i>${solid ? \'Solid\' : \'Partial\'}</i></span></div>`',
  '</div>`');
s = s.replace('      <div class="hdist">强度<span class="hdist-en">Strength</span> <span>稳 39 组 · 两句可互证　中 15 组 · 只在某一层面对得上</span></div>\n', '');

/* ---------- 8. 54 → 39 ---------- */
const swaps = [
  ['合参答案之书<em>Cross-ref. · 54</em>', '合参答案之书<em>Cross-ref. · 39</em>'],
  ['<h3>合参<em>等概率 · 54 组</em><span class="hc-en">Equal probability · 54</span></h3>',
   '<h3>合参<em>等概率 · 39 组</em><span class="hc-en">Equal probability · 39</span></h3>'],
  ['<li>五十四组，每组一条塔罗、一条易经，另加一句<b>「断」</b>作结。<span class="hc-en">54 pairs: one tarot line, one I Ching line, closed by a verdict.</span></li>',
   '<li>三十九组，每组一条塔罗、一条易经，另加一句<b>「断」</b>作结。<span class="hc-en">39 pairs: one tarot line, one I Ching line, closed by a verdict.</span></li>'],
  ['五十四组皆依此配成。<span class="hc-en">In every pair the two lines share one kind of move — hold, withdraw, advance, reduce, wait — and one stage: not yet, at the brink, under way, already past. All 54 are formed on these two points.</span>',
   '三十九组皆依此配成。<span class="hc-en">In every pair the two lines share one kind of move — hold, withdraw, advance, reduce, wait — and one stage: not yet, at the brink, under way, already past. All 39 are formed on these two points.</span>'],
  ['<p class="in-p"><b>合参</b>　五十四组，一条塔罗配一条易经。',
   '<p class="in-p"><b>合参</b>　三十九组，一条塔罗配一条易经。'],
  ['Cross-reference: 54 pairs, one tarot line joined to one I Ching line',
   'Cross-reference: 39 pairs, one tarot line joined to one I Ching line'],
  ['<tr><td>合参答案之书<span class="in-en">Cross-ref.</span></td><td>54</td>',
   '<tr><td>合参答案之书<span class="in-en">Cross-ref.</span></td><td>39</td>'],
  ['每组 <b>1/54</b>', '每组 <b>1/39</b>'],
  ['each pair drawn at 1/54', 'each pair drawn at 1/39'],
  ["lead:'五十四组，塔罗一条，易经一条，另给一断。", "lead:'三十九组，塔罗一条，易经一条，另给一断。"],
  ["len:'54 pairs, one tarot line, one I Ching line, and a verdict.", "len:'39 pairs, one tarot line, one I Ching line, and a verdict."],
  ['/* ============ 合参答案之书 · 54 组 ============ */', '/* ============ 合参答案之书 · 39 组 ============ */'],
  ['以小格为键 —— 五十四格互不重复', '以小格为键 —— 三十九格互不重复'],
  ['/* ---- 全量列举：合参 54 组 ---- */', '/* ---- 全量列举：合参 39 组 ---- */']
];
const bad = [];
swaps.forEach(([a, b]) => { if (!s.includes(a)) bad.push(a.slice(0, 28)); else s = s.split(a).join(b); });
console.log('文案替换失败 ' + bad.length + ' 处' + (bad.length ? '：' + bad.join(' | ') : ''));

fs.writeFileSync(P, s);
