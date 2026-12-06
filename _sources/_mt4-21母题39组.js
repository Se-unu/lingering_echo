/* 母题库瘦身：只留现用的 39 组 / 21 母题 */
const fs = require('fs');
const P = '_sources/母题库-中西对照.md';
const src = fs.readFileSync(P, 'utf8').split(/\r?\n/);

/* ---- 现用 39 组：族 / 母题 / 组数 / 顺序 ---- */
const h2 = fs.readFileSync('index.html', 'utf8');
const i = h2.indexOf('const PAIRS = ['); let d = 0, j = i + 14;
for (; j < h2.length; j++){ const c = h2[j]; if (c === '[') d++; else if (c === ']'){ d--; if (d === 0) break; } }
const PAIRS = new Function('return ' + h2.slice(i + 14, j + 1))();
const FAMNAME = { A: '等与察', B: '进与止', C: '退与转', D: '人与人', E: '节与减' };
const FAMEN = { A: 'Wait & See', B: 'Advance & Halt', C: 'Withdraw & Turn', D: 'With Others', E: 'Measure & Reduce' };
const ORDER = {
  A: ['等待', '审慎'], B: ['疾进', '坚守', '休整', '已足'], C: ['退守', '抉择', '自缚', '倾覆', '复元'],
  D: ['求教', '独处', '不对等', '相应', '给予', '合作', '言语'], E: ['过度', '减损', '秩序']
};
const CNT = {};
PAIRS.forEach(p => { CNT[p[1]] = (CNT[p[1]] || 0) + 1; });

/* ---- 定位四大节 ---- */
const at = t => src.findIndex(l => l.startsWith(t));
const i2 = at('## 二、'), i3 = at('## 三、'), i5 = at('## 五、'), i6 = at('## 六、');

/* ---- 解析某一节为 {族: [{name,en,lines}]} ---- */
function parse(sec){
  const fams = {}; let cur = null, curBlock = null;
  sec.forEach(l => {
    const m = /^### ([A-E])\./.exec(l);
    if (m){ cur = m[1]; fams[cur] = []; curBlock = null; return; }
    if (/^### /.test(l) && !/^### [A-E]\./.test(l)){ curBlock = null; return; }
    if (/^## /.test(l)){ curBlock = null; return; }
    if (/^\*\*/.test(l) && cur){
      const nm = /^\*\*\s*(?:\d+\.\s*)?([^·*]+?)\s*·\s*([^*]*?)\s*\*\*/.exec(l);
      curBlock = { name: nm ? nm[1].trim() : l, en: nm ? nm[2].trim() : '', lines: [l] };
      fams[cur].push(curBlock); return;
    }
    if (curBlock) curBlock.lines.push(l);
  });
  /* 去尾空行、去强度行、去 --- 分隔；表内删「中」行、删强度列 */
  Object.values(fams).forEach(arr => arr.forEach(b => {
    b.lines = b.lines.filter(l => !/^- 强度：/.test(l));
    b.lines = b.lines.filter(l => {
      if (!/^\|/.test(l)) return true;
      const c = l.split('|').map(x => x.trim());
      return c.length < 7 || c[5] !== '中';
    });
    b.lines = b.lines.map(l => {
      if (!/^\|/.test(l)) return l;
      const p = l.split('|');
      return p.length === 7 ? p.slice(0, 5).join('|') + '|' : l;
    });
    b.rows = b.lines.filter(l => /^\|/.test(l)).length - 2;
    while (b.lines.length && (!b.lines[b.lines.length - 1].trim() || b.lines[b.lines.length - 1].trim() === '---')) b.lines.pop();
  }));
  return fams;
}

const S2 = parse(src.slice(i2, i3));
const S5 = parse(src.slice(i5, i6));

/* ---- 按新序重排 ---- */
function rebuild(fams, isTable){
  const out = [];
  Object.keys(ORDER).forEach(f => {
    if (out.length) out.push('---', '');
    out.push('### ' + f + '. ' + FAMNAME[f] + ' · ' + FAMEN[f], '');
    ORDER[f].forEach((m, k) => {
      let b = (fams[f]||[]).find(x => x.name === m);
      if(!b){ for(const k of Object.keys(fams)){ b = fams[k].find(x => x.name === m); if(b) break; } }
      if (!b){ console.log('!! 缺块 ' + f + '/' + m); return; }
      const lines = b.lines.slice();
      const head = isTable
        ? '**' + m + ' · ' + b.en + '**（' + CNT[m] + ' 组）'
        : '**' + (k + 1 + (isTable ? 0 : 0)) + '. ' + m + ' · ' + b.en + '**' + (/（v2 新增[^）]*）/.exec(lines[0]) || [''])[0];
      lines[0] = head;
      out.push(...lines, '');
    });
  });
  return out;
}

/* §2 需要连续编号 1..21 */
let n2 = 0;
const sec2body = rebuild(S2, false).map(l => {
  const m = /^\*\*\d+\.\s*([^·*]+?)\s*·/.exec(l);
  if (!m) return l;
  n2++;
  return l.replace(/^\*\*\d+\./, '**' + n2 + '.');
});
const sec5body = rebuild(S5, true);

/* ---- 合计表与说明 ---- */
const stat = {};
Object.keys(ORDER).forEach(f => {
  const motifs = ORDER[f].length, rows = ORDER[f].reduce((a, m) => a + CNT[m], 0);
  stat[f] = { motifs, rows };
});
let tot = 0, totM = 0;
Object.values(stat).forEach(v => { tot += v.rows; totM += v.motifs; });
const tail = [
  '### 合计', '',
  '| 族 | 母题数 | 对读组 | 均数 |', '|---|---|---|---|',
  ...Object.keys(ORDER).map(f => '| ' + f + ' ' + FAMNAME[f] + ' | ' + stat[f].motifs + ' | ' + stat[f].rows + ' | ' + (stat[f].rows / stat[f].motifs).toFixed(1) + ' |'),
  '| **计** | **' + totM + '** | **' + tot + '** | ' + (tot / totM).toFixed(1) + ' |', '',
  '占塔罗 156 条的 **25.0%**。五族体量 8 / 8 / 7 / 9 / 7，最大最小相差 2 组。', '',
  '分族按**处置方向**定，不按概念相近：退守三组（当退则退、舍而不往、善退）与抉择、自缚、倾覆、复元同归「退与转」，退为干、转为变；已足只有一组「知止」，处置就是止，归「进与止」；秩序两组（立规、纪律）留在「节与减」，立规即先为众人立节度，未乱先有节。', ''
];

/* ---- 组装全文 ---- */
const head = [
  '# 母题库 · 塔罗答案之书 ↔ 易经答案之书（v4）', '',
  '用途：为「合参」（第三本答案之书）提供分组依据。156 条塔罗答案句 + 448 条易经卦爻辞，各打 1–2 个母题标签，同标签即互为参看。', '',
  '**当前进度**', '',
  '| 项 | 状态 |', '|---|---|',
  '| 母题 | **' + totM + ' 个在用**，分 5 族（见第二节；另有 4 个母题已停用，见版本沿革 v4） |',
  '| 并列式覆盖 | 塔罗 156 条约 85% 可归（见第三节） |',
  '| 1:1 对读 | **' + tot + ' 组**，全部达标，占 25.0%（见第五节） |',
  '| 易经 448 条打标 | **未做**，下一步的最大工作量 |',
  '| 界面 | 已上线，「合参」页 |', '',
  '**版本沿革**', '',
  '- v1：16 个母题，覆盖塔罗约 65%，落单 8 类处置方向。',
  '- v2：补至 25 个母题，覆盖约 85%，仍分 6 族。',
  '- v3：族按 1:1 对读组的实际产量重排为 5 族（11 / 11 / 9 / 12 / 11）；母题定义与判定标准不变，仅调整归属与序号；新增第五节 54 组对读全表。',
  '- v4（2026-12-05）：配对只留处置与阶段都直接对应的，54 组收为 **' + tot + ' 组**，五族重排为 **8 / 8 / 7 / 9 / 7**；本文件同步只留这 ' + tot + ' 组、' + totM + ' 母题。三处改动：已足由 E 入 B，退守由 B 入 C，C 由「择与变」改称「退与转」。幻象、直面、谷底、了结四母题停用——原有配对都需补一句才成立，不再入表，定义与本文件一并删去。', '',
  '---', '',
  '## 一、判定标准（先定死，避免附会）', '',
  '**收：两条答案指向同一种该做／不该做的动作，或同一种该有／不该有的姿态，且处境阶段相同。**', '',
  '**不收：**',
  '- 意象相同但处置相反（如「屋宇高大」↔「已足够」，只能作对照，不入正表）；',
  '- 只是情绪相近，处置动词不对应；',
  '- 方向同而阶段不同（如「将发」配「已过」）；',
  '- 需要补一句「其实也说得通」才能成立的——一律不收。', '',
  '**留空原则：** 条目打不上任何母题，就留空。空标签本身是信息（「这条没有跨系统的对应」），不为了覆盖率硬塞。', '',
  '---', ''
];

const out = [
  ...head,
  '## 二、五族 · ' + totM + ' 母题', '',
  ...sec2body,
  '## 三、覆盖率', '',
  '| 版本 | 母题数 | 族数 | 塔罗 156 条可归 | 说明 |', '|---|---|---|---|---|',
  '| v1 | 16 | — | 约 65% | 落单 8 类处置方向 |',
  '| v2 | 25 | 6 | 约 85% | 剩余多为纯陈述句（如「热闹之中，也可能孤独」），无处置方向 |',
  '| v3 | 25 | 5 | 约 85% | 母题不变，族按对读产量重排；另有 54 组可 1:1 对读 |',
  '| v4 | **21** | 5 | 约 82% | 四母题停用，其覆盖条目退回并列；对读 ' + tot + ' 组 |', '',
  '易经 448 条可归比例预计更低（约五至六成）：爻辞大量是情境叙事而非建议，本就不该强行归组。', '',
  '> 粗估各在用母题的样本量（打标后以实际为准）：等待 22、疾进 24、审慎 12、言语 14、过度 13、减损 12、坚守 14、退守 14、复元 12、抉择 7；样本偏少（≤3）的是：求教、合作、秩序、自缚。条目可带 1–2 个标签，故合计大于 156。', '',
  '**母题不宜再扩。** 超过 ' + totM + ' 个，「同母题并列」就会退化成近一对一配对，合参页也就失去意义。样本少于 3 的母题，打标后若确认太薄，并回相邻母题或标为「候选」。', '',
  '---', '',
  '## 四、已识别的坑', '',
  ...src.slice(at('## 四、') === -1 ? i3 : src.findIndex(l => l.startsWith('## 四、')) + 1, i5).filter(l => l.trim() !== '---'),
  '## 五、1:1 对读表（' + totM + ' 母题 · ' + tot + ' 组）', '',
  '判据：**处置动词 + 处境阶段**双对齐。多对一时取处置动词最贴近的一条落位，其余退回并列；一端站不住就整组不收。', '',
  ...sec5body,
  ...tail,
  '### 未收的几组（记录判断，避免以后重犯）', '',
  '- **宝剑八逆「困住自身的，始终是自己」× 坎卦上六「三年不得脱身，凶险」**：一是自缚可解，一是真困不解，属同题反解，只作对照。',
  '- **宝剑二逆「宜睁开眼睛，正视现实」× 睽卦九四「乖离而孤立，遇到善人」**：一是正视，一是遇合，只同「孤立」这一意象。',
  '- **圣杯七正「宜择一而行」× 大壮卦上六「不能退，也不能进」**：一是尚可择，一是皆不可，方向相反。',
  '- **宝剑十正 × 剥卦上九**：一是已至底、不再更坏，一是「硕果不食」，写的是留种而非到底，阶段不同。', '',
  '## 六、下一步', '',
  '1. ~~校准母题名与族归属~~：v4 已定 ' + totM + ' 母题、5 族，配对 ' + tot + ' 组。',
  '2. **给 448 条打标**（最重的一步）：先按卦义 + 爻位半自动预标，再逐条校正；打不上就留空。',
  '3. 给 156 条塔罗句打标：按第五节 ' + tot + ' 组的既有配对直接落标，其余按判定标准补。',
  '4. 若日后要补「谷底」「了结」一类处境：须新找处置与阶段都直接对应的配对，不沿用旧组；宁缺不凑。', ''
];

fs.writeFileSync(P, out.join('\n'));
console.log('母题 ' + totM + ' 组 ' + tot + ' | 族', JSON.stringify(stat));
