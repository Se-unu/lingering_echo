/* 全站内容核查：结构 + 交叉一致 + 可疑项 */
const fs = require('fs');
const rd = (f, k) => { const w = {}; new Function('window', fs.readFileSync(f, 'utf8'))(w); return w[k]; };
const TAROT = rd('data.js', 'TAROT');
const YJ = rd('data-yijing.js', 'YIJING');
const OR = rd('data-oracle.js', 'ORACLE');
const html = fs.readFileSync('index.html', 'utf8');
const out = []; const say = (...a) => out.push(a.join(' '));

/* ---------- 1. 塔罗 ---------- */
say('== 塔罗 ==');
const MAJOR = ['愚人','魔术师','女祭司','皇后','皇帝','教皇','恋人','战车','力量','隐士','命运之轮','正义','倒吊人','死神','节制','恶魔','高塔','星星','月亮','太阳','审判','世界'];
const majors = TAROT.filter(c => c.suit === 'major');
const minors = TAROT.filter(c => c.suit !== 'major');
say('总数', TAROT.length, '| 大阿卡纳', majors.length, '| 小阿卡纳', minors.length);
const mBad = majors.filter((c, k) => c.id !== 'major-' + k || MAJOR[k] !== c.name);
say('大阿卡纳 22 张名与序', mBad.length ? '不符：' + mBad.map(c => c.id + ':' + c.name).join(',') : '正确');
const SUITS = [['wands', '权杖'], ['cups', '圣杯'], ['swords', '宝剑'], ['pentacles', '星币']];
const RANK = ['一','二','三','四','五','六','七','八','九','十','侍从','骑士','王后','国王'];
const mnBad = [];
SUITS.forEach(([suit, cn]) => RANK.forEach(r => {
  const c = minors.filter(x => x.suit === suit && x.num === r);
  if (c.length !== 1) mnBad.push(cn + r + '×' + c.length);
  else if (c[0].name !== cn + r) mnBad.push(cn + r + '→' + c[0].name);
}));
say('小阿卡纳 4×14', mnBad.length ? '不符：' + mnBad.join(' ; ') : '正确（名＝花色＋点数）');
const emp = TAROT.filter(c => !c.up || !c.rev || !c.key.length || !c.keyEn.length || !c.sym.length);
say('缺字段/空段', emp.length ? emp.map(c => c.name).join(',') : '无');
const seen = new Map(), dup = [];
TAROT.forEach(c => [c.up, c.rev].forEach(t => { if (!t) return; if (seen.has(t)) dup.push(seen.get(t) + '／' + c.name); else seen.set(t, c.name); }));
say('牌义句重复', dup.length ? dup.join(' ; ') : '无');
say('牌义含第二人称', TAROT.filter(c => /[你您]/.test(c.up + c.rev)).map(c => c.name).join(',') || '无');
say('图注中英条数不等', TAROT.filter(c => c.sym.length !== c.symEn.length).map(c => c.name).join(',') || '无');

/* ---------- 2. 易经 ---------- */
say('', '== 易经 ==');
const HX = ['乾','坤','屯','蒙','需','讼','师','比','小畜','履','泰','否','同人','大有','谦','豫','随','蛊','临','观','噬嗑','贲','剥','复','无妄','大畜','颐','大过','坎','离','咸','恒','遁','大壮','晋','明夷','家人','睽','蹇','解','损','益','夬','姤','萃','升','困','井','革','鼎','震','艮','渐','归妹','丰','旅','巽','兑','涣','节','中孚','小过','既济','未济'];
say('卦数', YJ.length, '| 卦序与卦名', YJ.every((h, i) => h.n === i + 1 && h.name === HX[i]) ? '正确（通行本序）' : YJ.filter((h, i) => h.n !== i + 1 || h.name !== HX[i]).map(h => h.n + ':' + h.name).join(','));
const TRI = { 乾: '111', 兑: '110', 离: '101', 震: '100', 巽: '011', 坎: '010', 艮: '001', 坤: '000' };
const XIANG = { 乾: '天', 兑: '泽', 离: '火', 震: '雷', 巽: '风', 坎: '水', 艮: '山', 坤: '地' };
const fb = [];
YJ.forEach(h => {
  if (!(h.lower in TRI) || !(h.upper in TRI)) { fb.push(h.name + ' 卦符非法'); return; }
  const exp = h.lower === h.upper ? h.lower + '为' + XIANG[h.lower] : XIANG[h.upper] + XIANG[h.lower] + h.name;
  if (h.full !== exp) fb.push(h.name + ' full=' + h.full + '，应为 ' + exp);
});
say('卦名与上下卦相符', fb.length ? '不符：' + fb.join(' ; ') : '正确');
const yb = [];
YJ.forEach(h => {
  if (h.yao.length !== 6) yb.push(h.name + ' 爻辞 ' + h.yao.length + ' 条');
  if (h.yaoRead.length !== h.yao.length) yb.push(h.name + ' 今译 ' + h.yaoRead.length + ' 条');
  if (h.yaoEn.length !== h.yao.length) yb.push(h.name + ' 英译 ' + h.yaoEn.length + ' 条');
  if (!h.text || !h.textRead) yb.push(h.name + ' 缺卦辞或今译');
  if (!/[。？！]$/.test(h.text || '')) yb.push(h.name + ' 卦辞未以句号收');
});
say('爻辞/今译/英译条数、卦辞齐备', yb.length ? '异常：' + yb.join(' ; ') : '正确');
const ym = new Map(), yd = [];
YJ.forEach(h => h.yao.forEach((t, i) => { if (ym.has(t)) yd.push(h.name + (i + 1) + '爻＝' + ym.get(t)); else ym.set(t, h.name + (i + 1) + '爻'); }));
say('爻辞跨卦重复', yd.length ? yd.join(' ; ') : '无');
const cn = YJ.filter(h => /^(初|上)?[九六][二三四五]?[，。]/.test(h.yao[0] || ''));
say('爻辞混入爻名', cn.length ? cn.map(h => h.name).join(',') : '无');
say('乾用九／坤用六', (/USE_YAO/.test(html) && /见群龙无首/.test(html) && /利永贞/.test(html)) ? '在代码常量 USE_YAO 中，六爻皆变时取用' : '缺');

/* ---------- 3. 答案句 ---------- */
say('', '== 塔罗答案句 ==');
say('条数', OR.length);
say('缺字段', OR.filter(v => !v.up || !v.rev || !v.upEn || !v.revEn).map(v => v.id).join(',') || '无');
say('含第二人称', OR.filter(v => /[你您]/.test(v.up + v.rev)).map(v => v.id).join(',') || '无');
const od = new Map(), oD = [];
OR.forEach(v => [v.up, v.rev].forEach(t => { if (od.has(t)) oD.push(od.get(t) + '／' + v.id); else od.set(t, v.id); }));
say('重复句', oD.join(' ; ') || '无');
say('未以句号收', OR.filter(v => !/[。]$/.test(v.up) || !/[。]$/.test(v.rev)).map(v => v.id).join(',') || '无');
const cnt = OR.filter(v => (v.up.match(/。/g) || []).length !== 2 || (v.rev.match(/。/g) || []).length !== 2);
say('非「两句」结构', cnt.length ? cnt.map(v => v.id + '(' + (v.up.match(/。/g) || []).length + '/' + (v.rev.match(/。/g) || []).length + ')').join(',') : '无');
say('答案句与牌义句重合', OR.filter(v => TAROT.find(c => c.id === v.id && (c.up === v.up || c.rev === v.rev))).map(v => v.id).join(',') || '无（两层分工正常）');

/* ---------- 4. 合参交叉 ---------- */
say('', '== 合参交叉 ==');
const i = html.indexOf('const PAIRS = ['); let d = 0, j = i + 14;
for (; j < html.length; j++) { const c = html[j]; if (c === '[') d++; else if (c === ']') { d--; if (d === 0) break; } }
const PAIRS = new Function('return ' + html.slice(i + 14, j + 1))();
const yaoName = (h, k) => { const b = (TRI[h.lower] + TRI[h.upper])[k]; const y = b === '1' ? '九' : '六'; const p = ['初', '二', '三', '四', '五', '上'][k]; return (k === 0 || k === 5) ? p + y : y + p; };
const pb = [];
PAIRS.forEach(p => {
  const tm = /^(.+?)(正|逆)「(.+)」$/.exec(p[3]), hm = /^(.+?)卦(初九|九二|九三|九四|九五|上九|初六|六二|六三|六四|六五|上六)?「(.+)」$/.exec(p[4]);
  if (!tm) pb.push(p[2] + ' 塔罗格式'); else {
    const card = TAROT.find(c => c.name === tm[1]);
    const o = card && OR.find(v => v.id === card.id);
    if (!card) pb.push(p[2] + ' 牌名不存在：' + tm[1]);
    else if (!o) pb.push(p[2] + ' 无答案句');
    else if ((tm[2] === '正' ? o.up : o.rev) !== tm[3]) pb.push(p[2] + ' 塔罗句与答案句库不符');
  }
  if (!hm) pb.push(p[2] + ' 易经格式'); else {
    const hex = YJ.find(x => x.name === hm[1]);
    if (!hex) pb.push(p[2] + ' 卦名不存在：' + hm[1]);
    else if (!hm[2]) { if (hex.text !== hm[3]) pb.push(p[2] + ' 卦辞不符'); }
    else {
      const k = hex.yao.findIndex((x, n) => yaoName(hex, n) === hm[2]);
      if (k < 0) pb.push(p[2] + ' 爻名不存在：' + hm[2]);
      else if (hex.yao[k] !== hm[3]) pb.push(p[2] + ' 爻辞不符：' + hex.name + hm[2]);
    }
  }
});
say('39 组塔罗句/易经句', pb.length ? '不符：' + pb.join(' ; ') : '全部与数据逐字一致');
const ci = html.indexOf('const CUT = {'); let d2 = 0, cj = ci + 12;
for (; cj < html.length; cj++) { const c = html[cj]; if (c === '{') d2++; else if (c === '}') { d2--; if (d2 === 0) break; } }
const CUT = new Function('return (' + html.slice(ci + 12, cj + 1) + ')'.replace(/^\(/, '('))();
const cutK = Object.keys(CUT);
say('断 ' + cutK.length + ' 条', cutK.filter(k => !CUT[k][0] || !CUT[k][1] || /[你您宜]/.test(CUT[k][0])).join(',') || '齐备，无第二人称与「宜」');
say('缺断', PAIRS.filter(p => !CUT[p[2]]).map(p => p[2]).join(',') || '无');

fs.writeFileSync('_audit.txt', out.join('\n'));
console.log(out.join('\n'));
