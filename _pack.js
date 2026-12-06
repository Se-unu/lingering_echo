/* 发布打包：把站点白名单拷进 _dist/，并在拷之前/之后各做一遍校验。
 *
 * 为什么要它：这一版仓库里除了站点，还躺着三样不能公开的东西——
 *   1) _sources/wilhelm/ 是 Wilhelm/Baynes 英译的全文抓取（448 条重写的源文本）；
 *   2) data-yijing.js.before_note、index.html.before_* 是 448 条改版前的旧英译；
 *   3) _sources/pdf_pages.json、对照表.md 是另一本在版书《塔罗葵花宝典》的全文/摘录。
 * 只要把整个目录推上去当站点，这三样全部可被 URL 直接下载，
 * 那么「448 条已改自撰」这件事在部署那一刻就等于没做。
 * 所以发布只走本文件定义的白名单，黑名单校验留两道（拷贝前查源、拷贝后查产物）。
 *
 *    node _pack.js           # 重建 _dist/
 *    node _pack.js --check   # 只验已有的 _dist/ 干不干净
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = __dirname;
const OUT = path.join(ROOT, '_dist');
const checkOnly = process.argv.includes('--check');

/* ---------- 白名单：站点真正需要的东西，一条不多一条不少 ---------- */
const PAGES = ['index.html'];
const SCRIPTS = ['data.js', 'data-yijing.js', 'data-oracle.js', 'notes.js'];
const ICONS = ['favicon.png', 'apple-touch-icon.png', 'og.png'];
const IMG_GLOB = /\.jpg$/i;          /* img/ 下只要 78 张牌图；mark*.png 只在本地用来出图标 */

/* ---------- 黑名单：产物里出现这些，说明白名单漏了 ---------- */
const FORBIDDEN_PATH = [
  /(^|\/)_sources(\/|$)/, /(^|\/)docs(\/|$)/, /\.before_/, /\.bak$/, /\.before\b/,
  /(^|\/)_[^/]*\.(js|ps1|txt)$/, /\.md$/, /wilhelm/, /pdf_pages/, /对照表/, /校对清单/, /母题库/
];

/* ---------- 内容红线：旧译特征串（必须为 0） ---------- */
const FORBIDDEN_TEXT = [
  [/furthers one/i, 'Wilhelm/Baynes 措辞'],
  [/superior man/i, 'Wilhelm/Baynes 措辞'],
  [/sublime success/i, 'Wilhelm/Baynes 措辞'],
  [/supreme good fortune/i, 'Wilhelm/Baynes 措辞'],
  [/No blame\b/, 'Wilhelm/Baynes 措辞'],
  [/perseverance furthers/i, 'Wilhelm/Baynes 措辞'],
  /* 这三句是《塔罗葵花宝典》原书牌面描述里的长句，取自 _sources/对照表.md 的「书」列。
     站内牌义是归纳，不是照抄；只要这三句没出现在产物里，就说明没有长段搬运。 */
  [/愚人穿着色彩斑斓的服装/, '《塔罗葵花宝典》正文'],
  [/象征经验的包袱系于其上/, '《塔罗葵花宝典》正文'],
  [/象征他前方未知的旅程/, '《塔罗葵花宝典》正文']
];

/* 书名本身不是红线：注明来源是应当的，只提示不拦 */
const NOTE_TEXT = [[/塔罗葵花宝典|葵花宝典|se-unu/i, '出处标注（保留即可，不是复制）']];

const TEXT_EXT = /\.(html|js|css|txt|json|md)$/i;

function walk(dir, base = '') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? base + '/' + e.name : e.name;
    if (e.isDirectory()) out.push(...walk(path.join(dir, e.name), rel));
    else out.push(rel);
  }
  return out;
}

function listWhitelist() {
  const files = [...PAGES, ...SCRIPTS, ...ICONS];
  const imgDir = path.join(ROOT, 'img');
  if (fs.existsSync(imgDir)) {
    fs.readdirSync(imgDir).filter(n => IMG_GLOB.test(n)).sort().forEach(n => files.push('img/' + n));
  }
  return files;
}

/* ---------- 1. 源侧：白名单文件必须存在 ---------- */
const wanted = listWhitelist();
const missing = wanted.filter(f => !fs.existsSync(path.join(ROOT, f)));
if (missing.length) {
  console.error('白名单里有 ' + missing.length + ' 个文件不存在：\n  ' + missing.join('\n  '));
  process.exit(1);
}

/* ---------- 2. --check：只验既有产物 ---------- */
function auditOut(dir) {
  const files = walk(dir);
  const badPath = files.filter(f => FORBIDDEN_PATH.some(re => re.test(f)));
  const badText = [], notes = [];
  for (const f of files) {
    if (!TEXT_EXT.test(f)) continue;
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    s.split('\n').forEach((line, i) => {
      for (const [re, why] of FORBIDDEN_TEXT) {
        if (re.test(line)) { badText.push(f + ':' + (i + 1) + '  ' + why + ' → ' + line.trim().slice(0, 60)); }
      }
      for (const [re, why] of NOTE_TEXT) {
        if (re.test(line)) { notes.push(f + ':' + (i + 1) + '  ' + why); }
      }
    });
  }
  return { files, badPath, badText, notes };
}

if (checkOnly) {
  if (!fs.existsSync(OUT)) { console.error('没有 _dist/，先跑 node _pack.js'); process.exit(1); }
  const r = auditOut(OUT);
  console.log('_dist/ 共 ' + r.files.length + ' 个文件');
  console.log('越界路径：' + (r.badPath.length ? '\n  ' + r.badPath.join('\n  ') : '0'));
  console.log('红线文本：' + (r.badText.length ? '\n  ' + r.badText.join('\n  ') : '0'));
  if (r.notes.length) console.log('提示：' + r.notes.length + ' 处\n  ' + r.notes.join('\n  '));
  process.exit(r.badPath.length || r.badText.length ? 1 : 0);
}

/* ---------- 3. 重建 ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
for (const f of wanted) {
  const dst = path.join(OUT, f);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(path.join(ROOT, f), dst);
}
/* GitHub Pages 默认走 Jekyll；关掉它，免得下划线开头的文件被吞 */
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

/* ---------- 4. 产物侧：路径与文本各扫一遍 ---------- */
const r = auditOut(OUT);
if (r.badPath.length || r.badText.length) {
  console.error('产物校验失败，已停：');
  if (r.badPath.length) console.error('  越界路径 ' + r.badPath.length + ' 个：\n    ' + r.badPath.join('\n    '));
  if (r.badText.length) console.error('  红线文本 ' + r.badText.length + ' 处：\n    ' + r.badText.join('\n    '));
  process.exit(1);
}

/* ---------- 5. 报账 ---------- */
let total = 0, text = 0, gz = 0;
for (const f of r.files) {
  const b = fs.statSync(path.join(OUT, f)).size;
  total += b;
  if (TEXT_EXT.test(f)) { text += b; gz += zlib.gzipSync(fs.readFileSync(path.join(OUT, f))).length; }
}
const kb = n => (n / 1024).toFixed(0) + ' KB';
console.log('已产出 _dist/ —— ' + r.files.length + ' 个文件，' + kb(total));
console.log('  页面 + 数据（文本）：' + kb(text) + '，gzip 后 ' + kb(gz));
console.log('  牌图 78 张：' + kb(total - text));
console.log('  路径越界 0，红线文本 0（旧译特征串 6 条 + 原书指纹句 3 条，均已扫过）');
if (r.notes.length) console.log('  提示 ' + r.notes.length + ' 处：' + r.notes.join('；'));
console.log('  未收录：_sources/、docs/、*.before_*、*.bak、_run.js、_pack.js、*.ps1、*.md');
