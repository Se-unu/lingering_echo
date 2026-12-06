/* 文档核查：把文档里断言过的数字一次性量出来，避免逐条手数出错 */
const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');
const out = {};

const styleS = html.indexOf('<style>'), styleE = html.indexOf('</style>');
const css = html.slice(styleS + 7, styleE);
out.cssLines = css.split('\n').length;
out.cssSections = (css.match(/\/\* -{3,}[^*]*?-{3,} \*\//g) || []).length;
out.cssSectionNames = (css.match(/\/\* -{3,} ?([^*]*?) ?-{3,} \*\//g) || []).map(s => s.replace(/\/\* -{3,} ?| ?-{3,} \*\//g, ''));

const jsS = html.lastIndexOf('<script>'), jsE = html.lastIndexOf('</script>');
const js = html.slice(jsS + 8, jsE);
out.jsLines = js.split('\n').length;
const jsSecs = js.match(/\/\* =+ [^*]+? =+ \*\//g) || [];
out.jsSections = jsSecs.length;
out.jsSectionNames = jsSecs.map(s => s.replace(/\/\* =+ | =+ \*\//g, ''));

out.innerHTMLCount = (html.match(/innerHTML\s*=/g) || []).length;
out.querySelectorAllCount = (html.match(/querySelectorAll\(/g) || []).length;
out.addEventListenerCount = (html.match(/addEventListener\(/g) || []).length;

/* 具名函数 + 行数 */
const fnRe = /^\s{0,4}function (\w+)\(/gm;
const fns = [];
let m;
while ((m = fnRe.exec(js))) fns.push({ name: m[1], idx: m.index });
fns.forEach((f, i) => {
  const startLine = js.slice(0, f.idx).split('\n').length;
  /* 用大括号配平找函数结束 */
  let depth = 0, started = false, end = js.length;
  for (let p = js.indexOf('{', f.idx); p < js.length; p++) {
    const c = js[p];
    if (c === '{') { depth++; started = true; }
    else if (c === '}') { depth--; if (started && depth === 0) { end = p; break; } }
  }
  const endLine = js.slice(0, end).split('\n').length;
  f.lines = endLine - startLine + 1;
});
out.fnCount = fns.length;
out.fnTop = fns.map(f => `${f.name} ${f.lines}`).sort((a, b) => parseInt(b.split(' ')[1]) - parseInt(a.split(' ')[1])).slice(0, 8);

/* SH_T 档数 */
const shS = html.indexOf('const SH_T = {'), shE = html.indexOf('};', shS);
const shBlock = html.slice(shS, shE);
out.shTiers = (shBlock.match(/^\s{4}\w+\s*:\s*\{/gm) || []).length;
out.shTierNames = (shBlock.match(/^\s{4}(\w+)\s*:\s*\{/gm) || []).map(s => s.trim().replace(/\s*:\s*\{/, ''));

/* .wrap 宽度 */
out.wrapRule = (css.match(/\.wrap\{[^}]*\}/) || [''])[0];
out.mediaQueries = (css.match(/@media\([^)]+\)/g) || []);
/* 640 断点里牌网格列数 */
const m640 = css.match(/@media\(max-width:640px\)\{([\s\S]*?)\n  \}/);
out.block640 = m640 ? m640[1].replace(/\n\s*/g, ' ').slice(0, 400) : '(未找到)';
/* grid 牌列 */
out.gridRule = (css.match(/\.grid\{[^}]*\}/) || [''])[0];

/* 数据体量 */
const dsz = {};
['data.js', 'data-yijing.js', 'data-oracle.js', 'notes.js'].forEach(f => {
  dsz[f] = fs.statSync(f).size;
});
out.dataBytes = dsz;
out.totalBytes = fs.statSync('index.html').size + Object.values(dsz).reduce((a, b) => a + b, 0);

console.log(JSON.stringify(out, null, 1));
