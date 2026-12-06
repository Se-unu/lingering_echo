# 页面核查

> 2026-12-06 对 `index.html` 做的一次结构与规范核查。方法同文档核查：能脚本化的断言一律跑脚本，跑不了的人工看。

**现况（第二十五轮后）**　`index.html` 已长到 2398 行、168,466 B（CSS 602 行、JS 1550 行）。id 五十八个。`!important` 共二十八处，其中二十七处在 `@media print` 里，属打印隔离必用，另一处仍是 `.hidden`。对话框语义与焦点捕获已于第二十四轮补齐。下文卷一、卷五的数字是那次核查当时的数，卷二已按现况更新。

**结论先说**　无功能性 bug。`_run.js` 与 `_audit.js` 全过。有几处规范与可访问性的问题，已改。另有数项属设计取舍，只报不改。

## 卷一、已改七条

| # | 问题 | 怎么发现 | 改法 |
|---|---|---|---|
| 1 | 页面有两个 `<main>`：`#main` 塔罗、`#mainY` 六爻。规范只许一个可见 `main` | 数 `<main` 标签，两个 | 外层加一个 `<main>` 包住三视图。两处改 `div`，id 不动，`el('main')` 不受影响 |
| 2 | 三个可编辑框（`#q`／`#qy`／`#question`）是 `contenteditable` 的裸 `div`，无角色，无可读名称 | 读屏会念成「分组」，或什么都不念 | 加 `role="textbox"`、`aria-label`、`aria-multiline="false"` |
| 3 | 可编辑框不拦粘贴。粘进来的富文本会带 `<img onerror=…>` 一类标签，既破版式，也可能被执行 | 全文搜 `paste`，0 处 | 加 `paste` 监听，只取 `text/plain`，压平空白，再以 `execCommand('insertText')` 插入 |
| 4 | 十行死 CSS：`.sub`／`.sub-en`（页头副题已删）、`.allans`／`.ansitem`（旧答案列表）、`.gualine`（旧读法页头）、`.g-num`／`.gn`／`.gt`／`.gd`（旧数字表，读法弹层重做后失效） | 提取 CSS 全部类名，与 HTML、JS 模板、`className=` 赋值比对 | 删。CSS 577 行减至 567 行 |
| 5 | 键盘焦点用浏览器默认样式，深底上几乎看不见 | 搜 `:focus`，只有两处可编辑框的边框变化 | 加 `:focus-visible`，2px 金线。鼠标点击不触发 |
| 6 | `.moon`「☾ ✦ ☽」与三个「×」对读屏不友好 | 人工读 DOM | `.moon` 加 `aria-hidden="true"`，三处关闭钮加 `aria-label="关闭"` |
| 7 | 英文注脚对比度不足。`--text-3` `#6f685d` 对底 `#0a0910` 只 3.60:1，AA 要 4.5，而它专用于 8.5 至 11px 的英文小字。叠 `opacity` 后有效值更低，最暗档仅 1.94:1 | 按 WCAG 公式算 sRGB 相对亮度，逐档复合 `opacity` 得有效对比度 | 变量改 `#857d6f`，不透明 4.87:1。七十一条承载英文的规则 `opacity` 统一加 .08，上限 .92。Canvas 分享图五个英文档 alpha 同步加 .08。详见附表 |

改完复跑：`_run.js` 报「39 组、缺断 0、竖图 3:4」，`_audit.js` 全过，标签嵌套平衡，id 无重复。

### 附表　调亮后的实测对比度

旧值取 `#6f685d` 乘旧 alpha，新值取 `#857d6f` 乘新 alpha。**alpha 与底色先复合，再算亮度比。** 不可把系数乘到对比度上，那样会高估。

底 `#0a0910`（页面）：

| 用到哪 | 字号 | 旧 α | 旧对比 | 新 α | 新对比 | 提升 |
|---|---|---|---|---|---|---|
| 变量本身（不透明） | — | 1.00 | 3.60 | 1.00 | **4.87** | 1.35× |
| `.yaoen` 爻辞英译、`.pc-txt i` 牌义英译 | 10–11px | .85 | 2.90 | .92 | **4.27** | 1.47× |
| `.ckey-en` 关键词英文、`.pgroup em` 族名 | 9.5px | .75 | 2.50 | .83 | **3.67** | 1.47× |
| `h1 .h-en` 页头英文 | 11px | .70 | 2.32 | .78 | **3.36** | 1.45× |
| `.en-l` 读法英文正文 | 10px | .72 | 2.39 | .80 | **3.48** | 1.46× |
| `.chip em` 筛选英文 | 9px | .70 | 2.32 | .78 | **3.36** | 1.45× |
| `.gj-ce`／`.gp-ce` 读卦英文 | 9.5px | .66 | 2.18 | .74 | **3.13** | 1.44× |
| `.g-stage-c/d .en-l` | 10px | .66 | 2.18 | .74 | **3.13** | 1.44× |
| `.nav button i` 翻页英文 | 8.5px | .62 | 2.06 | .70 | **2.92** | 1.42× |
| `.g-lead .en-l`／`.tab em` | 9.5–10px | .60 | 2.00 | .68 | **2.81** | 1.41× |
| `.g-foot .en-l` 页脚 | 9px | .58 | 1.94 | .66 | **2.71** | 1.40× |

弹层底不是纯色。`.sheet` 是 `linear-gradient(170deg,#171321,#0d0b13 60%)`，最亮处 `#171321` 才是最差值。第三列两档一并算（`node _sources/_contrast.js`）：变量本身 4.87、**4.48**（顶）、4.80（底）；`.yaoen` 4.27、3.98、4.22。

即**弹层顶部差一点到 AA**：4.48 对 4.5，全站最紧的一档。`--panel #14111d` 虽在 `:root` 里定义，实际引用 0 次，不可当弹层底来算。此前正是拿它算的，两个数都低了。

**读法**　页面底已达 AA（4.87）。弹层顶差 0.02。爻辞英译与牌义英译 4.27 与 4.22，处在「够读、不到 AA」的区间。8.5 至 10px 的装饰小字在 2.7 至 3.5。这些字是「中文正句下的英文回声」。按 AA 全量拉到 4.5，会把整页英文提到与中文争视线，与「中文为主」直接冲突。**这一档按观感给，不按合规给。** 要再亮一档，只须把最暗三四处（`.g-foot`／`.g-lead`／`.nav button i`／`.tab em`）由 `--text-3` 换 `--text-2`（`#a49c8e`），其余不动。若只想补掉弹层顶那 0.02，把渐变起点由 `#171321` 压到 `#16121f` 即够，不必动任何变量。

## 卷二、查过没问题的

| 项 | 实测 |
|---|---|
| 标签嵌套 | 剔除 `<script>`、`<style>`、注释后做栈匹配，平衡，无多余闭合 |
| 重复属性与 id | **五十八个 id 全唯一**。核查时为五十四，第二十四、二十五轮新增 `dtlPrint` 等四个。无标签带两个 `class` |
| id 与 JS 引用 | `el('…')` 引用的 id 皆存在。`toast` 为运行时创建，属预期 |
| `data-*` 读写 | JS 读的 `view`／`f`／`g`／`a`／`goto`／`kind`／`name`／`hex`／`yao` 皆有对应写出 |
| 用户输入回显 | `#question` 取值走 `textContent`，回显亦走 `textContent`，不经 `innerHTML`，无注入面 |
| 内联 JS 语法 | 抽出 `<script>` 内容成临时文件，`node --check` 通过 |
| 死函数 | **五十个**具名函数逐个统计引用次数，无未调用 |
| 隐私 | 全文搜 `localStorage`／`sessionStorage`／`document.cookie`／`fetch`／`XMLHttpRequest`／`sendBeacon`，0 处。`<script src>` 与 `<img src>` 全为本地文件 |
| 图片 | 三个 `<img>` 全带 `alt`。缩略图 `loading="lazy"`。`.thumb` 以 `aspect-ratio:146/267` 锁比例，无 CLS |
| 外观资源 | `og.png` 1200×630、`favicon.png` 64×64、`apple-touch-icon.png` 180×180、`img/mark.png` 576×576，与 `<meta>` 声明逐个吻合 |
| CSS 变量 | 十一个定义，`var()` 无未定义引用。`--panel`、`--line-strong`、`--purple` 三个定义了无人引用，见卷三 |
| `!important` | 共**二十八处**。二十七处集中在 `@media print`：打印时要压掉星空、遮罩外壳、导航、按钮，非 `!important` 压不住内联优先级。另一处是 `.hidden`。常规样式里一处未用 |
| 键盘 | `Esc` 关五个弹层。`←` `→` 在详情弹层翻页，且有 `mask.show` 守卫，输入时不误触发 |
| 事件绑定 | 无内联 `onclick`，仅两处图片 `onerror` 作兜底隐藏 |

## 卷三、只报不改

| 项 | 实测 | 何以不动 |
|---|---|---|
| ~~英文小字对比度~~ | ~~3.60:1~~ → 已改，见卷一第七条 | 作者拍板后执行 |
| ~~对话框语义~~ | ~~五个遮罩皆无 `role`、`aria-modal`、焦点捕获~~ → 第二十四轮已补 | 作者拍板后执行，见 `CHANGELOG.md` |
| `<button>` 无 `type` | 全文按钮皆未写 `type="button"` | 页面无 `<form>`，默认 `submit` 不触发任何行为。只在 lint 层面算瑕疵 |
| 两处内联 `onerror` | 图片加载失败时隐藏，或加 `.noimg` | 无 CSP 时不构成问题。将来若加 CSP，这两处要外置 |
| `og:url` 与 `canonical` | 皆缺 | 等域名。`og:image` 的相对地址同样待换绝对地址，见 `OPEN-ITEMS.md` 卷一之一 |
| 三个调色板变量未用 | `--panel`、`--line-strong`、`--purple` 定义了无人引用 | 预留色。`_sources/页面元素与技术要素总览.md` 卷七已标注。删了下次要用还得配一遍 |
| `execCommand` 已废弃 | 粘贴用它插入纯文本 | 它是唯一「插入后自动触发 `input`」的简便写法。换 Selection API 要手动 `dispatchEvent`，收益不抵风险 |

## 卷四、怎么复跑

```bash
cd tarot

# 1) 标签平衡：剔除 script/style/注释后做栈匹配
# 2) id 唯一性与 JS 引用
# 3) CSS 死类名：CSS 类名集合减（class= 与 className= 与 classList.* 的并集）
# 4) 内联 JS 语法
node -e "const s=require('fs').readFileSync('index.html','utf8');
 require('fs').writeFileSync('/tmp/i.js', s.slice(s.indexOf('<script>')+8, s.lastIndexOf('</script>')))"
node --check /tmp/i.js

# 5) 对比度：_sources/_contrast.js，逐档复合 opacity 后算。改配色就重跑

# 6) 内联语法与残缺 rgba 色串：node _sources/_chkinline.js
```

前四条都是一次性 `node -e`，思路在 `DOC-AUDIT.md` 卷一，需要时重写十几行即可。`_contrast.js` 与 `_chkinline.js` 已落盘，可直接跑。

## 卷五、连带影响

- `index.html` 行数 2256 增至 2258，加两处焦点样式。`<main>` 包住后的缩进不计。
- CSS 行数 577 减至 567，`ARCHITECTURE.md` 的「577 行」已同步。
- `#q`／`#qy`／`#question` 的 DOM 结构未变，`_run.js` 直读 `textContent`，断言不受影响。
- 三视图被包进 `<main>` 后，`.bar` 的 `margin:0 -20px` 仍相对 `.wrap` 的 20px 内距计算，满宽未变。已以 `_run.js` 与肉眼验过。
- 第二十轮调亮只动颜色与 alpha，**行数不变**（2258 至 2258，字节 159,594 增至 159,618）。`_run.js` 的坐标断言逐条未变。这也是那一轮能安全落地的原因：色值不进布局计算。
- 回退点两个：`index.html.before_enbright_20261206`（整轮之前）、`index.html.before_enbright2_20261206`（第二刀之前，即只提亮变量与二十八条时）。想「只亮一半」，回后者。
- 连带改三处文档：`_sources/页面元素与技术要素总览.md` 卷七的 `--text-3` 色值、`docs/DECISIONS.md` 卷八的压暗说明、`docs/ARCHITECTURE.md` 卷六的 `SH_T` alpha 说明，皆已同步。
