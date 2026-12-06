# 文档核查

> 2026-12-06 对工程文档与两份 `_sources/` 底稿做的逐条复核。办法：把文档里每个数字、类名、id、函数名、交叉引用当作断言，回代码与数据里验一遍。不符即改，改完记在这里。
>
> 此篇只管文档。页面本身的核查（结构规范、可访问性、死代码、注入面）另见 `AUDIT-HTML.md`。
>
> 此篇的用处不是交差，是留下**哪些句子曾经是错的**。同样的错法，下次还会犯。

## 卷一、怎么核

```bash
cd tarot

# 数字类：行数、字节、条数
wc -l README.md docs/*.md index.html data*.js notes.js
du -b index.html data*.js notes.js | tail -1

# 结构类：CSS 与 JS 行数、分区、具名函数、SH_T
node _sources/_docprobe.js

# 数据类：条数、字段集、空值
node _sources/_dataprobe.js

# 标识符类：文档提到的每个 class、id 是否还在
for k in openGuide openHexGuide guideBody pc-open data-kind; do grep -c -- "$k" index.html; done

# 交叉引用类：文档互相指向的编号是否对
grep -n "^## " docs/INCIDENTS.md
grep -n "^## " docs/DECISIONS.md
```

## 卷二、第一次核查（第一条至第三十四条）

| # | 文档 | 原断言 | 实测 | 处理 |
|---|---|---|---|---|
| 1 | README | 校对清单 16 轮、1020 行 | 1045 行，记到第十九轮 | 改数。README 不再写轮数 |
| 2 | README | CHANGELOG「16 轮」 | 18 轮 | 改 |
| 3 | README | INCIDENTS「10 起」 | 12 条 | 改 |
| 4 | ARCHITECTURE | 脚本 1444 行 | 1445 行 | 改 |
| 5 | ARCHITECTURE | 「全站共 5 处 `innerHTML` 写入点」 | 24 处赋值，14 个写入表达式 | 删计数，改述「集中在少数容器，整块换内容」 |
| 6 | ARCHITECTURE | 迁移路径「`DECISIONS.md` 第十二条」 | 在第一条 | 改 |
| 7 | ARCHITECTURE | 最长函数是 `paintHex` 与 `drawShare` | `openGuide` 129、`openHexGuide` 98、`drawShare` 90、`drawYijing` 85 | 改述，附实测行数 |
| 8 | ARCHITECTURE | 站名字号坑「`INCIDENTS.md` 第九起」 | 第九起是 toast 断言，第八起才是 `og.png` | 改 |
| 9 | DATA | `data-yijing.js` 120 KB | 109 KB | 改 |
| 10 | DATA | `num` 仅大牌有 | 每张皆有。小牌为中文数字，宫廷为侍从、骑士、王后、国王 | 改 |
| 11 | DATA | `read`「全卦读解一段」 | 渲染路径里没有读 `h.read` | 补「当前不渲染」 |
| 12 | DATA | `PAIRS` 示例第八列 | 引的是旧译本措辞 | 换现行 `yaoEn` |
| 13 | DATA | 第八列备注「—」 | 须与 `textEn`／`yaoEn` 逐字一致 | 补规则 |
| 14 | HIGHLIGHTS | 156 KB 加 271 KB 约 430 KB | 156 KB 加 261 KB 约 417 KB | 改 |
| 15 | OPEN-ITEMS | 备份「`data-yijing.js.before_*` 九个」 | 实际三个。全站备份共十三个 | 逐项列出，标出唯一必需的回滚点 |
| 16 | OPEN-ITEMS | 「这批改动有 16 轮」 | 18 轮 | 改 |
| 17 | OPEN-ITEMS | 首屏「约 430 KB」 | 418 KB | 改 |
| 18 | OPEN-ITEMS | 卷六体量 42,369 字符，未标时态 | 那是改版前的数 | 加「改版前」 |
| 19 | MAINTENANCE | 改爻辞只提 `data-yijing.js` | `PAIRS` 第八列另有一份英文，不引变量 | 补「英文是两处」 |
| 20 | MAINTENANCE | `read`「全卦读解一段」 | 不渲染 | 补 |
| 21 | 总览 | 读法按钮 `id="openNum"`／`openRank` | 实为 `openGuide`／`openHexGuide` | 改 |
| 22 | 总览 | 说明弹层四段「这是什么／从哪开始…」 | 第二段是「用法」 | 改 |
| 23 | 总览 | 合参网格「桌面 2 列／手机 1 列」 | 当时三本一律两列 | 改 |
| 24 | 总览 | `.bar` 底色 .96／.93 | 渐变 .97／.93 | 改 |
| 25 | 总览 | 读法弹层用 `.g-sub`／`.g-num`／`.g-rank` | 三组类名皆已不存在 | 按 `openGuide()` 重写整节 |
| 26 | 总览 | 塔罗 `key`「2 至 4 个」 | 固定 3 个 | 改 |
| 27 | 总览 | `textEn`／`yaoEn` 标作他人译本 | 2026-12-06 已改自撰 | 改 |
| 28 | 总览 | 断法「七条」 | 八种分支 | 改 |
| 29 | 总览 | `_sources` 54 个 `.py` | 55 个 `.py`，24 个 `.js` | 改，并列出英译补丁 |
| 30 | 总览 | 校对清单「22 节」 | 当时记到 18 轮 | 改 |
| 31 | 总览 | 源译本解析脚本，未标状态 | 译文已撤，脚本仅留档 | 标「已停用」 |
| 32 | INCIDENTS | 抬头「十起」 | 12 条 | 改 |
| 33 | README、HIGHLIGHTS | 「四张分享图」 | `_run.js` 只画三本 | 改「三本」，合参三十九组逐组另计 |
| 34 | HIGHLIGHTS | 正文「塔罗 2 行／易经 8 行／合参 10 行」 | `_run.js` 报的是 10／15／19（含页头页脚），口径不同 | 删具体行数，只留相对描述 |

## 卷三、第二次核查（第三十五条至第五十五条）

第二十一至二十五轮之后，代码又长了 140 行，多了两套检查，改了一处响应式分支。文档里的数字与描述随之整批过期。**这是同一类错的第二次发作**：数字是快照，代码一直在动。

| # | 文档 | 原断言 | 实测 | 处理 |
|---|---|---|---|---|
| 35 | README、DECISIONS、AUDIT-HTML | `index.html` 2258 行 | 2398 行，167,880 B | 改。AUDIT-HTML 保留当时快照，另加现况前言 |
| 36 | README、TESTING | 「四套检查」，跑完约四秒 | 五套，约五秒 | 改，命令块补第三条 |
| 37 | README、CHANGELOG 抬头 | 「23 轮」「第 1–17 轮」 | 25 轮 | 改 |
| 38 | README、HIGHLIGHTS、TESTING | 打包 1.74 MB／418 KB／417 KB | 87 文件，1.74 MB，文本 424 KB，gzip 156 KB | 统一成一套数 |
| 39 | ARCHITECTURE | CSS 567 行，JS 1455 行／13 区，45 个具名函数，`SH_T` 13 档 | 602 行，1550 行／14 区，50 个，15 档 | 改。新增焦点管理与详情打印两行 |
| 40 | ARCHITECTURE、总览 | `SH_T` 的 `g` 是段后距 | 是**行推进量**，单行块整高即 `g` | 改述。这是踩过的坑 |
| 41 | DATA | `sym` 固定 8 项，`poem` 固定 4 项，`data-yijing.js` 109 KB | 4 至 8 项，3 至 4 项，108 KB | 改 |
| 42 | DATA、总览 | 卦名英文示例「Qian · The Creative」 | `Qian · Heaven` | 改三处 |
| 43 | MAINTENANCE | `notice()` 四个调用点 | 六个 | 改 |
| 44 | MAINTENANCE | 手机清单「列举 2 列」 | 640px 以下已改一列 | 改，另补「打印实机试一次」 |
| 45 | MAINTENANCE | 无障碍四项标「未做」 | 第二十四轮已做 | 勾上 |
| 46 | AUDIT-HTML | 「54 个 id」「`!important` 仅 `.hidden` 一处」 | 58 个 id；28 处，27 在 `@media print` | 改，说明打印块为何必须 `!important` |
| 47 | AUDIT-HTML | 弹层底按 `--panel #14111d` 算，4.58 与 4.06 | `--panel` 引用 0 次。真底是 `.sheet` 的渐变 | 改：4.87、4.48（顶）、4.80（底）；`.yaoen` 4.27、3.98、4.22 |
| 48 | DECISIONS 卷九 | 「全量列举统一两列」 | 桌面两列，640px 以下一列 | 改成两段决策，各留代价 |
| 49 | OPEN-ITEMS | 已知限制「手机端合参卡片两列」 | 已改单列 | 改 |
| 50 | 总览 | `GUIDE` 只写 `numbers` 与 `ranks` | 实为七键 | 补全 |
| 51 | 总览 | `_sources`「24 个 `.js`」 | 35 个，含 15 个备份 | 改，另点出检查脚本 |
| 52 | 总览 | `.olist`「三本一律一行两个」，三处 | 640px 以下一列 | 逐处改 |
| 53 | 总览 | 校对清单「现 18 轮」 | 自有编号，至第二十六轮 | 改，写明与 CHANGELOG 的映射 |
| 54 | 总览 | 「未做：弹层 `role`、焦点捕获、`tablist`」 | 皆已做 | 换作已做条目，补 `<noscript>`、`capLen`、`printDetail`、`@media print`、`qLabel` 与 `qText` |
| 55 | 总览 卷八 | `--panel`「面板」、`--line-strong`「强描边」、`--purple`「紫色点缀」 | 三者 `var()` 引用皆 0 | 标出「定义了无人引用」。`--panel` 另附「不可当弹层底算对比度」 |

**第二轮唯一新增的实质结论**，不只是改字：弹层渐变最亮处 `#171321` 上，主弱文字只 **4.48:1**，差 0.02 到 AA。补法写在 `AUDIT-HTML.md` 卷一第七条末（渐变起点压到 `#16121f` 即 4.52）。动不动是审美判断，故不作默认修改。

## 卷四、第三次核查（重写后三处数字）

全文重写后复跑一遍，把新写下的每个数字再验一遍。查出三处，皆已改。

| # | 文档 | 原断言 | 实测 | 处理 |
|---|---|---|---|---|
| 56 | `OPEN-ITEMS.md` 卷一点五 | 备份「共 29 个」 | 36 个：站点根 18，`_sources/` 18（三十三 `.before_*`、一 `.bak`、两 `*.backup.js`） | 改，逐份列名 |
| 57 | `OPEN-ITEMS.md` 卷一点五、`总览` 卷六、`CHANGELOG` 第二十一轮 | 「其中四个含旧英译」 | 六份。判据取旧译特征串 `It furthers one to` 与 `The Creative` 一族，现行四份数据文件命中 0 | 改，三处同步，另在 CHANGELOG 记一笔更正 |
| 58 | `OPEN-ITEMS.md` 卷一点五 | 备份「已在 `.gitignore` 排除」 | `*.before_*` 与 `*.bak` 覆盖三十四份，`data.backup.js` 与 `data-yijing.backup.js` 两份漏网，旧译命中 0 | 改，写明要补一行 `*.backup.js` |

留一句：数备份不可凭目录列表目测。`find` 带四种后缀一次数完，再用特征串分清哪些真含旧译。

## 卷五、顺带揪出的两处内容问题（非文档）

此二条不在文档里。是核对「四百四十八条都已改」时顺手 `grep` 出来的。

1. `index.html` 的 `PAIRS` 第八列（三十九条易经英译）与 `USE_YAO` 坤卦 `en`，仍是旧译本措辞。它们不引 `data-yijing.js`，是硬写的字面。
   → `_sources/_patch-pairs-en.js` 按第五列中文反查卦名与爻位，回填 `yaoEn`／`textEn`。三十九组全中，其余九列逐字未动。
2. 读卦弹层占辞词条 `无咎 = "No blame"`，与正文的 `no fault` 不同。
   → 词条改 `No fault`。

经过记在 `INCIDENTS.md` 第十二起。

## 卷六、改完怎么验

```bash
node _run.js                       # 逐组扫：39 组 | 答句缺断 0 | 存图缺断 0 | 竖图非 3:4 无
node _sources/_audit.js            # 全部「无 / 正确 / 齐备」
node _sources/_chkinline.js        # 语法错误 0 | 残缺 rgba 字符串 无
node _sources/_test_dtlshare.js    # 详情打印按钮与 12 条 @media print 规则
node _pack.js --check              # 白名单与红线，不写盘
node --check data.js && node --check data-yijing.js

# 旧措辞归零。只应命中文档里的引述与 _patch 脚本里的特征串表
grep -rn "It furthers one\|The superior man\|supreme good fortune" . --include=*.html --include=*.js
```

文档内相对链接另核：逐份解析 Markdown 链接目标，以 `fs.existsSync` 判在否。

## 卷七、仍对不上的地方（知情不改）

| 项 | 现状 | 何以留 |
|---|---|---|
| `data-yijing.js.before_en` | 文件在，`vm` 加载会抛错 | 坏备份。删要作者点头。已知不可用，回滚用 `.before_note` |
| `_sources/` 下已停用的抓取原文 | 仍在目录里 | 已停用，但留下「当初为什么改」的证据。真要清，随备份一起归档 |
| `docs/DECISIONS.md` 卷十里的 `h1` 旧值 `clamp(26,5.2vw,38)` | 现行是 `clamp(30,6vw,44)` | 那是在记「放大前与放大后」，属历史记述，非现状断言 |
| `_sources/校对清单.md` 早前轮次的旧英译引文 | 与现行译文不同 | 同理。那是当时状态的记录，改了便毁掉日志的意义 |
| 弹层渐变最亮处 4.48:1 | 差 0.02 到 AA。页面底已是 4.87 | 补法已知，只动一个色值。但压暗渐变起点会改弹层整体观感，属作者判断，不默认改 |
| 两套轮次编号 | 校对清单恒比 CHANGELOG 少一轮 | 不强行归一，只写映射。README 与总览都已注明 |

## 卷八、下次怎么核

1. 先跑卷六前三条，确认代码侧没坏。
2. 数字类断言用 `wc`、`du`、`_docprobe.js` 现算。**不沿用旧数。**
3. 标识符类一律 `grep -c`，不凭记忆。`openNum` 这种名字看起来很像真的。
4. 交叉引用（卷号与起次）打开目标文件数标题序号。
5. 改完把新错记进卷三，并在 `CHANGELOG.md` 记一轮。
