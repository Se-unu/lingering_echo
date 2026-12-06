# 维护

> 按「想改什么」查。每条给位置、改完跑什么、易漏在哪。

## 卷一、常见改动

### 一·1　改一句文案

| 文案在哪 | 位置 |
|---|---|
| 说明弹窗四段 | `index.html` 的 `#introSheet` 内（`.in-p`／`.in-list`／`.in-table`） |
| 三本运行逻辑 | `#howto-tarot`／`#howto-yijing`／`#howto-pair` 里的 `ol > li` |
| 读法、读卦 | JS 里的 `GUIDE`／`GUIDE_HEX` 常量 |
| 提示条 | `notice(msg, en)` 的六个调用点：存图失败、打印失败、无此记录、打开失败、输入超长两处 |
| 答案区小注 | `drawYijing()` 里的 `rule`／`ruleEn`，与 `POS_RULE` |

**中英成对是硬规矩。** 中文写了，下面须有一行英文（`.in-en`／`.hc-en`／`<i>`／`.toast-en`）。改完跑 `_sources/_audit.js`。

### 一·2　改一张牌的牌义

`data.js`，按 `id` 定位（`major-0` 起；`wands-1` 至 `wands-10`，宫廷用 `-p`／`-n`／`-q`／`-k`）。改 `up`／`rev`，同步 `upEn`／`revEn`。

**勿动 `poem`。** 早期草稿，不渲染。

改完跑 `node --check data.js` 与 `_audit.js`，后者查第二人称、重复、两句结构。

### 一·3　改一条答案句

`data-oracle.js`，同 `id`，改 `up`／`upEn`／`rev`／`revEn`。

答案句是「一句独立判断」，**不可抄牌义**，`_audit.js` 会报「与牌义句重合」。须两句，以句号收。

若此句被合参引用（`PAIRS` 第四列），须**逐字同步**，否则 `_audit.js` 报不一致。

### 一·4　改卦辞、爻辞、今译

`data-yijing.js`。

| 字段 | 注意 |
|---|---|
| `text`／`textEn`／`textRead` | 卦辞三联，`textRead` 是今译 |
| `yao[6]`／`yaoEn[6]`／`yaoRead[6]` | 六爻，自初至上。不可混入爻名，「初九：」不写入字符串 |
| `read` | 全卦读解一段，当前不渲染，留档 |

改爻辞后，若被合参引用（`PAIRS` 第五列），同样逐字同步。

**英文是两处。** `data-yijing.js` 的 `textEn`／`yaoEn`，与 `PAIRS` 第八列（合参卡片上的易经句英译）。第八列不引变量，是硬写字面。改完中文须同步，否则同一爻辞在卦页与卡片上会成两套英文。`_patch-pairs-en.js` 即按第五列反查回填的样板。

### 一·5　改合参某一组

三处同改，缺一即断。

1. `PAIRS` 该行，十列：族、母题、小格、塔罗句、易经句、依据、强度、小格英、易经英、依据英。
2. `CUT` 里以「小格」为键的断语 `[中, 英]`。
3. 若小格改名，`CUT` 的键同改。`_audit.js` 查键数。

**判准两条不可破。** 处置同类，阶段相同。只满足一条的配对，宁可不要。

### 一·6　改断法

`drawYijing()` 里 `n` 的八个分支。改完须以逼抽验（`TESTING.md` 卷四），否则漏测。

`POS_RULE` 是爻位断语六条，中英二元组，只在 `n === 1` 时用。

### 一·7　改中英对照

同一句话通常有三处英文。

| 载体 | 位置 | 样式 |
|---|---|---|
| 网页 | `.xxx-en`／`<i>`／`<span>` | 小一号，降透明度，单独成行 |
| 分享图 | `body` 项的 `en` 字段 | `label` 走 `labelEn`，`meta` 走 `metaEn` |
| `og.png` | `_og.ps1` 里的 `Draw-Tracked` 行 | 手改，改完重跑 |

只改网页、不改分享图，是最常见的漏。

## 卷二、重出图片

```bash
# 社交预览图 1200×630（改 _og.ps1 文案后）
powershell -File _og.ps1          # 在 tarot/ 下执行，输出 og.png

# 图标三件：favicon 64 圆裁、apple-touch 180、mark-256
powershell -File _mkicon.ps1      # 母图路径写在脚本第一行
```

`_og.ps1` 排字用 `Draw-Tracked`，逐字加字距。**标题串不可留空格**：空格加字距是双重间距，两字会裂开。

## 卷三、发布前清单

- [ ] `node _run.js`　末行作 `逐组扫：39 组 | 答句缺断 0 | 存图缺断 0 | 竖图非 3:4 无`
- [ ] `node _sources/_audit.js`　全部「无 / 正确 / 齐备」
- [ ] `node _sources/_chkinline.js`　`语法错误 0`，`残缺 rgba 字符串: 无`
- [ ] `node _sources/_test_dtlshare.js`　十二条打印断言全通过
- [ ] `node _pack.js`　`87 个文件`，`路径越界 0`，`红线文本 0`。只许一处出处标注提示
- [ ] 产物只取 `_dist/`。**不整目录上传，不选 Deploy from a branch**。同目录里有旧英译与源译本
- [ ] 浏览器里点一遍：三标签、筛选、搜索、点牌、点卦、抽三本、存图
- [ ] 手机宽度（≤640px）看一遍：牌网格三列、卦网格三列、列举一列（桌面两列）、弹层单栏
- [ ] `<title>`／`description`／`og:title`／`og:image` 四处一致
- [ ] `og:image` 与 `twitter:image` 换绝对地址。现为相对 `og.png`
- [ ] 标签页图标显示正常，非空白、非默认地球
- [ ] 详情弹层「打 印」实机试一次。按钮与 Ctrl+P 两条路径，各自确认无多余框线
- [x] 英译：四百四十八条全改自撰（2026-12-06，见 `OPEN-ITEMS.md` 卷五）
- [x] 发布隔离：白名单、产物红线、`.gitignore` 规则（2026-12-06，见 `OPEN-ITEMS.md` 卷一）
- [x] 无障碍四项：dialog 语义与焦点捕获、`tablist`、`aria-live`、`prefers-reduced-motion`（第二十四轮）

## 卷四、故障速查

| 现象 | 先看哪 |
|---|---|
| 整页白屏，控制台 `Unexpected token '<'` | 模板字符串漏了反引号，或留下裸标签。`INCIDENTS.md` 第三起 |
| 某元素粘在页顶，滚不走 | 类名撞了 `.bar`，那是吸顶栏专用。`INCIDENTS.md` 第一起 |
| 存图弹层出来，图是空的 | 控制台报 `xxx is not defined`，多半删常量时漏了 `drawPair`／`drawShare` 里的引用。`INCIDENTS.md` 第二起 |
| 分享图比率不是 3:4 | 内容太长，`drawShare` 加高了画布。压页头间距，或删一行英文 |
| 卡片上少一块「断」 | `CUT` 缺键，或键名与 `PAIRS` 小格不一致 |
| 卦页点开是空的 | `showHex` 找不到卦名。查 `data-hex` 是否带「卦」字，`hexKey()` 能否解析 |
| 提示条只有中文 | `notice()` 第二参未传 |
| 英文比中文大，或挤在一起 | 少了 `.xxx-en` 那类小字样式，或分享图 `en` 用了错的 `k` |
| 分享图某档颜色像用了上一行 | `SH_T` 里某条 `rgba(...)` 括号被改坏。`fillStyle` 收到非法值不报错，静默沿用旧色。跑 `_chkinline.js`，直接列出残缺串。`INCIDENTS.md` 第十三起 |
| 英文小字糊在深底上读不出 | 先跑 `_contrast.js` 看是哪一档。改 `--text-3` 影响全站，改单档 `opacity` 只影响一处 |

## 卷五、不该动的地方

| 勿动 | 原因 |
|---|---|
| `data*.js` 里的 `poem` | 早期草稿，不渲染。删了不影响页面，但丢历史 |
| `PAIRS` 第七列 | 强度字段，旧分级残留，全为「稳」，留作存档 |
| `.bar` 这个类名 | 吸顶栏专用，任何「条纹」元素都别用 |
| 分享图的 `FOOT = 132` | 正文下缘硬线。改了会把字压进页脚 |
| `SH_T` 的字阶倍率 | 一套阶梯通吃三本书。单本调大，跨书即不一致 |
