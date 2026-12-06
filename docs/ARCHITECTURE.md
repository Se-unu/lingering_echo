# 架构

> 一个 `index.html` 装下全部样式与逻辑。四份数据挂在 `window` 上，浏览器直接读，没有构建。

## 卷一、形态与代价

| 项 | 取值 | 为何如此 |
|---|---|---|
| 类型 | 单页静态站，无路由 | 三视图以 `section.hidden` 切换，不用 history |
| 构建 | 无 | 改完刷新即见。一次「跑不起来」的机会也不留 |
| 依赖 | 无第三方库 | 断网可用，十年后仍能开 |
| 样式 | 内联 `<style>`，602 行，12 分区 | 与脚本同源，改版不找文件 |
| 脚本 | 内联 `<script>`，1550 行，14 分区 | 同上 |
| 数据 | 四个 `window.XXX` 全局 | 非 ES Module，`file://` 下可读 |

代价写在前面。**单文件适合「内容多、交互少」的读物，不适合再长功能。** 若真要加「每日一签／历史记录／多语言切换」，先拆成 `js/` 若干文件，路径见 `DECISIONS.md` 卷一。

## 卷二、三层

```
index.html
├── <style>                    表现层
├── <body>
│   ├── .wrap                  容器（max-width 1080，左右 20px）
│   ├── header                 品牌、三标签
│   ├── <main>                 三视图同在一个 main 内
│   │   ├── #view-tarot        .bar 吸顶筛选 + #main 牌网格
│   │   ├── #view-yijing       .bar 吸顶筛选 + #mainY 卦网格
│   │   └── #view-answers      .bar 三本切换 + .ask 抽签区
│   │                          + .howto 运行逻辑 + .olistwrap 全量列举
│   ├── footer
│   └── 五个弹层                #mask 牌／卦详情、#guideMask 读法、
│                              #hexMask 读卦、#introMask 说明、#shareMask 分享图
└── <script>                   行为层
    ├── 读数据                 window.TAROT / YIJING / ORACLE / NOTES
    ├── 渲染                   renderTarot / renderYijing / buildOracleList …
    ├── 抽签                   drawTarot / drawYijing / drawPair
    └── 分享图                 drawShare（Canvas 1080×1440）
```

**数据只下行一次。** `renderTarot()` 等在建视图时把数据展开成 HTML 字符串写入容器，之后交互只做显隐与改内容，不重建整棵树。全站 `innerHTML` 赋值 24 处，集中在三视图主网格、详情弹层、答案区、全量列举、提示条。每处都是整块换内容，没有 diff，没有虚拟 DOM。

## 卷三、脚本十四区

| 区 | 职责 | 关键函数 |
|---|---|---|
| 焦点管理 | 开层记焦点、圈住 Tab、关层还原 | `focusTrap` / `focusIn` / `focusOut` |
| 通用弹层 | 牌／卦详情开合，上一张下一张 | `openModal` / `repaint` / `close` |
| 读法弹层 | 大牌三阶、愚人之旅、牌组、数字与宫廷 | `openGuide` / `closeGuide` |
| 读卦用数据 | 读卦页的静态文本常量 | `GUIDE_HEX` / `POS_RULE` … |
| 读卦弹层 | 占辞、爻位、位的关系、卦与变 | `openHexGuide` / `closeHexGuide` |
| 说明弹层 | 四段：这是什么、用法、答案之书、体例 | `openIntro` / `closeIntro` |
| 分享图 | 量、排、画、导出 PNG | `shW` / `shText` / `wrapCanvas` / `drawShare` / `safeShare` |
| 详情打印 | 只唤起浏览器打印，版式交给 `@media print` | `printDetail` |
| 详情跳转 | 从卡片与答案跳到牌或卦 | `showTarot` / `showHex` / `openDetail` |
| 主视图切换 | 三标签 | 事件绑定 |
| 塔罗 | 筛选、搜索、渲染、牌页 | `tMatch` / `renderTarot` / `paintTarot` / `noteHTML` |
| 六十四卦 | 六爻计算、卦画、筛选、卦页 | `bits` / `barsHTML` / `gMatch` / `renderYijing` / `paintHex` |
| 答案之书 | 抽签、断法、分享载荷 | `castYao` / `castHex` / `drawYijing` / `drawTarot` / `drawPair` |
| 全量列举 | 156 / 448 / 39 三张全表 | `buildOracleList` / `buildYijingList` / `buildPairList` |
| 绑定 | 全部 `addEventListener`，38 处 | — |

共 50 个具名函数。最长两处皆读法弹层的构造：`openGuide` 131 行、`openHexGuide` 99 行。其次 `drawShare` 92 行、`drawYijing` 85 行。

## 卷四、数据流

```
用户点击
   ↓
doDraw()  ──►  ansMode 定走哪一本
   ├─ drawTarot()   TAROT[随机 ×78] → ORACLE_MAP[id] → 正／逆（各五成）
   ├─ drawYijing()  castHex()（六次 castYao，大衍概率）→ 数变爻 → 八种断法
   └─ drawPair()    PAIRS[随机 ×39] → CUT[小格] 取断 → 拼中英
   ↓
{ head, html, links, share }   ← 统一返回体，三本同构
   ├─ html  → #ansTxt
   ├─ links → #ansLinks（看这张牌 / 看这一卦 / 存图）
   └─ share → drawShare() → Canvas → #shareImg / #shareDl
```

**统一返回体是这套代码唯一的接口。** 加第四本书，只要产出形状相同的对象，渲染、跳转、存图三条下游一行不改。

## 卷五、渲染约定

- **字符串模板。** 数据是死的，交互是少的，模板够用且好读。
- **类名即文档。** `.hex` `.pcard` `.a-note` `.olist` 等命名与 `_sources/页面元素与技术要素总览.md` 一一对应。
- **中文在上，英文在下。** 中文用正文色；英文一律 `.xxx-en`／`<i>`／`<span>` 小字降透明度。分享图同理：`body` 项带 `en` 字段，自动多一行。
- **断点两档。** `1024px` 收窄网格与间距。`640px` 牌网格三列、全量列举改一列、弹层单栏、卡片内距缩。列举的两列只在 640px 以上成立。

## 卷六、分享图子系统

独立于 DOM 的一套排版，须单看。

```
drawShare(share)
  1. 建 canvas 1080×1440
  2. 页头 pushHead：brand / book / bookEn / 金线，y=136 起，位置固定
  3. 正文 pushBody：先「问 · QUESTION」与所问（有才画），再 title / sub / 逐行
                  只累计高度，先不定坐标
  4. 求落笔点：正文在页头底与页脚下缘之间取中
     ├─ 排不下 → 先压页头间距（+30）
     └─ 仍排不下 → 才加长画布，宽度不变
  5. 页脚：免责中文、免责英文、日期，贴底
  6. toDataURL → <img> 与 <a download>
```

`SH_T` 是字阶表，15 档。每档带 `s` 字号、`tr` 字距、`c` 色、`g` 行推进量。**`g` 不是段后距**：单行块的整高就等于 `g`，故必须大于自身字号，否则两行贴死。一套阶梯通吃三本书，同位置的字不会忽大忽小。

`c` 多为带 alpha 的 `rgba(190,182,168,α)`。α 与 CSS 的 `opacity` 是同一套「英文压暗」刻度，两边须同步改（2026-12-06 调亮即 `bookEn .58` / `sub .70` / `labelEn .52` / `trans .68` / `metaEn .48`）。这类字符串**赋错不抛错**：`fillStyle` 收到非法值会静默沿用上一档颜色。改完必跑 `_sources/_chkinline.js`，原委见 `INCIDENTS.md` 第十三起。

## 卷七、扩展点

| 想加什么 | 改哪里 | 注意 |
|---|---|---|
| 第四本答案之书 | `doDraw` 加分支、一个 chip、一个返回体 | 分享图字阶复用，不新开一套 |
| 新牌、新卦 | `data*.js` | 须过 `_sources/_audit.js` |
| 换配色 | `:root` 变量与 Canvas 里的字面色值 | Canvas 不认 CSS 变量，两处都要改 |
| 站名、副题 | `<title>`、`description`、`og:title`、`twitter:title`、`<h1>`，共五处，另出 `og.png` | 两字标题须调字号与字距。标题串内不可留空格，字距会把空格放大成裂口，见 `INCIDENTS.md` 第八起 |
