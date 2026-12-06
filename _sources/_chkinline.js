// 抽出 index.html 内联 <script> 逐块做语法检查
const fs = require('fs');
const vm = require('vm');
const s = fs.readFileSync('index.html', 'utf8');
const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
let m, i = 0, bad = 0, total = 0;
while ((m = re.exec(s))) {
  i++;
  const code = m[1];
  const lineNo = s.slice(0, m.index).split('\n').length;
  total += code.length;
  try {
    new vm.Script(code, { filename: 'inline#' + i });
    console.log('block ' + i + ' (起始行 ' + lineNo + ', ' + code.length + ' 字符) OK');
  } catch (e) {
    bad++;
    console.log('block ' + i + ' (起始行 ' + lineNo + ') 语法错误: ' + e.message);
  }
}
console.log('内联块 ' + i + ' 个 | 共 ' + total + ' 字符 | 语法错误 ' + bad);

// 顺带扫 HTML 里是否有写坏的 rgba(...) 缺右括号
const broken = s.match(/rgba\([^)]*'/g) || [];
console.log('残缺 rgba 字符串: ' + (broken.length ? broken.join(' | ') : '无'));
