// 直接从 index.html 抽出起卦逻辑做验证，不复制代码
global.window = {};
require("../data-yijing.js");
const YIJING = window.YIJING;
const TRI = {乾:'111',兑:'110',离:'101',震:'100',巽:'011',坎:'010',艮:'001',坤:'000'};
const POS_RULE = ["初","二","三","四","五","上"];
function yaoName(hex, i){
  const b = (TRI[hex.lower] + TRI[hex.upper])[i];
  const y = b === '1' ? '九' : '六';
  const pos = ['初','二','三','四','五','上'][i];
  return (i === 0 || i === 5) ? pos + y : y + pos;
}
const src = require("fs").readFileSync(__dirname + "/_inline.js", "utf8");
const a = src.indexOf("const TRI_REV");
const b = src.indexOf("function drawTarot");
if(a < 0 || b < 0) throw new Error("截取失败");
const code = src.slice(a, b);
const fn = new Function("TRI","YIJING","POS_RULE","yaoName", code + "\nreturn {castYao,castHex,flipBits,drawYijing,HEX_MAP};");
const M = fn(TRI, YIJING, POS_RULE, yaoName);

// 1. 映射完整性
console.log("HEX_MAP 卦数:", Object.keys(M.HEX_MAP).length, "(应为 64)");

// 2. 爻值分布
const N = 400000;
const cnt = {6:0,7:0,8:0,9:0};
for(let i=0;i<N;i++) cnt[M.castYao()]++;
console.log("\n爻值分布（目标 6:1/16  7:5/16  8:7/16  9:3/16）");
Object.keys(cnt).forEach(k=>console.log(`  ${k}: ${(cnt[k]/N*16).toFixed(3)}/16`));

// 3. 变爻个数分布 应近 Binomial(6, 1/4)
const bc = [0,0,0,0,0,0,0];
let hexCount = {}, viaFail = 0, headSample = [];
for(let i=0;i<200000;i++){
  const c = M.castHex();
  if(!c.hex){ viaFail++; continue; }
  bc[c.moving.length]++;
  hexCount[c.hex.n] = (hexCount[c.hex.n]||0)+1;
  if(i < 3){ const r = M.drawYijing(); headSample.push(r.head + "\n    " + r.html.replace(/<[^>]+>/g," / ")); }
}
const M2 = 200000;
const binom = [1,6,15,20,15,6,1].map(x=>x/64);
console.log("\n变爻个数分布（目标 = C(6,k)/64 × (1/4)^k (3/4)^(6-k) 归一）");
const norm = binom.map(x=>x*Math.pow(0.25,0));
// 直接算精确值
const exact = [0,1,2,3,4,5,6].map(k=>{
  let c=1; for(let i=1;i<=k;i++) c = c*(7-i)/i;
  return c*Math.pow(0.25,k)*Math.pow(0.75,6-k);
});
exact.forEach((p,k)=>console.log(`  ${k} 变: 实测 ${(bc[k]/M2*100).toFixed(2)}%  理论 ${(p*100).toFixed(2)}%`));

console.log("\n本卦分布: 出现卦数", Object.keys(hexCount).length, "最大/最小", Math.max(...Object.values(hexCount)), Math.min(...Object.values(hexCount)), "(均值应约", Math.round(M2/64), ")");
console.log("映射失败:", viaFail);
console.log("\n抽样:"); headSample.forEach(s=>console.log("  " + s));
