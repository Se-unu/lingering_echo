# 月山 · 遗响

> 一个 `index.html`，四份数据，双击即开。不联网，不留记录，不作预测。

## 卷一、这是什么

三部分，各管一层。

- **塔罗**　七十八张，伟特体系。每张按「画面 · 象征 · 正位／逆位」三层记录，正逆各成一段。
- **易经**　六十四卦，每卦六爻。卦辞、爻辞、今译并列，英译另起一行。
- **答案之书**　三本。塔罗给一句自撰的判断，易经引原典一句，合参把两条并置、再压一句「断」。

两路用法，互不依赖。一路当手册读，读牌读卦；一路当日签抽，所出的一签可点开看全文。所问只作记录，不参与抽取：结果由随机数定，与所问无关。

## 卷二、怎么开

不需要安装，不需要构建，不需要起服务。

```bash
# 直接双击 index.html 即可
# 或在目录内起静态服务
npx serve .
python -m http.server 8080
```

页面是单文件：样式与脚本内联在 `index.html`，数据分四份挂 `window`，牌图为本地 `img/*.jpg`。断网可用。

在线版本：<https://se-unu.github.io/lingering_echo/>

## 卷三、目录

```
index.html                2398 行，168,466 B。样式 602 行，脚本 1550 行
data.js                   七十八张牌，十一字段
data-yijing.js            六十四卦，十六字段
data-oracle.js            一百五十六条答案句
notes.js                  一百四十二个意象槽，全空
img/                      七十八张牌图，另两张图章母图
favicon.png               64
apple-touch-icon.png      180
_pack.js                  发布打包：白名单八十七个文件
_run.js                   交互回归
docs/                     十二份文档
_sources/                 底稿、脚本与英译源文件（不进产物）
.github/workflows/pages.yml  先跑检查，再发 _dist/
LICENSE
```

## 卷四、文档

| 文档 | 内容 | 什么时候读 |
|---|---|---|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | 形态与代价、三层、脚本十四区、数据流、渲染约定 | 想知道为什么是单文件 |
| [docs/DATA.md](docs/DATA.md) | 四份数据的字段、条数、取值规则、断法与概率 | 改数据前 |
| [docs/DECISIONS.md](docs/DECISIONS.md) | 十二项决策：背景、选定、代价、何时推翻 | 想推翻某个约定 |
| [docs/HIGHLIGHTS.md](docs/HIGHLIGHTS.md) | 九件做对的事，附做法 | 想抄办法 |
| [docs/TESTING.md](docs/TESTING.md) | 五套检查各管什么、怎么跑、测不到什么 | 改完代码 |
| [docs/INCIDENTS.md](docs/INCIDENTS.md) | 十三起事故：现象、成因、修法、留下的防线 | 别重犯 |
| [docs/MAINTENANCE.md](docs/MAINTENANCE.md) | 常见改动、发布前清单、故障速查 | 日常维护 |
| [docs/CHANGELOG.md](docs/CHANGELOG.md) | 二十六轮变更摘要 | 想知道改过什么 |
| [docs/OPEN-ITEMS.md](docs/OPEN-ITEMS.md) | 该做的、已知限制、留白、英译 | 接手前 |
| [docs/DOC-AUDIT.md](docs/DOC-AUDIT.md) | 文档核查：断言、实测、处理 | 改文档前后 |
| [docs/AUDIT-HTML.md](docs/AUDIT-HTML.md) | 页面核查：规范、可访问性、死代码、只报不改 | 改页面前后 |
| [docs/CONTENT-AUDIT.md](docs/CONTENT-AUDIT.md) | 内容核查：完整、标点、术语、句式、中英对应 | 改文案前后 |

底稿在 `_sources/`：`校对清单.md`（逐轮台账。自有编号第一至第二十六轮，自第十七轮起比 `docs/CHANGELOG.md` 恒少一轮，引述以事件为准）、`页面元素与技术要素总览.md`（类名、id、函数逐项对照）、`母题库-中西对照.md`（二十一母题、三十九组）、`en-1-16.json` 等四份英译源文件，与 `_patch-en.js` / `_patch-pairs-en.js` / `_patch-hex-en.js` 三个补丁。

## 卷五、当前状态

- **内容**　塔罗 78、易经 64、答案 156、合参 39，全部完成并交叉核对。
- **语言**　中文为主，英文小字在下。覆盖正文、断法、表头、提示与分享图。只「问：」一行用户原话不译。英译四百四十八条、卦名六十四、术语十五条，皆自撰。
- **检查**　`_run.js`、`_sources/_audit.js`、`_sources/_chkinline.js`、`_sources/_test_dtlshare.js` 全过。三本分享图皆 1080×1440，合参三十九组逐组存图亦然。
- **无障碍**　五个弹层有 `role="dialog" aria-modal` 与焦点圈闭；`.tabs` 有 `tablist` 与 `aria-selected`；结果区与提示条有 `aria-live`；另有 `prefers-reduced-motion` 分支、输入六十字上限、`<noscript>` 兜底。详情弹层可「打印」存图，一牌一卦各一页。
- **记录**　不做。抽签页的分享图自带所问、所抽与日期，存下来就是一条记录。全站无 `localStorage`、无 cookie、无 `fetch`。
- **发布**　已推至 `github.com/Se-unu/lingering_echo`。发布只走 `_pack.js` 白名单：八十七个文件，1.74 MB，白名单之外的路径与旧措辞一律不进产物。

## 卷六、许可

- **代码**　`index.html` 内的样式与脚本、`_pack.js`、`_run.js`、`_sources/*.js|py`，按 **MIT**。全文见 [LICENSE](LICENSE)。
- **文字**　牌义、答案句、今译、英译、文档，按 **CC BY-NC-SA 4.0**。可转载、可改，须署名「月山 · 遗响」，须以相同方式共享，不得商用。
- **牌图**　`img/*.jpg` 七十八张，Rider-Waite 塔罗，1909 年初版画风，原作已入公有领域。
- **卦辞、爻辞**　先秦典籍，公版。今译自撰。

## 卷七、体例

文档与页面用同一种中文：短句，句号收；项名与释义以全角空格相隔；术语、书名、引文入「」；「或」写作 ／，「与」写作 ·。数量在叙述中用中文数字（七十八张、三十九组），技术度量用阿拉伯（2398 行、168,466 B、1080×1440）。

页面里的文案，与其解释，取同一口气。文档不另立一套腔调。

一级分节一律以「卷」计：卷一、卷二，直到卷十以后。事故另计「起」，改动另计「轮」，版本演进另计「阶段」。互相引用时写「卷第几」，指事故写「第几起」，不混用。子条作「一·1」「一·2」，前一字取所属卷序。
