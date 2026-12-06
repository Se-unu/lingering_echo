// 计算英文小字逐档的真实对比度：先按 alpha 与底色复合，再算 WCAG 比值
function lin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
function lum(r, g, b) { return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); }
function cr(L1, L2) { const a = Math.max(L1, L2), b = Math.min(L1, L2); return (a + 0.05) / (b + 0.05); }
function eff(col, a, bg) { return col.map((c, i) => a * c + (1 - a) * bg[i]); }

const OLD = [0x6f, 0x68, 0x5d], NEW = [0x85, 0x7d, 0x6f];
/* 弹层不是纯色：.sheet 是 linear-gradient(170deg,#171321,#0d0b13 60%)，
   顶部最亮、对比最低，故两处都算，取最差的一档当结论。
   （早前这里误用了 --panel #14111d —— 那是未被任何规则引用的预留变量，不在页面上。） */
const BGS = [['页面底 #0a0910', [10, 9, 16]],
             ['弹层顶 #171321（最差）', [23, 19, 33]],
             ['弹层底 #0d0b13', [13, 11, 19]]];

// [名称, 字号, 旧alpha, 新alpha]
const tiers = [
  ['不透明基准（变量本身）', '—', 1.00, 1.00],
  ['.yaoen 爻辞英译', '11px', .85, .92],
  ['.pc-txt i 牌义英译', '10px', .85, .92],
  ['.ckey-en 关键词英文', '9.5px', .75, .83],
  ['h1 .h-en 页头英文', '11px', .70, .78],
  ['.pgroup em 族名英文', '9.5px', .75, .83],
  ['.en-l 读法英文正文', '10px', .72, .80],
  ['.gj-ce / .gp-ce 读卦英文', '9.5px', .66, .74],
  ['.g-stage-c/d .en-l', '10px', .66, .74],
  ['.chip em 筛选英文', '9px', .70, .78],
  ['.g-lead .en-l 引导语', '9.5px', .60, .68],
  ['.tab em 标签英文', '10px', .60, .68],
  ['.nav button i 翻页英文', '8.5px', .62, .70],
  ['.g-foot .en-l 页脚', '9px', .58, .66]
];

for (const [label, bg] of BGS) {
  const Lbg = lum(bg[0], bg[1], bg[2]);
  console.log('\n== ' + label + ' ==');
  tiers.forEach(([name, px, a0, a1]) => {
    const c0 = cr(lum(...eff(OLD, a0, bg)), Lbg);
    const c1 = cr(lum(...eff(NEW, a1, bg)), Lbg);
    console.log(
      name.padEnd(26) + px.padEnd(7) +
      (a0.toFixed(2) + '→' + a1.toFixed(2)).padEnd(12) +
      c0.toFixed(2) + ' → ' + c1.toFixed(2) +
      '   ' + (c1 / c0).toFixed(2) + '×' + (c1 >= 4.5 ? '  AA' : c1 >= 3 ? '  AA-Large' : '')
    );
  });
}
