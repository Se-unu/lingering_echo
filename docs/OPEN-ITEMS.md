# 未决与留白

> 四类：发布阻塞（不解不能公开）、该做的（有收益，未做）、已知限制（接受，不修）、留白（有意不填）。

## 卷一、该做的

### 一·1　`og:image` 改绝对地址（一行）

现为相对路径 `og.png`。多数抓取器能解析，按 OG 规范则应为绝对 URL。拿到域名后：

```html
<meta property="og:image" content="https://你的域名/tarot/og.png">
<meta name="twitter:image" content="https://你的域名/tarot/og.png">
```

head 里已有注释标记。

### 一·2　无障碍（✅ 第二十四轮已做）

- 弹层语义　五个遮罩加 `role="dialog" aria-modal="true" aria-label`，补两处缺的 `aria-label="关闭"`。开层记 `document.activeElement`，焦点移入关闭钮，Tab 与 Shift+Tab 在层内循环，关层还原。`focusTrap` 以 `WeakSet` 防重复绑。
- 标签语义　`.tabs` 加 `role="tablist"`，三个 `.tab` 加 `role="tab" aria-selected aria-controls id`。切页时同步翻转 `aria-selected`。
- 朗读播报　`#answer` 加 `aria-live="polite" aria-atomic="true"`。toast 加 `role="status" aria-live="polite"`。
- 减弱动效　`@media (prefers-reduced-motion: reduce)` 关全站 transition 与 animation，强制 `scroll-behavior:auto`。

### 一·3　健壮性（✅ 第二十四轮已做）

- 输入上限　三个 `contenteditable`（`q`／`qy`／`question`）在 `input` 与 `paste` 两路截到六十字，超出以 `notice()` 提示。
- 无脚本兜底　`<body>` 顶部加中英提示。

### 一·4　界面三项（✅ 第二十五轮已做）

- 手机全量列举改一行一个　`@media(max-width:640px)` 内 `.olist` 由 `repeat(2,1fr)` 改 `1fr`。两列时每卡不足 160px，长句挤成高塔，单列按行读。1024px 断点仍两列。
- 牌与卦详情可存图，走浏览器打印　弹层底部加「打 印 / Print · PDF」。不手排 canvas：加 `@media print`，按按钮时给 `body` 挂 `printing`（用完即摘），只留当前 `#sheet`，放开限高与溢出让长内容自然分页，`print-color-adjust:exact` 保住深底金字。`zoom:.9` 使一张牌落进一页。用户自按 Ctrl+P 不受影响。
- 分享图补所问　`doDraw` 把问题塞进 `share.q`，`drawShare` 在书名与结果之间排「问 · QUESTION」与问句。图即自成记录：问、签、日期三段齐。三本仍守 1080×1440。
- 「记录」明确不做　不写 localStorage，不做历史列表。留痕走上面两条现成的路。

### 一·5　备份归档

散落 `.before_*`／`.bak`／`*.backup.js` 共 **36 个**：站点根 18 个（十七个 `.before_*`、一个 `.bak`），`_sources/` 18 个（十六个 `.before_*`，另两个 `*.backup.js`）。

```
根目录（18）
index.html.before_39 / .before_audit / .before_pairs_en_20261206
           .before_html_audit_20261206 / .before_enbright_20261206
           .before_enbright2_20261206 / .before_hui_20261206   （7）
data.js.before_keyen / .before_symen / .before_upen            （3）
data-yijing.js.before_en / .before_note / .before_texten
             .before_hexen_20261206 / .before_hui_20261206     （5）
data-oracle.js.before_unify / .before_upen / .bak              （3）

_sources/（18）
data-yijing.before_jinyi / _9_16 / _17_32 / _33_48 / _49_64    （5）
data-yijing.before_yaoread / .before_yaoread2                  （2）
data.before_v2 / .before_shiyi / .before_shiyi2_major
     .before_pic_major / .before_pic_minor
     .before_sym_rewrite / .before_sym_objective / .before_objective（8）
母题库-中西对照.md.before_v4                                    （1）
data.backup.js / data-yijing.backup.js                          （2）
```

三十三份 `.before_*` 与一份 `.bak` 在忽略之列。只 `data.backup.js`、`data-yijing.backup.js` 两份漏网，后缀不落任何现行规则，要一并不入库，还须补一行 `*.backup.js`。

须留者二：`data-yijing.js.before_note`（改版前的完整回滚点，只留本地）、`index.html.before_enbright_20261206`（调亮前一版，观感若过头可覆盖回去）。纳入 git 之后，其余不必手工保留：`git log` 即全量历史，回滚改作 `git checkout <sha> -- <file>`。

### 一·6　建版本库（仓库已建，未推。**最低优先级**）

远端 `github.com/Se-unu/lingering_echo`，公开，当前为空。本地已备 `.gitignore`（排部署产物与本地底稿）与 `pages.yml`，剩首次推送。

> **2026-12-06 决定暂缓**　先清空卷一、核一遍文档，再回来推。理由：一推即公开，改动中的半成品与遗漏都会留痕；版本库的最大价值是可回滚，留到内容定稿再取不迟。

```bash
cd tarot
git init
git add -A
git status --short          # 先看一眼：不该出现部署产物与回滚快照
git commit -m "init: 月山·遗响 静态站点"
git branch -M main
git remote add origin git@github.com:Se-unu/lingering_echo.git
git push -u origin main
```

`git status` 那一步不可跳。`.gitignore` 生效与否，只看这一眼。推完去 **Settings → Pages → Source** 选 **GitHub Actions**，再跑一次 workflow。

### 一·7　全量列举的阅读宽度（可选）

两列后每卡约 516px，塔罗那类一两句的短卡偏空。若要收：

```css
max-width:900px; margin-left:auto; margin-right:auto;
```

卡宽落到约 446px。此属审美，作者未定。

## 卷二、已知限制（接受，不修）

| 限制 | 影响 | 何以接受 |
|---|---|---|
| 单文件 2398 行 | 改样式与改逻辑要在同文件里跳 | 内容是主体，交互少。拆模块的收益低于风险 |
| 首屏解析全部数据（约 424 KB） | 首次打开略慢 | 无网络请求，无图片懒加载问题。本地打开瞬间完成 |
| 无路由 | 某一卦无法作为链接分享 | 站内跳转靠弹层。要深链须加 `hashchange` |
| 英译 | 四百四十八条 | **全自撰**。2026-12-06 由中文重译，见卷五 |
| 无 SSR，无预渲染 | 社交平台抓不到正文 | 只做 OG 卡片，够用 |
| 手机端列举单列 | 页面变长 | 两列时每栏不足 160px，长句挤成高塔。按行读更稳 |

## 卷三、留白（有意不填）

### 意象笔记一百四十二槽

`notes.js` 全空。`noteHTML()` 读到空数组即不渲染整块。作者把这些内容另发小红书，不入站点。

将来若要填，先做两件：给 `noteHTML()` 加英文通道（`[中, 英]` 二元组，写法同 `POS_RULE`）；确认这批内容与站内牌义不重复。

### 「问：」一行不译

答案区回显的是用户原话。加英文标签反而多余。此是全站唯一中文无对照处。

### `poem` 字段

`data.js` 七十八首、`data-yijing.js` 六十四段，皆早期草稿。保留不渲染。删了不影响页面，留着是历史。

## 卷四、若要做大，先想清三件

1. **合参能不能再长**　三十九组是「两句互证」的极限。要扩，先放宽判准并标出主证与旁证，否则每加一组都在稀释可信度。
2. **要不要做「记录」**　**已定：不做（2026-12-06）**。抽过的签、写过的问一律不留，不碰 `localStorage`。「不联网、不留记录」是全站立场，继续守。留痕走两条现成的路：存分享图（自带牌卦合参、所问、日期，见图即记录），或把详情页打成 PDF。
3. **英文要不要重写**　**已做完**。四百四十八条全自撰，见卷五。

## 卷五、英译：全部自撰

四百四十八条（`textEn` 六十四、`yaoEn` 三百八十四）、六十四卦名、十五条占辞词条，皆自撰，不取他本译注。中文侧一字未动。

- **句式**　短句，逗号或分号连缀，主语常省。判词用 `gain in …`、`no fault`、`it is good / ill`、`there will be …`。
- **体量**　四万二千三百六十九字符、约七千二百词，改后三万一千二百八十三字符、约五千七百五十九词。自撰偏紧，一句一义。
- **容错**　补丁只改 `textEn` 与 `yaoEn` 两处；跑完以 `vm` 双载逐字段比对，其余字段逐字未动。
- **同一爻辞不出两套**　`PAIRS` 第八列与 `USE_YAO` 的英文独立成文，另由 `_sources/_patch-pairs-en.js` 按第五列中文回填，三十九组全中。
- **仍用通行写法者**　只爻位名（`Nine at the beginning` 一类）。那是对爻的结构描述，非译文。
