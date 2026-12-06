const fs=require('fs'), vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const js=html.match(/<script>\r?\n([\s\S]*?)<\/script>/)[1];
const DRAWN=[]; const DRAWY=[]; const CV={w:0,h:0};
function mkCtx(){
  return { fillStyle:'', strokeStyle:'', lineWidth:1, font:'', textAlign:'',
    fillRect(a,b,w,h){ if(a===0&&b===0){ CV.w=w; CV.h=h; } }, strokeRect(){}, save(){}, restore(){}, beginPath(){}, closePath(){},
    moveTo(){}, lineTo(){}, stroke(){}, fill(){}, arc(){}, translate(){}, scale(){},
    /* 字宽按当前 font 的字号近似：中文 1em，大写 .62，小写 .48，数字 .50，空格 .26。
       原来一律按 18px 算，英文一律算得过宽，换行数偏多，方图核不准。 */
    measureText(s){
      const m = /(\d+(?:\.\d+)?)px/.exec(this.font || '16px');
      const sz = m ? parseFloat(m[1]) : 16;
      let w = 0;
      for(const ch of String(s)){
        const c = ch.codePointAt(0);
        if(c === 32) w += 0.26 * sz;
        else if(c < 128) w += (/[A-Z]/.test(ch) ? 0.62 : /[a-z]/.test(ch) ? 0.48 : /[0-9]/.test(ch) ? 0.50 : 0.30) * sz;
        else w += sz;
      }
      return { width: w };
    },
    fillText(t,px,py){ DRAWN.push(String(t)); DRAWY.push([Math.round(px),Math.round(py)]); },
    toDataURL(){ return 'data:image/png;base64,STUB'; } };
}
function mk(id){
  const o={ id, innerHTML:'', textContent:'', className:'', disabled:false, scrollTop:0,
    style:{}, dataset:{}, children:[], _l:{},
    classList:{ _s:new Set(),
      add(c){this._s.add(c)}, remove(c){this._s.delete(c)},
      toggle(c,f){ if(f===undefined){this._s.has(c)?this._s.delete(c):this._s.add(c)} else {f?this._s.add(c):this._s.delete(c)} },
      contains(c){return this._s.has(c)} },
    addEventListener(t,f){ (this._l[t]=this._l[t]||[]).push(f) },
    appendChild(c){ this.children.push(c) }, focus(){}, scrollIntoView(){},
    setAttribute(k,v){ this[k]=v }, removeAttribute(k){ delete this[k] },
    getContext(){ return this._ctx || (this._ctx = mkCtx()); },
    toDataURL(){ return 'data:image/png;base64,STUB'; },
    querySelector(){ return null }, querySelectorAll(){ return [] } };
  return o;
}
const store={};
const document={ getElementById(id){ return store[id]||(store[id]=mk(id)) },
  querySelector(){return null}, querySelectorAll(){return []},
  createElement(){return mk('el')}, addEventListener(){}, body:{style:{}} };
const ctx={ document, Math, Date, JSON, console, Array, Object, String, Number, Boolean,
  parseInt, parseFloat, isNaN, RegExp, setTimeout:(f)=>{ try{f()}catch(e){} },
  requestAnimationFrame:(f)=>{ try{f()}catch(e){} }, clearTimeout(){}, addEventListener(){},
  innerWidth:1280, innerHeight:900, location:{hash:''} };
ctx.window=ctx; ctx.globalThis=ctx;
vm.createContext(ctx);
for(const f of ['data.js','data-yijing.js','data-oracle.js','notes.js']){
  try{ vm.runInContext(fs.readFileSync(f,'utf8'), ctx, {filename:f}); }catch(e){ console.log('数据文件异常',f,e.message); }
}
try{
  vm.runInContext(js, ctx, {filename:'inline.js'});
  console.log('初始化：无异常');
}catch(e){ console.log('初始化异常：', e.message, '\n', (e.stack||'').split('\n')[1]||''); }
const pair=store['olist-pair']?store['olist-pair'].innerHTML:'';
console.log('合参卡片',(pair.match(/class="pcard"/g)||[]).length,
 '| pc-open',(pair.match(/class="pc-open"/g)||[]).length,
 '| 双向数据属性',(pair.match(/data-kind="hex"/g)||[]).length,
 '| undefined',(pair.match(/undefined/g)||[]).length);
console.log('塔罗答案列表长度',(store['olist-tarot']?store['olist-tarot'].innerHTML.length:0));
console.log('卦列表长度',(store['olist-yijing']?store['olist-yijing'].innerHTML.length:0));
console.log('弹层 id：intro',!!store['introMask'],'share',!!store['shareMask'],'ansLinks',!!store['ansLinks']);

/* ===== 交互链路 ===== */
function fire(el, ev, obj){ (el._l[ev]||[]).forEach(f=>{ try{ f(obj); }catch(e){ console.log('!! 处理异常:', e.message); } }); }
function clickTarget(dataset){ return { target:{ closest:()=>({ dataset }) } }; }
function show(id){ return store[id] && store[id].classList.contains('show'); }
const toastMsg = () => (store['toast'] ? (store['toast'].innerHTML || store['toast'].textContent) : '(无 toast)');

// 1) 合参卡片 → 看这张牌
fire(store['olist-pair'],'click', clickTarget({kind:'tarot', name:'愚人'}));
console.log('① 卡片点牌 → mask', show('mask'), '| body 长度', (store['sheetBody'].innerHTML||'').length);
fire(store['close'],'click');
// 2) 合参卡片 → 看这一卦
fire(store['olist-pair'],'click', clickTarget({kind:'hex', hex:'巽卦', yao:'上九'}));
console.log('② 卡片点卦 → mask', show('mask'), '| body 长度', (store['sheetBody'].innerHTML||'').length);
fire(store['close'],'click');
// 3) 找不到的记录 → 应给提示而非静默
fire(store['olist-pair'],'click', clickTarget({kind:'tarot', name:'不存在的牌'}));
console.log('③ 坏数据 → toast:', toastMsg());
// 4) 抽签 → 去向按钮 → 存图
store['question'].textContent = '测试问题';
fire(store['drawBtn'],'click', {});
console.log('④ 抽签 → ansLinks 长度', (store['ansLinks'].innerHTML||'').length);
fire(store['ansLinks'],'click', clickTarget({kind:'share'}));
const src = store['shareImg'] ? (store['shareImg'].src || '') : '';
console.log('⑤ 存图 → shareMask', show('shareMask'), '| src', src.slice(0,22) + '…', '| 下载名', store['shareDl'] ? store['shareDl'].download : '(无)');
console.log('   canvas 实画文字：', DRAWN.length ? JSON.stringify(DRAWN) : '(空 —— 载荷没传进去)');
console.log('   toast:', toastMsg());

/* ===== 三本书存图逐一验证（只跑最后注册的一套处理器） ===== */
const aChips = ['tarot','yijing','pair'].map(a => { const o = mk('chip'); o.dataset.a = a; return o; });
document.querySelectorAll = sel => (sel === '.chip[data-a]' ? aChips : []);
const fireLast = (node, ev, obj) => { const l = (node._l[ev] || []).slice(-1); l.forEach(f => { try { f(obj); } catch(e){ console.log('!!', e.message); } }); };
vm.runInContext(js, ctx, {filename:'inline2.js'});
['tarot','yijing','pair'].forEach(mode => {
  fireLast(aChips.find(c => c.dataset.a === mode), 'click', {});
  store['question'].textContent = '测试';
  fireLast(store['drawBtn'], 'click', {});
  DRAWN.length = 0;
  fireLast(store['ansLinks'], 'click', clickTarget({kind:'share'}));
  console.log(mode.padEnd(6), '| 画字', String(DRAWN.length).padStart(2), '|', DRAWN.slice(1,3).join(' / '));
});

/* ===== 修复核验：合参「看这一卦」 ===== */
console.log('\n【丰卦 · 上六】');
fire(store['olist-pair'],'click', clickTarget({kind:'hex', hex:'丰卦', yao:'上六'}));
console.log('  mask', show('mask'), '| body 长度', (store['sheetBody'].innerHTML||'').length, '| toast', toastMsg());

/* ===== 分享图排版 ===== */
console.log('\n【分享图】');
['tarot','yijing','pair'].forEach(mode => {
  fireLast(aChips.find(c => c.dataset.a === mode), 'click', {});
  store['question'].textContent = '测试';
  fireLast(store['drawBtn'], 'click', {});
  DRAWN.length = 0; DRAWY.length = 0;
  fireLast(store['ansLinks'], 'click', clickTarget({kind:'share'}));
  const byY = {};
  DRAWN.forEach((t,i) => { const y = DRAWY[i][1]; (byY[y] = byY[y] || []).push([DRAWY[i][0], t]); });
  console.log(' ' + mode + '  画布 ' + CV.w + '×' + CV.h + '  行数 ' + Object.keys(byY).length);
  Object.keys(byY).map(Number).sort((a,b)=>a-b).forEach(y => {
    console.log('   y=' + String(y).padStart(4) + '  ' + byY[y].sort((a,b)=>a[0]-b[0]).map(v=>v[1]).join(''));
  });
});

/* ===== 合参 54 组：易经链接逐一验签 ===== */
fireLast(aChips.find(c => c.dataset.a === 'pair'), 'click', {});
let bad = 0, tried = 0;
for(let i = 0; i < 80; i++){
  fireLast(store['drawBtn'], 'click', {});
  const html = store['ansLinks'].innerHTML || '';
  const mh = html.match(/data-hex="([^"]*)"\s*data-yao="([^"]*)"/);
  if(!mh) continue;
  tried++;
  fireLast(store['close'], 'click', {});
  const before = (store['sheetBody'].innerHTML || '').length;
  fireLast(store['ansLinks'], 'click', clickTarget({kind:'hex', hex:mh[1], yao:mh[2]}));
  const after = (store['sheetBody'].innerHTML || '').length;
  if(after === 0 || after === before && !show('mask')){ bad++; console.log('  未命中：', mh[1], mh[2]); }
}
console.log('合参抽 80 次，验卦链接 ' + tried + ' 条，未命中 ' + bad + ' 条');

/* ===== 合参卡片 108 个标签：全部点一遍 ===== */
const cardHtml = store['olist-pair'].innerHTML || '';
const tagsH = [...cardHtml.matchAll(/data-kind="hex" data-hex="([^"]*)" data-yao="([^"]*)"/g)];
const tagsT = [...cardHtml.matchAll(/data-kind="tarot" data-name="([^"]*)"/g)];
let bh = 0, bt = 0;
tagsH.forEach(m => {
  fireLast(store['close'], 'click', {});
  fireLast(store['olist-pair'], 'click', clickTarget({kind:'hex', hex:m[1], yao:m[2]}));
  if(!show('mask')) { bh++; console.log('  卦未开：', m[1]); }
});
tagsT.forEach(m => {
  fireLast(store['close'], 'click', {});
  fireLast(store['olist-pair'], 'click', clickTarget({kind:'tarot', name:m[1]}));
  if(!show('mask')) { bt++; console.log('  牌未开：', m[1]); }
});
console.log('卡片标签：卦 ' + tagsH.length + ' 个（未开 ' + bh + '）· 牌 ' + tagsT.length + ' 个（未开 ' + bt + '）');

/* ===== 54 组逐组扫一遍：卡片有「断」、答句有「断」、方图都是 1080×1080 ===== */
const realMath = ctx.Math;
const NPAIR = (store['olist-pair'].innerHTML.match(/class="pcard"/g) || []).length;
let noCut = 0, noCutShare = 0, tall = [], cutDup = 0;
for(let i = 0; i < NPAIR; i++){
  ctx.Math = Object.create(realMath);           /* 只改 random，其余照旧 */
  ctx.Math.random = () => (i + 0.5) / NPAIR;    /* 逼它抽到第 i 组 */
  fireLast(aChips.find(c => c.dataset.a === 'pair'), 'click', {});
  fireLast(store['drawBtn'], 'click', {});
  const t = store['ansTxt'].innerHTML || '';
  if(!/class="a-verdict"/.test(t)) noCut++;
  if(!/class="pc-cut"/.test(store['olist-pair'].innerHTML || '')) cutDup++;  /* 卡片是合参页的静态渲染，不随抽签变 */
  DRAWN.length = 0;
  fireLast(store['ansLinks'], 'click', clickTarget({kind:'share'}));
  if(!DRAWN.includes('断')) noCutShare++;
  if(CV.w !== 1080 || CV.h !== 1440) tall.push(i + ':' + CV.w + '×' + CV.h);
}
ctx.Math = realMath;
console.log('逐组扫：' + NPAIR + ' 组 | 答句缺断 ' + noCut + ' | 存图缺断 ' + noCutShare
  + ' | 竖图非 3:4 ' + (tall.length ? tall.join(' ') : '无'));
console.log('卡片断块 ' + (store['olist-pair'].innerHTML.match(/class="pc-cut"/g) || []).length + ' 处');
