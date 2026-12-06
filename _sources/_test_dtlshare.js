/* 详情「打印」专项验证：离线 DOM 桩下确认按钮唤起 window.print、
   body.printing 用完即清、且打印样式里只留当前 sheet。
   复用 _run.js 的桩，body 补上 classList（真实浏览器必有）。 */
const fs = require('fs'), vm = require('vm');
const html = fs.readFileSync('index.html', 'utf8');
const js = html.match(/<script>\r?\n([\s\S]*?)<\/script>/)[1];

function mkCtx(){
  return { fillStyle:'', strokeStyle:'', lineWidth:1, font:'', textAlign:'',
    fillRect(){}, strokeRect(){}, save(){}, restore(){}, beginPath(){}, closePath(){},
    moveTo(){}, lineTo(){}, stroke(){}, fill(){}, arc(){}, translate(){}, scale(){},
    measureText(s){
      const m = /(\d+(?:\.\d+)?)px/.exec(this.font || '16px');
      const sz = m ? parseFloat(m[1]) : 16;
      let w = 0;
      for(const ch of String(s)){
        const c = ch.codePointAt(0);
        if(c === 32) w += 0.26 * sz;
        else if(c < 128) w += (/[A-Z]/.test(ch) ? 0.62 : /[a-z]/.test(ch) ? 0.48 : /[0-9]/.test(ch) ? 0.5 : 0.3) * sz;
        else w += sz;
      }
      return { width: w };
    },
    fillText(){}, toDataURL(){ return 'data:image/png;base64,STUB'; } };
}
function mkClassList(){
  return { _s:new Set(),
    add(c){this._s.add(c)}, remove(c){this._s.delete(c)},
    toggle(c,f){ f===undefined ? (this._s.has(c)?this._s.delete(c):this._s.add(c)) : (f?this._s.add(c):this._s.delete(c)) },
    contains(c){ return this._s.has(c) } };
}
function mk(id){
  return { id, innerHTML:'', textContent:'', className:'', disabled:false, scrollTop:0,
    style:{}, dataset:{}, children:[], _l:{}, classList: mkClassList(),
    addEventListener(t,f){ (this._l[t]=this._l[t]||[]).push(f) },
    appendChild(c){ this.children.push(c) }, focus(){}, scrollIntoView(){},
    setAttribute(k,v){ this[k]=v }, removeAttribute(k){ delete this[k] },
    getContext(){ return this._ctx || (this._ctx = mkCtx()); },
    toDataURL(){ return 'data:image/png;base64,STUB'; },
    querySelector(){ return null }, querySelectorAll(){ return [] } };
}
const store = {};
const body = { style:{}, classList: mkClassList() };
const document = { getElementById(id){ return store[id] || (store[id] = mk(id)) },
  querySelector(){ return null }, querySelectorAll(){ return [] },
  createElement(){ return mk('el') }, addEventListener(){}, body };

let printed = 0, printingDuringCall = null;
const ctx = { document, Math, Date, JSON, console, Array, Object, String, Number, Boolean,
  parseInt, parseFloat, isNaN, RegExp, setTimeout:(f)=>{ try{f()}catch(e){} },
  requestAnimationFrame:(f)=>{ try{f()}catch(e){} }, clearTimeout(){}, addEventListener(){},
  innerWidth:1280, innerHeight:900, location:{hash:''},
  print(){ printed++; printingDuringCall = body.classList.contains('printing'); } };
ctx.window = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
for(const f of ['data.js','data-yijing.js','data-oracle.js','notes.js']){
  try{ vm.runInContext(fs.readFileSync(f,'utf8'), ctx, {filename:f}); }
  catch(e){ console.log('数据文件异常', f, e.message); }
}
try{ vm.runInContext(js, ctx, {filename:'inline.js'}); console.log('初始化：无异常'); }
catch(e){ console.log('初始化异常：', e.message); process.exit(1); }

function fire(node, ev, obj){ (node._l[ev] || []).forEach(f => { try{ f(obj); }catch(e){ console.log('!! 处理异常:', e.message); } }); }
const clickTarget = dataset => ({ target:{ closest: () => ({ dataset }) } });
const show = id => store[id] && store[id].classList.contains('show');

/* 未开弹窗时点打印：应直接返回，不唤起打印 */
fire(store['dtlPrint'], 'click', {});
console.log('\n① 未开弹窗 → print 调用次数', printed, '（期望 0）');

/* 打开一张牌再打印 */
fire(store['olist-pair'], 'click', clickTarget({kind:'tarot', name:'愚人'}));
const bodyLen = (store['sheetBody'].innerHTML || '').length;
fire(store['dtlPrint'], 'click', {});
console.log('② 牌详情 → mask', show('mask'), '| body 长度', bodyLen,
            '| print 次数', printed, '| 调用中 printing', printingDuringCall);
console.log('   调用后 printing 已清：', !body.classList.contains('printing'));

/* 打开一卦再打印 */
fire(store['mask'] && store['close'], 'click', {});
fire(store['olist-pair'], 'click', clickTarget({kind:'hex', hex:'未济卦'}));
fire(store['dtlPrint'], 'click', {});
console.log('③ 卦详情 → body 长度', (store['sheetBody'].innerHTML || '').length,
            '| print 次数', printed, '| 调用中 printing', printingDuringCall);

/* 打印样式检查：关键规则是否都在 */
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
const printBlock = css.slice(css.indexOf('@media print{'));
const need = [
  ['body.printing 隐藏 .wrap', /body\.printing \.wrap/],
  ['隐藏 .toast', /body\.printing \.toast/],
  ['隐藏其余 .mask', /body\.printing \.mask\{display:none/],
  ['#mask 转静态', /body\.printing #mask\{display:block/],
  ['#sheet 放开高度', /max-height:none/],
  ['#sheet 放开溢出', /overflow:visible/],
  ['隐藏关闭钮/翻页/按钮', /#close,body\.printing \.nav/],
  ['强制打印背景色', /print-color-adjust:exact/],
  ['爻不被分页劈开', /\.yaoitem,body\.printing \.pos/],
  ['@page 无边距', /@page\{size:A4;margin:0\}/],
  /* 回归：曾把 img 缩到 110px 而容器仍 176px，边框里多出一条黑边 */
  ['牌图不单独缩（容器跟缩）', /body\.printing \.s-card\{box-shadow:none/],
  ['未再出现限宽 img', /s-card img\{max-width/]
];
console.log('\n【打印样式】');
need.forEach(([name, re]) => {
  const hit = re.test(printBlock);
  const want = name === '未再出现限宽 img' ? !hit : hit;
  console.log(' ', want ? '✓' : '✗', name);
});
