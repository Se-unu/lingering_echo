# 变更

> 只记改了什么、为什么。要点级台账在 `_sources/校对清单.md`；逐句的原文与替换在 `_sources/en-*.json` 与 `_patch-*.js` 里。
>
> 第一至十六轮在 2026-12-05 完成。第十七至二十六轮在 2026-12-06：英译重写、文档核查、页面核查、注脚调亮、发布隔离、内容核查、版权收口、无障碍与健壮性、详情存图与手机列举、全套文档重写。

## 阶段一 · 内容成形（第一至三轮）

- 塔罗七十八张：画面 `sym`、牌义 `up`／`rev`、关键词、英译，逐张对照 Rider-Waite 原图核对。
- 易经六十四卦：卦辞与三百八十四条爻辞录入。今译自撰，先一至八，再九至十六，再十七至六十四。英译补齐。
- 答案之书：一百五十六条答案句（与牌义分层），三本运行逻辑，页面下方全量列举。
- 读法弹层（大牌三阶、愚人之旅、牌组、数字、宫廷）与读卦弹层（占辞、爻位、位的关系、卦与变）。

## 阶段二 · 语言与结构收敛（第四至七轮）

**第四轮 · 去重**　「所问只作记录，不参与抽取」原在页脚写三遍，运行逻辑又重述一次。只留说明弹窗一处。三本 `.hfoot` 注脚并入说明「答案之书」段。说明表格合参行由两句并为一句。删「此二项，古法所无。」

**第五轮 · 合参五十四组减至三十九组**　只留「稳」三十九组，删「中」十五组。`PAIRS`、`CUT`、1/54 改 1/39、chip、运行逻辑、说明、lead 等十四处同步。强度分级整套撤除（`.pc-g`、`GRADE_EN`、legend、head 后缀）。母题重分族：已足归 B，退守归 C，C 改称「退与转」。

**第六轮 · 母题库升 v4**　`母题库-中西对照.md` 收为三十九组、二十一母题，重编号 1 至 21，覆盖率表与上限一并改。

**第七轮 · 全站内容核查**　结构 78／64／78／39 全对。卦辞 64/64 合通行本。爻辞抽验七十二条无错。卦辞今译六十四条通读无错译。概率复算相符。知识修正三处：三变取本卦与之卦两条卦辞；六变乾坤取用九、用六，新增 `USE_YAO`；五爻「居中得正」改「居上卦之中」。风格：功能性语句十一处改绝对客观体。

## 阶段三 · 双语与版式（第八至十轮）

**第八轮 · 九处补英文**　爻位断语六条、断法八条、之卦说明、合参分享图末行、分享图页脚、分享图「本卦」标签、说明表头、弹层导航、变爻分布条。配套：`POS_RULE` 改 `[中, 英]`，`USE_YAO` 加 `tagEn`，新增 `ruleEn`／`cntTagEn`／`viaEn`，分享图 `body` 支持 `en` 字段，`SH_T` 增 `labelEn` 与 `metaEn`。

**第九轮 · 全量列举统一两列**　`.olist` 三档皆两列，删 `#olist-yijing` 的列数例外。合参只留间距差。

**第十轮 · 英文补最后一层**　`notice(msg, en)` 加英文行，四条提示成对。空态「无此牌 / 无此卦」加 `No such card / hexagram`。空问提示加英文。

## 阶段四 · 交付与身份（第十一至十六轮）

**第十一轮 · 两项定案与元信息**　革卦「巳日乃孚」维持通行本字形，不再列存疑。意象一百四十二槽定不填。`<head>` 补 `description`、`author`、`theme-color`、favicon，OG 八条与 Twitter 四卡，出 `og.png` 1200×630。

**第十二轮 · 站名「西牌东卦」**　已被下轮取代。

**第十三轮 · 站名「遗响」**　取苏轼《赤壁赋》「托遗响于悲风」。`h1` 放大至 `clamp(30,6vw,44)`，字距 .34em，作文人印章式短标。英文副题 `LINGERING ECHO`。`og.png` 重出。

**第十四轮 · 署名统一**　页脚、弹层导航、分享图页头三处落款，由「月 山」改为「月 山 · 遗 响」。

**第十五轮 · 修 bug：卦画压住导航**　`.bar` 类名撞车，吸顶栏与爻线同名。爻线改 `.ln`，五处同步。吸顶栏不透明度 .82 提到 .93。

**第十六轮 · 图标换为图章**　弃内联 SVG（16px 下像占位符），改用作者提供的图章：`favicon.png`（64，圆形裁切）、`apple-touch-icon.png`（180）、`img/mark.png`（母图 576）、`img/mark-256.png`。

**第十七轮 · 英译全部改自撰（2026-12-06）**

原英译取自通行译本措辞，与自撰的距离不够。四百四十八条（卦辞 64，爻辞 384）遂由中文直接重译，中文侧一字未动。

- 分批：`_sources/en-{1-16,17-32,33-48,49-64}.json` 交 `_sources/_patch-en.js`，按卦块正则替换 `textEn` 与 `yaoEn`。跑完以 `vm` 双载逐字段自校验，其余零改动。
- 风格：短句，逗号与分号连缀。`gain in …`、`no fault`、`it is good / ill` 一类平直句式。
- 避让：脚本扫六十四卦六条旧译特征串，命中 0。
- 体量：42,369 字符、约 7,234 词，降为 **31,283 字符、约 5,759 词**。无空条，无重复。
- 保留：卦名英文与爻位名属通行简称，未改。

**第十八轮 · 配套文档全面核查（2026-12-06）**

以代码与数据逐条复核九篇文档的每个数字、每个类名、每条交叉引用，改三十余处。核查中还揪出两处内容漏改。

- 内容层：`index.html` 的 `PAIRS` 第八列三十九条易经英译与 `USE_YAO` 坤卦 `en`，仍是旧译文，不引变量，是硬写字面。`_sources/_patch-pairs-en.js` 按第五列反查回填 `yaoEn`，三十九组全中。占辞词条 `无咎` 由 `No blame` 改 `No fault`，与正文统一。
- 数字层：`data-yijing.js` 120 改 109 KB，首屏 430 改 418 KB，`_sources` 54 改 55 个 `.py`，脚本 1444 改 1445 行，`innerHTML` 原写「5 处」实为 24 处赋值，校对清单 1020 改 1045 行。
- 交叉引用：`ARCHITECTURE` 的「迁移路径见 §12」实为 §1，「站名字号见 INCIDENTS #9」实为 #8。`INCIDENTS` 抬头「十起」实为十二条。
- 结构描述：总览的读法弹层整节按现行 `openGuide()` 重写，旧 `g-sub`／`g-num`／`g-rank` 早已不存在。读法按钮 id 由 `openNum`／`openRank` 更正为 `openGuide`／`openHexGuide`。合参网格「手机 1 列」更正为当时的一律两列。
- 新增 `docs/DOC-AUDIT.md`：断言、实测、结论三列，附复跑方法。

**第十九轮 · 页面核查（2026-12-06）**

拿 `index.html` 当代码审：结构规范、可访问性、死代码、注入面、隐私承诺。无功能性 bug，改的都是规范与可用性。全表在 `docs/AUDIT-HTML.md`。

- 结构：页面原有两个 `<main>`（塔罗 `#main`、六爻 `#mainY`），不合规范。外层收成一个 `<main>` 包三视图，内部两处改 `<div>`，id 不变，JS 不动。
- 输入：三个 `contenteditable` 裸 div 加 `role="textbox"`、`aria-label`、`aria-multiline="false"`。新增 `paste` 监听，只取 `text/plain`，富文本标签进不来。
- 焦点：加 `:focus-visible` 金线，2px，offset 3px。鼠标不显，Tab 显。
- 读屏：`.moon` 装饰加 `aria-hidden`，三处「×」加 `aria-label="关闭"`。
- 死代码：删十二行 CSS（`.sub`／`.sub-en`、`.allans`／`.ansitem`、`.gualine`、`.g-num`／`.gn`／`.gt`／`.gd`）。CSS 577 行减至 567 行。
- 只报不改：弹层缺 dialog 语义与焦点捕获、按钮无 `type`、`og:url` 与 `canonical` 缺、三个调色板变量未引用。
- 查过无问题：标签平衡，id 唯一，`data-*` 读写对齐，无 localStorage 与 cookie 与 fetch，图片 alt 与尺寸声明一致，四十五个函数全有调用。

**第二十轮 · 英文注脚调亮一档（2026-12-06）**

上一轮把「英文小字对比度 3.60:1」列为只报不改。作者回：「让全站英文注脚整体变亮一档。」执行，三处同改。

- 底座：`--text-3` `#6f685d` 改 `#857d6f`。不透明对底 `#0a0910`，由 3.60:1 提到 **4.87:1**。
- 各档：**七十一条**承载英文的规则 `opacity` 统一加 .08，上限 .92。`.yaoen` 与 `.pc-txt i` .92，`.ckey-en` .83，`h1 .h-en` .78，`.en-l` .80，`.gj-ce` 与 `.gp-ce` .74，`.g-foot .en-l` .66。逐档先与底色复合 alpha 再算，实际提升 1.35 至 1.47 倍。全表在 `AUDIT-HTML.md` 卷一第七条。
- 范围：凡锁英文的小字皆算。`-en` 后缀二十八条，`.en-l` 英文正文十条，`<i>` 包裹的英文十三条，`<em>` 包裹的英文小标二十条。中文标签、数字、`×`、占位符一律不动。
- 分享图：Canvas `SH_T` 五个英文档 alpha 同步加 .08，`bookEn` .58、`sub` .70、`labelEn` .52、`trans` .68、`metaEn` .48。屏幕与存图两处亮度一致。
- 取舍写明：变量本身已达 AA。爻辞与牌义英译 4.27 与 4.06，够读不到 AA。8.5 至 10px 装饰小字 2.7 至 3.5，按观感给，不按合规给。
- 途中事故：调亮脚本正则漏了右括号，把 `SH_T` 五行写成 `'rgba(190,182,168,.58'`。`fillStyle` 收到不抛错，静默沿用旧色，`_run.js` 也验不出。记 `INCIDENTS.md` 第十三起。新增 `_sources/_chkinline.js`（内联语法与残缺色串）与 `_sources/_contrast.js`（对比度计算），垫住这类改动。
- 另一处自查：第一刀的选择器只认 `-en` 后缀，漏了 `.en-l`、`i`、`em` 三族，等于只亮一半。补第二刀 `_sources/_enbright2.js`，按「选择器加旧值」精确成对替换，命中数不符即中止。四十三条补齐，合计七十一条。
- 行数不变（2258）。字节 159,594 增至 159,618。

**第二十一轮 · 发布通道与白名单（2026-12-06）**

远端仓库 `github.com/Se-unu/lingering_echo`，公开，当时为空。建立通道时复查目录，发现一件比「有没有版本库」更要紧的事。

- **发现**　四百四十八条重写只改了两个文件，重写前留在目录里的来源材料还在：源译本的结构化提取与网页抓取、旧英译的数据与页面副本、另一本在版书的全文与摘录，共二十个文件，发布文件命中 0。整目录推上去，自撰这一层在部署那一刻归零。
- `_pack.js`　只拷白名单八十七个文件：页面、四份数据、三张图标、七十八张牌图，另加 `.nojekyll`。产物扫两道：路径不得出现 `_sources/`、`docs/`、`.before_*`、`.bak`、`*.md`；文本不得出现旧译六条特征串与原书三句指纹。命中即中止，不写盘。
- `.gitignore`　排除 `_dist/`、`*.before_*`、`*.bak`、`_sources/` 下三类底稿、`_audit.txt`。仓库公开，忽略即不上传。已在临时目录以 `git status --ignored` 逐条验过。
- `.github/workflows/pages.yml`　push `main` 后跑 `_run.js`、`_audit.js`、`_chkinline.js`，任一失败即不发布；通过后 `_pack.js`，再上传 `_dist/`。Pages 来源须选 GitHub Actions，不能选 branch，选 branch 会把整个仓库当站点发布。
- README　删掉「待办：无阻塞项」这句错的，新增发布一节与目录树条目，修三处过期数字。
- `OPEN-ITEMS.md`　新增一节「发布阻塞」表，含体积、性质、处置。备份定性由「可删可归档」改为「其中含旧译者不能公开」。卷四改为仓库已建待推与首次推送命令。补记 `aria-live` 与 `prefers-reduced-motion` 两项未做，以及 `noscript` 与输入上限。
- 核验　`_pack.js` 八十七文件、越界 0、红线 0、一处出处标注提示。`_run.js` 三十九组、缺断 0、竖图 3:4。`_audit.js` 与 `_chkinline.js` 全过。`node --check _pack.js` 通过。

**第二十二轮 · 全站内容核查（2026-12-06）**

头一次把「字」当对象审。`data.js` 七十八牌十一字段，`data-oracle.js` 一百五十六句，`data-yijing.js` 六十四卦十六字段，`index.html` 内联文案（说明弹窗、三本运行逻辑、读法、读卦、标签、提示、分享图）。新增 `docs/CONTENT-AUDIT.md` 与 `_sources/_content_audit.js`、`_content_audit2.js` 两个脚本。

- **结构层全绿**　中英字段一一对应，缺失 0。无空串与 `undefined`。爻辞 6/6/6 全齐。中文无半角标点，英文无全角标点与多空格。四百四十八加一百五十六条英文皆以句末标点收。繁简 0 混用。牌义、答案句、卦辞三类 0 重复。`sym` 三百五十六条「元素｜说明」全合规。读法「愚人之旅」二十二条与 `data.js` 逐条一致。`PAIRS` 39×10。说明弹窗九段全带英文。
- **发现一 · 术语双轨（建议改）**　`GUIDE_HEX.terms` 与四百四十八条正文对同一批占辞各用一套，十五条里只四组一致。吉 `Auspicious` 对 `good`（147 处），凶 `Inauspicious` 对 `ill`（57 处），悔 `Regret` 对 `remorse`（29 条），吝 `Stagnation` 对 `shame`（15 条），元、亨、利、贞四组亦各有一套。点开任一卦即撞见「表说 Auspicious，正文写 good」。且词条表整组沿用旧术语组，而旧文对这层的豁免只覆盖卦名与爻位名，词条表不在其中，口径有缺口。建议改表不改正文，约三十个短串。
- **发现二 · 「悔」「吝」撞词（两案待选）**　`regret` 一词同时承担两个占辞。吝五条用 regret（卦 3.3、4.1、4.4、11.6、13.2），悔三条用 regret（卦 1.6、13.6、16.3），其余分别用 shame 与 remorse。英文读者因此分不出「悔轻于凶」与「吝不足成凶」。甲案：悔统一为 regret，动二十九条，与词条表一致，`no regret` 比 `no remorse` 少歧义。乙案：悔统一为 remorse，只动三条，保住已成形的 `remorse fades`。两案都须把吝的五条从 regret 摘出。
- **发现三 · 牌义模板化（观感）**　七十八分之七十八以「象征」开头，七十七含「代表」，七十七恰两句，平均 40.8 字。英文侧七十八分之七十八以 `Symbolizes` 开头。同站答案句相反，起始词各不相同，平均 15.1 字。属「绝对客观体」的执行结果，不是错。若要松动，只改句首即可。
- **抽样八条**（师、坎、明夷、困、艮、既济，加圣杯五与宝剑三答案句）　无错译，无漏译，无过度阐释，无占卜化。`丈人` 作 `seasoned man`，`习坎` 作 `pit on pit`，`亨`（通享）作 `offers`，三处比通行译本更准。
- 未做：牌义与牌面逐张比对、三百八十四条今译的训释校勘、三十九组母题归类的逻辑复核。三项脚本判不了，已列入 `CONTENT-AUDIT.md` 卷四。
- 本轮只核查，不改文案。三条发现的改法写在 `CONTENT-AUDIT.md` 卷二，待作者定。

**第二十三轮 · 版权收口：词条表统一、撞词修正、卦名重译（2026-12-06 下午）**

上一轮三条发现，作者拍板全做。三件皆属英译版权清理，一处收口。

- **词条表跟正文统一**　读卦弹层十五条占辞英文，弃旧术语组（`Auspicious`／`Inauspicious`／`Originating`／`Success`／`Favour`／`Perseverance`／`Stagnation`／`Regret vanishes`／`Fitting to advance`／`Fitting to cross`），改作正文所用的 `Good`／`Ill`／`Remorse`／`Shame`／`The great beginning`／`A way through`／`Gain in`／`Firmness`／`Gain in setting out`／`Remorse fades` 等。连带改释义术语三处。至此词条表不再整组沿用旧术语，双轨合上。
- **撞词修正，先乙案后改方案 C**　`regret` 全站归零。「吝」五条统一 `shame`。「悔」先统一 `remorse`（三条）。稍后作者追问 `no remorse` 的「心狠」歧义，重新评估，改取方案 C：全站「悔」由 `remorse` 改回 `regret`，三十二条，连词条表与 `PAIRS` 第八列六处；`remorse` 归零。终局「悔」三十二条全 `regret`，「吝」二十条全 `shame`，两词彻底分家。教训：统一选词以语义准、歧义少为先，不以改动条数少为先。
- **卦名重译**　六十四个英文卦名全自译。八卦用直译 `Heaven`／`Earth`／`Water`／`Fire`／`Thunder`／`Mountain`／`Wind`／`Lake`，弃 `The Creative`／`The Receptive`／`The Abysmal`／`The Clinging`／`The Arousing`／`Keeping Still`／`The Joyous`／`The Gentle` 等。连带改十七处，如 `Difficulty at the Beginning` 改 `Beginning with Hardship`、`Work on the Decayed` 改 `Repairing the Decayed`、`Preponderance of the Great` 改 `Excess of the Great`、`Darkening of the Light` 改 `Dimming of the Light`、`Inner Truth` 改 `Inner Trust`。`_sources/_patch-hex-en.js` 只改 `en` 字段，`vm` 双载自校验「除 en 外其余字段逐字未动」。
- **无残留**　全站扫 `The Creative`／`The Abysmal`／`The Clinging` 等特征词，`data-yijing.js` 与 `index.html` 命中 0。卦名英文无重复。卦名皆经 `h.en` 变量引用，改数据文件即同步所有渲染处。
- **版权状态**　四百四十八条正文，十五条术语，六十四个卦名，三处全自撰。唯一仍与通行译法重合的是爻位名（`Nine at the beginning` 类），属结构描述，非译文。
- 核验　`_run.js` 三十九组、缺断 0、竖图 3:4。`_audit.js` 卦名与上下卦相符。`_chkinline.js` 语法 0 错。`_content_audit.js` 仅 `misfortune` 一处，是卦四十二「益之用凶事」正译。

**第二十四轮 · 无障碍与健壮性（2026-12-06）**

落实未决项最后一组的六条，全是改 HTML 与 JS、不动文案的工程项。

- **弹层语义**　五个遮罩（`mask`、`guideMask`、`hexMask`、`introMask`、`shareMask`）各加 `role="dialog"`、`aria-modal="true"`、`aria-label`。补 `introClose` 与 `shareClose` 缺的 `aria-label="关闭"`。
- **标签语义**　`.tabs` 加 `role="tablist"`，三个 `.tab` 加 `role="tab"`、`aria-selected`、`aria-controls`、`id`。切页 JS 同步翻转 `aria-selected`，不再只靠 `.on` 类。
- **朗读播报**　`#answer` 加 `aria-live="polite"`、`aria-atomic="true"`。`notice()` 建的 toast 加 `role="status"`、`aria-live="polite"`。抽签结果与提示可被读屏即时播报。
- **减弱动效**　`@media (prefers-reduced-motion: reduce)` 关全站过渡与动画时长，强制 `scroll-behavior:auto`。此前二十一处 transition。
- **焦点圈闭**　新增 `focusTrap`、`focusIn`、`focusOut`。开层记 `document.activeElement`，焦点移入关闭钮，Tab 与 Shift+Tab 在层内循环，关层还原。`focusTrap` 以 `WeakSet` 防重复绑监听。十个开关点全部接线。
- **输入上限与无脚本兜底**　三个可编辑框（`q`、`qy`、`question`）统一六十字上限，`input` 与 `paste` 两路截断并 `notice()` 提示。`<body>` 顶部加 `<noscript>` 中英提示。
- 核验　`_run.js` 初始化无异常。`_chkinline.js` 语法 0 错，无残缺 rgba。`_audit.js`、`_content_audit.js`、`_pack.js --check` 全过。

**第二十五轮 · 详情存图、手机列举、分享图补所问（2026-12-06）**

作者提了四条，其中「记录不做」落成两件配套改动。

- **牌与卦详情存图，走浏览器打印**　起初按分享图那套手排 canvas 写了一版：`drawDetail` 顺排，高度自适应，卦画以矩形逐条画。作者随即给了更省的路子——打印。改从打印：弹层底部加「打 印 / Print · PDF」。`@media print` 只留当前 `#sheet`，放开 `max-height` 与 `overflow`，让长内容自然分页。`print-color-adjust:exact` 保住深底金字。canvas 那版连同 `DT`、`buildDetail`、`safeDetail` 一并删除，不留死代码。
  - **`body.printing` 开关**　只在按本按钮时挂类，`try`／`finally` 摘除。用户自己按 Ctrl+P（弹层未开）不受影响。
  - **`zoom:.9`**　实测一张牌溢出 A4 三行，甩出一条只剩三个字的尾页。缩 0.9 后一页。卦页同缩，页数亦降。
  - **分页保护**　`.yaoitem`、`.pos`、`.s-head`、`.block-h`、`.poem` 加 `break-inside:avoid`。
  - **牌图黑边（同日修正）**　初版加了 `body.printing .s-card img{max-width:110px}` 想缩小图。`.s-card` 是 176px 定宽金框，自带 `background:#000`，img 在屏幕上是 `width:100%` 填满。只缩 img 便留一条黑边，正是作者截图里那道多余的框线。改为不动 img，容器跟着缩，仅去 `box-shadow`。另加两条回归断言。重验：皇后、愚人、宝剑三皆仍一页。
- **手机全量列举改一行一个**　`@media(max-width:640px)` 的 `.olist` 由两列改 `1fr`。两列时每卡不足 160px，长句挤成高塔。
- **分享图补所问**　原图只有书、签、日期，翻看不知从何而来。`doDraw` 把问题写进 `share.q`，`drawShare` 在书名与结果之间排「问 · QUESTION」与问句。图即自成记录：问、签、时间。新增字阶 `qLabel` 与 `qText`。
  - **踩坑**　`SH_T` 的 `g` 是**行推进量**，非纯段后距，单行块的整高即 `g`。初版给 `qLabel` 只留 20px，比字高还小，标签与问句贴死。改 34 与 56 后正常。
- **「记录」明确不做**　不写 localStorage，不做历史列表。留痕存分享图，或打印详情页。全站仍无 localStorage、cookie、fetch。
- **发布优先级下调**　`github.com/Se-unu/lingering_echo` 上传改为最低优先级：先清未决项，再核文档，最后才推。
- 核验　`_run.js` 三十九组、缺断 0、竖图仍守 3:4。`_chkinline.js` 语法 0 错。`_test_dtlshare.js` 未开弹窗不唤起打印，牌与卦各一次，`printing` 用后即清，打印样式十二条齐。`_pack.js --check` 越界 0、红线 0。另用无头 Chrome 打成 PDF：牌一页，未济卦一页，深底满版，六爻与卦画完整。

**第二十六轮 · 全套文档重写（2026-12-06）**

作者定：全部文档以当前进度重写，语言与页面功能性文本一致。

- **体例**　短句，句号收。项名与释义以全角空格相隔。术语、书名、引文入「」。「或」写作 ／，「与」写作 ·。数量在叙述中用中文数字，技术度量用阿拉伯。章节改以「卷一、卷二」称，条与起次亦用中文序数。不用感叹号，不用「值得」「其实」「建议」。
- **范围**　十五份：`README.md` 一份，`docs/` 十二份，另 `_sources/` 两份底稿。事实一条未删，只换声口与断面。
- **顺手补的三处实缺**　① `_sources/校对清单.md` 只记到 CHANGELOG 第二十三轮，第二十四、二十五轮缺记，而 CHANGELOG 声称「明细在那边」。补两节。② 备份实数 36 个（根 18、`_sources/` 18），旧文记 29 个。③ 忽略规则漏掉 `*.backup.js` 后缀，两个早期数据副本会入库，已在 `OPEN-ITEMS.md` 卷一点出。
- **一处新风险**　`_sources/` 下另有一份第三方式的释义全文，性质同此前几类，却不在忽略之列。站内牌义未照抄（抽查命中 0），但仓库公开后该全文可下载。已加两行忽略。
- **更正一处旧数**　第二十一轮记「备份四个含旧英译」，复查实为六份。判据换成特征串逐个扫，结论并入 `OPEN-ITEMS.md` 卷一。
- 核验　五套检查与 `_pack.js --check` 全过。`index.html` 字节数未变（167,880），确认本轮只动文档。

**第二十七轮 · 删除清单式记述、README 重写、加许可（2026-12-06）**

作者定：不写存货清单，不写哪份东西不能公开。这类记述本身即是披露。

- 删除 `OPEN-ITEMS.md` 原有的发布阻塞一节：六项表、体积、`何以不能公开` 一列、旧措辞命中数，全去。卷五由「英译版权：事实、选项、执行」改作「英译：全部自撰」，只留句式、体量、容错，与两套英文的合并；译本名、保护期、四个选项、抗辩讨论一并删去。卷序由卷〇至卷五收为卷一至卷五。
- 一并中性化九处：`TESTING.md` 卷六、`CHANGELOG.md` 第十七与二十一轮、`DATA.md` 两处、`DOC-AUDIT.md` 两条、`INCIDENTS.md` 一处、`CONTENT-AUDIT.md` 一处、`总览` 两处、`校对清单` 三处、`.gitignore` 全部注释。只留路径与规则，不写来历。
- `_sources/易经英文卦名对照表.md` 移出版本库：它是他本译名的逐条对照，性质同其余来源材料。文件留在本地，不入库。
- `README.md` 重写为七卷：这是什么／怎么开／目录／文档／当前状态／许可／体例。目录改为带说明的清单，补在线地址与 `LICENSE`。
- 新增 `LICENSE`：代码 MIT，文字 CC BY-NC-SA 4.0，牌图公有领域。界限按「是不是程序」划，不按文件划。
- 核验：链接 0 断，卷号交叉引用 0 悬空，子条卷序 0 不符，`_pack.js --check` 87 文件／越界 0／红线 0。`index.html` 未动（167,880 B）。

**第二十八轮 · 题花居中（2026-12-06）**

作者指：移动端顶部的题花不居中。

- **成因**　`header` 是 `text-align:center`，`.moon` 只有 `letter-spacing:.4em`。字距在最后一个字符之后也留一份，居中时这段空档算进行宽，可见墨迹便左偏半个字距。20px 字号下是 4px。
- **为何 `h1` 正**　`h1` 与 `h1 .h-en` 都补了 `text-indent`，值等于字距，正好抵掉尾部空档。题花漏了这一句。
- **改法**　`.moon` 补 `text-indent:.4em`，与 `h1` 同法。只改一处，不动字号、字距与结构。
- 字节 167,880 → 167,897。文档中现况值已同步；`CHANGELOG` 第二十六轮与 `DOC-AUDIT` 第三十五条记的是当时值，不动。

**第二十九轮 · 按互动应用规范适配与打包（2026-12-06）**

作者取小米浏览器互动应用开发规范（developer-skill v1.6）校验本作，按清单修复并出发布包。

- **校验**　入口、路径、禁止文件、外部依赖四项本就合规：`index.html` 在根，无绝对路径与 `../`，无符号链接，无重名与大小写冲突，无外链、无 `fetch`、无统计与登录。包体 86 件、1.74 MB（解压），远低于 300 件与 50 MB。
- **补的两处**　① `viewport` 补 `viewport-fit=cover`，`env(safe-area-inset-*)` 才生效。② 加 `--host-top-safe` 与 `--safe-bottom` 两个变量，值取 `calc(clamp(64px,16.5vw,76px) + env(safe-area-inset-top,0px))`，`>760px` 归零。
- **让位三处**　页头 `padding-top` 改 `max(64px,var(--host-top-safe))`（手机断点同法，44px 那档同）；遮罩内边距改 `max(24px,…) 24px max(20px,var(--safe-bottom))`，专供宿主返回键热区；正文底部加 `--safe-bottom`。宿主按钮压住的正是页头题花与弹层关闭键。
- **两张弹层的高度**　`max-height:88vh` 改 `min(88vh,100%)`，读法层 `height:88vh` 改 `min(88vh,100%)`，手机档同。遮罩加了顶部内边距之后，写死 `vh` 会顶出可视区，改成按容器百分比取小值。
- **不动者**　背景与 `.stars` 本就从 `inset:0` 通顶，不做 `body` 外边距，故无断层；无 `@keyframes`，无音频，无拖动手势，故「页面不可见暂停动画」与 `touch-action:none` 两项不适用；竖屏作品，不引 `landscape-shim.js`。
- **产物**　`app-release.zip`：86 件，1,537,638 字节，根目录即入口，去 `.nojekyll` 与点文件。
- **内容一层**　规范 1.3 要求抽签类作品标明娱乐用途。页脚原只写「不作预测之用」，补作「仅供娱乐与阅读，不作预测、诊断或投资依据」，英文同改。结果库三百五十四句已扫，无治病、转运、发财、诅咒一类承诺或恐吓用语。
- 字节 167,897 → 168,466。文档现况值同步。

---

## 数字看变化

| 项 | 起点 | 现在 |
|---|---|---|
| 合参组数 | 54 | 39 |
| 母题数 | 24（含 4 个未落组） | 21 |
| 强度分级 | 稳、中 两档 | 撤除 |
| 中英覆盖 | 正文为主 | 正文、断法、表头、导航、提示、分享图 |
| 英译来源 | 通行译本措辞 | 自撰 448 条，自译 64 卦名，自撰 15 术语 |
| 英文注脚对比度 | 不透明 3.60:1，最暗档 1.94:1 | 4.87:1，2.71:1 |
| 已知 bug | — | 二十五轮内修四起：`.bar` 类名撞车、调亮脚本漏括号、牌图黑边、`SH_T.g` 行推进量 |
| 检查脚本 | 无 | 五套（`_run.js`、`_audit.js`、`_chkinline.js`、`_contrast.js`、`_test_dtlshare.js`），另有逼抽 |
| 内容核查 | 未做 | 结构层 0 错。术语双轨与撞词已修，仅剩句式模板化，属观感 |
| 发布方式 | — | `_pack.js` 白名单 87 文件 1.74 MB，Actions 只发 `_dist/` |
| 详情存图 | 无 | 打印存 PDF。一张牌一页，一卦一页 |
| 分享图内容 | 书、签、日期 | 书、**所问**、签、日期，自成一条记录 |
| 公开风险 | 旧译与来源材料在仓库内可下载 | 已排除，产物红线校验 0 命中 |
