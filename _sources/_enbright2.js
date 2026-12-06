/* 补第二刀：把第一版漏掉的英文小字一并调亮
   第一版的 isEn 正则只认「-en」后缀（+ .yaoen），漏了三族：
     a) 只写「.en-l」的英文正文（`.en-l` 本身不含「-en」）
     b) <i> 包裹的英文（牌名英文、依据英文、断语英文…）
     c) <em> 包裹的英文大写小标（ABOUT / MAJ. / Download…）
   手法：按「选择器 + 旧 opacity」精确成对替换，命中数必须等于条目数，
         任何一条没命中就报错退出——不做静默跳过。 */
const fs = require('fs');
const path = require('path');
const p = path.join(__dirname, '..', 'index.html');
const bakPath = path.join(__dirname, '..', 'index.html.before_enbright2_20261206');

let s = fs.readFileSync(p, 'utf8');
if (!fs.existsSync(bakPath)) fs.writeFileSync(bakPath, s, 'utf8');

const st = s.indexOf('<style>'), en = s.indexOf('</style>');
let css = s.slice(st, en);

/* 选择器 → 旧 opacity（严格照抄文件里的写法） */
const LIST = [
  ['.tab em', '.6'],
  ['.chip em', '.7'],
  ['.chip.on em', '.8'],
  ['.draw em', '.8'],
  ['.a-note i', '.7'],
  ['.empty span', '.6'],
  ['.hc-lead span', '.7'],
  ['.intro-link em', '.65'],
  ['.in-h em', '.7'],
  ['.ans-link span', '.7'],
  ['.oitem .ot .ot-name i', '.7'],
  ['.oitem .ot em i', '.7'],
  ['.a-pairline em i', '.62'],
  ['.a-basis i', '.7'],
  ['.a-verdict i', '.66'],
  ['.pgroup em', '.75'],
  ['.pc-name i', '.66'],
  ['.pc-txt i', '.85'],
  ['.read-btn em', '.7'],
  ['.g-nav-btn em', '.65'],
  ['.en-l', '.72'],
  ['.g-stage-c .en-l,.g-stage-d .en-l', '.66'],
  ['.ge-key .en-l,.gnx-d .en-l', '.66'],
  ['.gy-sub .en-l', '.62'],
  ['.ge-sign .en-l', '.62'],
  ['.gnx-s .en-l', '.62'],
  ['.g-lead .en-l', '.6'],
  ['.g-foot .en-l', '.58'],
  ['.g-term .en-l', '.6'],
  ['.grel .en-l', '.62'],
  ['.g-stage-h em', '.6'],
  ['.gj-h em', '.7'],
  ['.gj-ce', '.66'],
  ['.gp-k i', '.68'],
  ['.gp-ce', '.66'],
  ['.gy-col p>em', '.7'],
  ['.ge-h em', '.6'],
  ['.gnx-n i,.gnx-t i', '.66'],
  ['.gnx-s b i', '.6'],
  ['.g-term-h em', '.68'],
  ['.posrow .pr-s em', '.6'],
  ['.grel-h em', '.65'],
  ['.nav button i', '.62']
];

const esc = str => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let hit = 0;
const missed = [], capped = [];

for (const [sel, oldV] of LIST) {
  const oldN = parseFloat(oldV);
  const newN = Math.min(0.92, Math.round((oldN + 0.08) * 100) / 100);
  const newV = String(newN).replace(/^0/, '');
  if (newN < oldN + 0.08 - 1e-9) capped.push(sel + '（封顶 .92）');

  /* 只匹配「行首缩进 + 选择器 + {」的规则，避免 .en-l 命中 .g-lead .en-l */
  const re = new RegExp('(^|\\n)([ \\t]*)' + esc(sel) + '\\{([^}]*)\\}');
  const before = css;
  css = css.replace(re, (all, nl, ind, dec) => {
    const decNew = dec.replace(/(opacity\s*:\s*)(\.\d+)/, (m, k, v) => {
      if (Math.abs(parseFloat(v) - oldN) > 1e-9) return m;  /* 旧值不符，不动 */
      hit++;
      return k + newV;
    });
    return nl + ind + sel + '{' + decNew + '}';
  });
  if (before === css) missed.push(sel + ' (期望 .' + oldV.replace('.', '') + ')');
}

if (missed.length) {
  console.error('未命中 ' + missed.length + ' 条：\n  ' + missed.join('\n  '));
  process.exit(1);
}
if (hit !== LIST.length) {
  console.error('命中 ' + hit + ' 条，与清单 ' + LIST.length + ' 条不符，已中止（未写盘）');
  process.exit(1);
}

s = s.slice(0, st) + css + s.slice(en);
fs.writeFileSync(p, s, 'utf8');
console.log('第二刀：英文小字规则调亮 ' + hit + ' 条');
if (capped.length) console.log('封顶 .92：' + capped.join('、'));
console.log('备份：index.html.before_enbright2_20261206（回退只需覆盖回来）');
