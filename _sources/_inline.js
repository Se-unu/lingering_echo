
(function(){
  const el = id => document.getElementById(id);

  /* ============ 通用弹层 ============ */
  let curList = [], curIdx = -1, paintFn = null;
  function openModal(list, idx, painter){
    curList = list; curIdx = idx; paintFn = painter;
    painter(list[idx]);
    el('mask').classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function repaint(){
    if(!paintFn || curIdx < 0) return;
    paintFn(curList[curIdx]);
    el('sheet').scrollTop = 0;
    el('prev').disabled = curIdx <= 0;
    el('next').disabled = curIdx >= curList.length - 1;
  }
  function close(){ el('mask').classList.remove('show'); document.body.style.overflow=''; }
  el('close').addEventListener('click', close);
  el('mask').addEventListener('click', e => { if(e.target === el('mask')) close(); });
  el('prev').addEventListener('click', () => { if(curIdx > 0){ curIdx--; repaint(); } });
  el('next').addEventListener('click', () => { if(curIdx < curList.length-1){ curIdx++; repaint(); } });
  document.addEventListener('keydown', e => {
    if(!el('mask').classList.contains('show')) return;
    if(e.key === 'Escape') close();
    if(e.key === 'ArrowLeft' && curIdx > 0){ curIdx--; repaint(); }
    if(e.key === 'ArrowRight' && curIdx < curList.length-1){ curIdx++; repaint(); }
  });

  /* ============ 读法弹层 ============ */
  const GUIDE = {
    numbers: [
      ["一","开端","种子刚埋下。只有潜能，还没有形状，别急着要结果。"],
      ["二","选择","两条路摆在面前。对立是假的，真正的题是：你选哪一边。"],
      ["三","成长","有了第三者，事物才成形。结合带来初步的成果。"],
      ["四","稳固","停一停，扎住根。四方都稳了，才有底气继续走。"],
      ["五","冲突","稳定的东西裂开了。动荡、失落，都是成长的代价。"],
      ["六","和谐","冲突之后重新平衡。疗愈发生，关系回到对等。"],
      ["七","考验","站到高处回头看。已有一些成果，但要评估值不值得继续。"],
      ["八","精进","动起来了。事情加速，也有了方向，别停。"],
      ["九","接近","快到顶了。已经攒下很多，只差最后一步的坚持。"],
      ["十","完成","满载而归，也可能过载。一个循环走完，该收手或重启。"]
    ],
    ranks: [
      ["侍从","刚入门的人。好奇、天真、带着讯息。他还没学会，但眼里有光。"],
      ["骑士","上路的人。把特质推向极端，冲劲十足，却常欠分寸。"],
      ["王后","内化的人。把力量收进来，变成照看与滋养，向内而深。"],
      ["国王","成熟的人。把力量用出去，变成判断与掌控，向外而稳。"]
    ]
  };
  function openGuide(which){
    const isNum = which === 'num';
    el('guideBody').innerHTML = `
      <h2>读 法</h2>
      <p class="g-sub">${isNum ? '数字看进程' : '宫廷看成熟度'}</p>
      <div class="g-sec">
        <h3>${isNum ? '数字 · 一到十' : '宫廷 · 四阶'}</h3>
        ${isNum ? `<ul class="g-num">
          ${GUIDE.numbers.map(n=>`<li><span class="gn">${n[0]}</span><span class="gt">${n[1]}</span><span class="gd">${n[2]}</span></li>`).join('')}
        </ul>
        <p style="font-size:11.5px;line-height:2;color:var(--text-3);margin:14px 0 0;letter-spacing:.04em">
          同一个数字，四个花色通用。花色只决定它发生在哪个领域：权杖是行动，圣杯是情感，宝剑是思维，星币是物质。
        </p>` : `<ul class="g-rank">
          ${GUIDE.ranks.map(r=>`<li><b>${r[0]}</b>　${r[1]}</li>`).join('')}
        </ul>
        <p style="font-size:11.5px;line-height:2;color:var(--text-3);margin:14px 0 0;letter-spacing:.04em">
          十六张宫廷牌，是同一个「从学到成」的四个阶段，套在四个花色上。看牌先看它在哪一阶，再看是哪个花色。
        </p>`}
      </div>`;
    el('guideMask').classList.add('show');
    el('guideSheet').scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }
  function closeGuide(){ el('guideMask').classList.remove('show'); document.body.style.overflow=''; }
  el('openNum').addEventListener('click', () => openGuide('num'));
  el('openRank').addEventListener('click', () => openGuide('rank'));
  el('guideClose').addEventListener('click', closeGuide);
  el('guideMask').addEventListener('click', e => { if(e.target === el('guideMask')) closeGuide(); });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && el('guideMask').classList.contains('show')) closeGuide();
  });

  /* ============ 主视图切换 ============ */
  document.querySelectorAll('.tab').forEach(t => {
    t.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(x => x.classList.remove('on'));
      t.classList.add('on');
      ['tarot','yijing','answers'].forEach(v => {
        el('view-' + v).classList.toggle('hidden', v !== t.dataset.view);
      });
      window.scrollTo({top: 0, behavior: 'smooth'});
    });
  });

  /* ============ 塔罗 ============ */
  const SUIT = {
    major:{label:'大阿卡纳',en:'MAJOR ARCANA',glyph:'✦'},
    wands:{label:'权杖 · 火',en:'WANDS',glyph:'❖'},
    cups:{label:'圣杯 · 水',en:'CUPS',glyph:'☾'},
    swords:{label:'宝剑 · 风',en:'SWORDS',glyph:'✧'},
    pentacles:{label:'星币 · 土',en:'PENTACLES',glyph:'◈'}
  };
  const ORDER = ['major','wands','cups','swords','pentacles'];
  let filter='all', q='', tarotList=[];

  function tMatch(c){
    if(filter !== 'all' && c.suit !== filter) return false;
    if(!q) return true;
    return (c.name + c.en + (c.key||[]).join('')).toLowerCase().includes(q.toLowerCase());
  }
  function renderTarot(){
    tarotList = TAROT.filter(tMatch);
    const main = el('main'); main.innerHTML = '';
    if(!tarotList.length){ main.innerHTML = '<p style="text-align:center;color:var(--text-3);margin:80px 0;letter-spacing:.2em">没有找到这张牌</p>'; return; }
    ORDER.filter(s => tarotList.some(c => c.suit === s)).forEach(s => {
      const items = tarotList.filter(c => c.suit === s);
      const info = SUIT[s];
      const sec = document.createElement('section');
      sec.innerHTML = `<div class="sec"><h2>${info.label}</h2><em>${info.en} · ${items.length}</em></div>`;
      const grid = document.createElement('div'); grid.className = 'grid';
      items.forEach(c => {
        const d = document.createElement('div'); d.className = 'card';
        d.innerHTML = `<div class="num">${c.num||''}</div>
          <div class="thumb"><img src="img/${c.id}.jpg" alt="${c.name}" loading="lazy"
            onerror="this.parentNode.classList.add('noimg')"><span class="glyph">${info.glyph}</span></div>
          <div class="cname">${c.name}</div><div class="ckey">${(c.key||[]).slice(0,3).join(' · ')}</div>`;
        d.addEventListener('click', () => {
          const idx = tarotList.indexOf(c);
          openModal(tarotList, idx, paintTarot);
          el('prev').disabled = idx <= 0;
          el('next').disabled = idx >= tarotList.length - 1;
        });
        grid.appendChild(d);
      });
      sec.appendChild(grid); main.appendChild(sec);
    });
  }
  /* 牌义：逐条拆分则渲染为条目，单段则保持原样 */
  function posHTML(txt){
    if(!txt) return '<p class="pos"></p>';
    if(txt.indexOf('\n') < 0) return `<p class="pos">${txt}</p>`;
    const lis = txt.split('\n').map(t => {
      const i = t.indexOf('：');
      return `<span class="li">${i > 0 ? `<span class="lb">${t.slice(0,i)}</span>${t.slice(i)}` : t}</span>`;
    }).join('');
    return `<p class="pos posl">${lis}</p>`;
  }
  function paintTarot(c){
    const info = SUIT[c.suit];
    const symHTML = (c.sym && c.sym.length)
      ? `<div class="sym-h">画 面</div><ul class="sym">${c.sym.map(s=>{
          const i = s.indexOf('｜');
          const t = i > 0 ? s.slice(0,i) : s;
          const v = i > 0 ? s.slice(i+1) : '';
          return `<li><span class="st">${t}</span><span class="sv">${v}</span></li>`;
        }).join('')}</ul>`
      : '';
    el('sheetBody').innerHTML = `
      <div class="s-head">
        <div class="s-card"><img src="img/${c.id}.jpg" alt="${c.name}" onerror="this.parentNode.style.display='none'"></div>
        <div class="s-meta">
          <div class="s-num">${info.label} · ${c.num||''}</div>
          <h2 class="s-name">${c.name}</h2>
          <div class="s-en">${c.en}</div>
          <div class="keys">${(c.key||[]).map(k=>`<span class="key">${k}</span>`).join('')}</div>
          ${symHTML}
        </div>
      </div>
      <div class="block-h">正 位</div>${posHTML(c.up)}
      <div class="block-h">逆 位</div>${posHTML(c.rev)}
      ${noteHTML(c.id)}`;
  }

  /* 意象只读 notes.js：有内容才出现，空着整块不渲染 */
  function noteHTML(id){
    const arr = ((window.NOTES || {})[id] || []).filter(s => s && s.trim());
    if(!arr.length) return '';
    return `<div class="block-h">意 象</div><p class="poem">${arr.join('\n')}</p>`;
  }

  /* ============ 六十四卦 ============ */
  const TRI = {乾:'111',兑:'110',离:'101',震:'100',巽:'011',坎:'010',艮:'001',坤:'000'};
  let gf='all', gq='', hexList=[];

  function bits(h){ return TRI[h.lower] + TRI[h.upper]; }   // 自下而上六爻
  function barsHTML(h, cls){
    const b = bits(h);
    let out = '';
    for(let i = 5; i >= 0; i--){                    // 自上而下渲染
      out += `<div class="bar ${b[i]==='0'?'yin':''}"></div>`;
    }
    return cls ? `<div class="${cls}">${out}</div>` : out;
  }
  function gMatch(h){
    if(gf !== 'all' && ('上' + h.upper) !== gf) return false;
    if(!gq) return true;
    return (h.name + h.full + (h.key||[]).join('')).includes(gq);
  }
  function renderYijing(){
    hexList = YIJING.filter(gMatch);
    const main = el('mainY'); main.innerHTML = '';
    if(!hexList.length){ main.innerHTML = '<p style="text-align:center;color:var(--text-3);margin:80px 0;letter-spacing:.2em">没有找到这个卦</p>'; return; }
    const grid = document.createElement('div'); grid.className = 'grid-hex';
    hexList.forEach(h => {
      const d = document.createElement('div'); d.className = 'hex';
      d.innerHTML = `<div class="hnum">第 ${h.n} 卦</div>
        <div class="bars">${barsHTML(h)}</div>
        <div class="hn">${h.name}</div>
        <div class="hs">${h.upper}上${h.lower}下</div>`;
      d.addEventListener('click', () => {
        const idx = hexList.indexOf(h);
        openModal(hexList, idx, paintHex);
        el('prev').disabled = idx <= 0;
        el('next').disabled = idx >= hexList.length - 1;
      });
      grid.appendChild(d);
    });
    const sec = document.createElement('section');
    sec.innerHTML = `<div class="sec"><h2>六十四卦</h2><em>I CHING · ${hexList.length}</em></div>`;
    sec.appendChild(grid); main.appendChild(sec);
  }
  function paintHex(h){
    const yr = h.yaoRead || [];
    const yaoBlock = (h.yao && h.yao.length === 6) ? `
      <div class="block-h">六 爻</div>
      <div class="yaolist">
        ${h.yao.map((t,i) => `<div class="yaoitem">
            <span class="yaoname">${yaoName(h,i)}</span>
            <div class="yaobody">
              <span class="yaotext">${t}</span>
              ${yr[i] ? `<span class="yaoread">${yr[i]}</span>` : ''}
            </div>
          </div>`).reverse().join('')}
      </div>` : '';
    el('sheetBody').innerHTML = `
      <div class="s-num">第 ${h.n} 卦 · ${h.upper}上${h.lower}下</div>
      <h2 class="s-name">${h.name}</h2>
      <div class="s-en">${h.full}</div>
      ${barsHTML(h,'bigbars')}
      <div class="keys">${(h.key||[]).map(k=>`<span class="key">${k}</span>`).join('')}</div>
      <div class="block-h">卦 辞</div>
      <p class="pos">${h.text}</p>
      ${h.textRead ? `<p class="gloss"><span class="gl-lb">今译</span>${h.textRead}</p>` : ''}
      ${yaoBlock}
      ${noteHTML('hex-' + String(h.n).padStart(2,'0'))}`;
  }

  /* ============ 答案之书 ============ */
  const ORACLE = window.ORACLE || [];
  const ORACLE_MAP = {}; ORACLE.forEach(o => ORACLE_MAP[o.id] = o);
  const POS_RULE = [
    "初爻：其初难知。事情刚起，还看不清，先别急着定性。",
    "二爻：二多誉。位置得中，容易被认可，也容易被期待。",
    "三爻：三多凶。过了中位，进退都难，最容易用力过猛。",
    "四爻：四多惧。贴近主位，离事最近，也最需要小心。",
    "五爻：五多功。居中得正，是能成事的位置。",
    "上爻：其上易知。到了尽头，反而看得最明白，也该收了。"
  ];
  function yaoName(hex, i){
    const b = bits(hex)[i];
    const y = b === '1' ? '九' : '六';
    const pos = ['初','二','三','四','五','上'][i];
    return (i === 0 || i === 5) ? pos + y : y + pos;
  }
  /* 大衍筮法：三变成爻，十八变而成卦
     老阳 9 三/十六 · 少阳 7 五/十六 · 少阴 8 七/十六 · 老阴 6 一/十六
     六与九为变爻，其爻性反转而得之卦 */
  const TRI_REV = {}; Object.keys(TRI).forEach(k => TRI_REV[TRI[k]] = k);
  const HEX_MAP = {}; YIJING.forEach(h => HEX_MAP[TRI[h.lower] + TRI[h.upper]] = h);
  function castYao(){
    const r = Math.floor(Math.random() * 16);
    return r < 1 ? 6 : r < 6 ? 7 : r < 13 ? 8 : 9;
  }
  function castHex(){
    const vals = []; for(let i = 0; i < 6; i++) vals.push(castYao());
    const b = vals.map(v => (v === 7 || v === 9) ? '1' : '0').join('');
    const moving = [];
    vals.forEach((v, i) => { if(v === 6 || v === 9) moving.push(i); });
    return { vals, bits: b, hex: HEX_MAP[b], moving };
  }
  function flipBits(b, idxs){
    const a = b.split('');
    idxs.forEach(i => { a[i] = a[i] === '1' ? '0' : '1'; });
    return a.join('');
  }
  /* 断法依朱熹《易学启蒙》：零爻变看卦辞，一爻变看本爻，
     二爻变以上爻为主，三爻变以本卦为主，四爻变取之卦下位不变爻，
     五爻变取之卦唯一不变爻，六爻皆变以之卦卦辞断 */
  function drawYijing(){
    const c = castHex();
    if(!c.hex) return drawYijing();
    const mv = c.moving, n = mv.length;
    let src = c.hex, idx = -1, rule = '', via = '';

    if(n === 0){ rule = '六爻不变，以本卦卦辞断。'; }
    else if(n === 1){ idx = mv[0]; rule = POS_RULE[mv[0]]; }
    else if(n === 2){ idx = mv[1]; rule = '二爻皆变，以较上的一爻为主。'; }
    else if(n === 3){ rule = '三爻变，以本卦卦辞为主，兼看之卦。'; }
    else {
      src = HEX_MAP[flipBits(c.bits, mv)];
      const stable = [0,1,2,3,4,5].filter(i => mv.indexOf(i) < 0);
      if(n === 4){ idx = stable[0]; rule = '四爻变，以之卦两个不变爻断，取较下者。'; }
      else if(n === 5){ idx = stable[0]; rule = '五爻变，以之卦唯一不变之爻断。'; }
      else { rule = '六爻皆变，以之卦卦辞断；乾用九、坤用六。'; }
      via = ` → 第 ${src.n} 卦 · ${src.full}`;
    }
    if(!src) return drawYijing();

    const quote = idx >= 0 ? src.yao[idx] : src.text;
    const read = (idx >= 0 ? (src.yaoRead || [])[idx] : src.textRead) || '';
    const yaoTag = idx >= 0 ? ` · ${yaoName(src, idx)}` : ' · 卦辞';
    const cntTag = n === 0 ? '六爻不变' : n === 6 ? '六爻皆变' : `${n} 爻变`;
    return {
      head: `第 ${c.hex.n} 卦 · ${c.hex.full}${via}${yaoTag} · ${cntTag}`,
      html: `<span class="a-quote">「${quote}」</span>`
          + (read ? `<span class="a-read">${read}</span>` : '')
          + `<span class="a-note">${rule}</span>`
    };
  }
  function drawTarot(){
    const list = window.TAROT || [];
    const c = list[Math.floor(Math.random() * list.length)];
    const o = ORACLE_MAP[c.id] || {up:'', rev:''};
    const rev = Math.random() < 0.5;
    return {
      head: `${c.name} · ${c.en} · ${rev ? '逆位' : '正位'}`,
      html: `<span class="a-quote">${(rev ? (o.rev || c.rev) : (o.up || c.up) || '').split('\n')[0]}</span>`
    };
  }
  let ansMode = 'tarot';
  document.querySelectorAll('.chip[data-a]').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-a]').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      ansMode = b.dataset.a;
      el('askTitle').textContent = ansMode === 'yijing' ? '易经答案之书' : '塔罗答案之书';
      el('askLead').textContent = ansMode === 'yijing'
        ? '六十四卦，三变成爻。心里想一件事，摇出六爻。'
        : '七十八张，正位与逆位。心里想一件事，抽一张。';
      el('ansTxt').innerHTML = '';
      el('ansMeta').textContent = '';
      el('askQ').textContent = '';
      el('askQ').classList.remove('show');
      el('answer').classList.remove('show');
    });
  });
  function doDraw(){
    const q = (el('question').value || '').trim();
    if(!q){
      el('askQ').textContent = '先写下你要问的事，再翻开。';
      el('askQ').classList.add('show');
      el('question').focus();
      return;
    }
    const r = ansMode === 'yijing' ? drawYijing() : drawTarot();
    const box = el('answer');
    box.classList.remove('show');
    el('askQ').textContent = `问：${q}`;
    el('askQ').classList.add('show');
    setTimeout(() => {
      el('ansTxt').innerHTML = r.html;
      el('ansMeta').textContent = r.head;
      box.classList.add('show');
    }, 200);
  }
  el('drawBtn').addEventListener('click', doDraw);
  el('question').addEventListener('keydown', e => { if(e.key === 'Enter') doDraw(); });

  /* ============ 绑定 ============ */
  document.querySelectorAll('.chip[data-f]').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-f]').forEach(x => x.classList.remove('on'));
      b.classList.add('on'); filter = b.dataset.f; renderTarot();
    });
  });
  document.querySelectorAll('.chip[data-g]').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-g]').forEach(x => x.classList.remove('on'));
      b.classList.add('on'); gf = b.dataset.g; renderYijing();
    });
  });
  el('q').addEventListener('input', e => { q = e.target.value.trim(); renderTarot(); });
  el('qy').addEventListener('input', e => { gq = e.target.value.trim(); renderYijing(); });

  renderTarot(); renderYijing();
})();
