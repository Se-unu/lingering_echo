# 内容核查

> 2026-12-06 对全站文本的一次内容层核查。范围：`data.js`（七十八牌，十一字段）、`data-oracle.js`（一百五十六句）、`data-yijing.js`（六十四卦，十六字段）、`index.html` 内联文案（说明弹窗、三本运行逻辑、读法读卦、标签、提示、分享图）。
>
> 与 `AUDIT-HTML.md` 分工。那篇管结构与规范，此篇管字：完整、标点、术语、句式、中英对应。

**结论**　无事实错误，无错译，无漏译。曾发现三处内容一致性问题：术语双轨、撞词、句式模板化。前两条已于 2026-12-06 下午修完，词条表统一到正文，「悔」「吝」各守一词。第三条属观感，是作者取舍，未动。

## 卷一、跑过的断言

| 类别 | 断言 | 实测 |
|---|---|---|
| 完整 | 每个中文字段皆有对应英文，条数相等 | 牌 78×4 组（key、sym、up、rev），卦 64×4 组（key、text、yao、今译），答案句 78×2。**缺失 0** |
| | 无空串，无 `undefined`，无 `NaN`，无 `[object` | 0 |
| | 爻辞、爻英译、爻今译皆六条 | 六十四卦全 6/6/6 |
| 标点 | 中文不含半角 `, ; : ? !` | 0 |
| | 英文不含全角标点 | 0 |
| | 英文无多重空格，无首尾空格 | 0 |
| | 英文 `textEn`／`yaoEn`／`upEn`／`revEn` 皆以 `. ! ?` 收 | 448 与 156 全合规 |
| 字符 | 繁简混用 | 0（`无咎` 用简体「无」） |
| 重复 | 牌义 78 条两两不同，答案句 156 条两两不同，卦辞与读法 128 条不同 | 0 组 |
| | 同一牌正位与逆位文本相同 | 0 |
| 图注 | `sym` 皆为「元素｜说明」两段式，两段非空 | 356 条全合规。每牌 4 至 8 条，多数 4 条 |
| 专名 | 塔罗 78 个英文名、卦 64 个英文名，无重复，格式统一（`Pinyin · Name`） | 0 异常 |
| | 读法「愚人之旅」22 条，中文名与英文名逐条对 `data.js` | 0 不一致 |
| 页面 | 说明弹窗 9 段 `.in-p`，每段皆有 `.in-en` | 20 段英文对 9 段中文，列表逐条亦带英文 |
| | `<em>` 60 处（英文小标）、`<i>` 50 处（英文引文）与中文标签成对 | 0 孤立 |
| 数量 | 塔罗 78，答案 156（78×2），易经 64，爻辞 384，合参 39×10 列 | 皆与文档声明一致 |
| 残留 | 旧译六条特征串 | 0。唯一 `misfortune` 是卦四十二「益之用凶事」正译 |

## 卷二、三处发现

### 二·1　占辞术语双轨（已修）

读卦弹层的词条表（`GUIDE_HEX.terms`，十五条）与四百四十八条正文，对同一批字给了两种译法。只有四组一致。

| 中文 | 词条表旧 | 正文实际 | 词条表新 |
|---|---|---|---|
| 吉 | Auspicious | **good**（147 处） | **Good** |
| 凶 | Inauspicious | **ill**（57 处，无一例外） | **Ill** |
| 悔 | Regret | **remorse**（29 条） | **Regret**（改回 regret） |
| 吝 | Stagnation | **shame**（15 条） | **Shame** |
| 元 | Originating | **A great beginning** | **The great beginning** |
| 亨 | Success | **a way through** | **A way through** |
| 利 | Favour | **gain in …** | **Gain in** |
| 贞 | Perseverance | **firmness／holding firm** | **Firmness** |
| 无咎 | No fault | no fault | 不变 |
| 厉 | Danger | danger | 不变 |
| 孚 | Trust | trust | 不变 |
| 勿用 | Do not act | do not act | 不变 |
| 有攸往 | Fitting to advance | gain in setting out | **Gain in setting out** |
| 利涉大川 | Fitting to cross | gain in crossing | **Gain in crossing** |
| 悔亡 | Regret vanishes | remorse fades | **Regret fades** |

**处置**　词条表 `we` 字段全改作正文用词。连带改释义术语三处：`lighter than inauspicious` 改 `lighter than ill`，`not auspicious` 改 `not good`，爻位表「多凶」`Much misfortune` 改 `Much ill`。至此词条表不再整组沿用旧术语组，两条口径合上，双轨也合上。

### 二·2　「悔」与「吝」撞词（已修，终取方案 C）

正文里「悔」原有三条用 `regret`（其余二十九条 `remorse`），「吝」原有五条用 `regret`（其余十五条 `shame`）。`regret` 一词同时承担两个占辞。

**处置分两段。** 下午先取乙案（悔 = remorse，吝 = shame，改八条），撞词消除。稍后作者追问 `remorse` 的歧义：`no remorse` 在英文里带「心狠、无悔意」之意。重新评估后改取方案 C：全站「悔」由 `remorse` 改回 `regret`，共三十二条，连词条表与 `PAIRS` 第八列；「吝」保持 `shame`。

最终态：「悔」三十二条全 `regret`（`悔亡` 作 `regret fades`，`无悔` 作 `no regret`，`亢龙有悔` 作 `there will be regret`）；「吝」二十条全 `shame`；`remorse` 全站归零，`regret` 只对应「悔」。

理由　`regret`（遗憾、后悔）比 `remorse`（愧疚、自责）更贴《易》「悔」的「已失而可改」义。`no regret` 无歧义。两词彻底分家。代价是动三十二条（含二十条 `remorse fades` 改 `regret fades`），但两词皆地道，且与词条表 `Regret`／`Regret fades` 完全一致。

> 教训　乙案改动最小，当初是权宜，不是最优。撞词修正这类「统一到一个词」的活，选词标准应是**哪个词义更准、歧义更少**，而不是哪个改动条数少。

### 二·3　塔罗牌义七十八条同一句式（观感，不属错）

实测：七十八分之七十八以「象征」开头，七十七含「代表」，七十七恰两句，平均 40.8 字。英文侧七十八分之七十八以 `Symbolizes` 开头。

同站答案句恰好相反：七十八条起始词各不相同，平均 15.1 字（`行囊已轻。`／`三杯已倾。`／`帘幕未启。`）。可见作者能写不套模板的句子，牌义那层是刻意选了说明文体。

此属 `DECISIONS.md` 卷七「绝对客观体」的执行结果，不是缺陷。但连读七十八条，观感如一份填写完整的表格。若要松动，最小改动是只改句首：把「象征 X，代表 Y。」换作「X 的处境。Y 的取向。」一类，不动内容与长度，七十八条可批处理。动不动由作者定。

## 卷三、抽样阅读八条

| 条 | 判断 |
|---|---|
| 卦七 师「贞，丈人吉，无咎」→ `Firmness; with a seasoned man at the head, good, no fault.` | 准确。`丈人` 作 `seasoned man`，比 `great man` 贴 |
| 卦二十九 坎「习坎，有孚，维心亨，行有尚」→ `Pit on pit. With trust within, the heart alone finds a way through; what is done is worth honour.` | 准确。`习` 作重，译 `pit on pit`，未沿 `Abysmal` |
| 卦三十六 明夷「利艰贞」→ `Gain in firmness through hardship.` | 准确且简 |
| 卦四十七 困「有言不信」→ `Words spoken are not believed.` | 准确 |
| 卦五十二 艮「艮其背，不获其身」→ `Still at the back, one does not find the body.` | 准确，保留原文的费解，未擅解 |
| 卦六十三 既济「亨小，利贞。初吉终乱」→ `A small way through; gain in holding firm. Good at first, disorder at the end.` | 准确 |
| 塔罗·圣杯五 正位与逆位 | 中英同义。逆位「或表现为…也可能指…」三层并列，与正位不重复 |
| 答案句·宝剑三 正位「三剑在背。忍着不说，痛便留得更久。」 | 有画面，不抄牌义，不预测，合体例 |

未发现错译、漏译、过度阐释或占卜化表述。

## 卷四、判不了，只能人看

| 项 | 何以判不了 |
|---|---|
| 牌义与牌面是否吻合 | 须逐张比对图像，`sym` 描述与七十八张图的对应。脚本只能验格式 |
| 今译是否忠实古文 | 卦辞六十四、爻辞三百八十四的训释取哪家，涉学术判断。此次只抽六条 |
| 母题归组是否成立 | 三十九组的「为何算同一件事」，`_audit.js` 只验逐字引用，不验归类逻辑 |
| 英文是否地道 | 只验拼写、标点、句式完整。语感须母语者过 |
| 分享图断行 | 桩 `measureText` 是近似，真实字体下的换行未验。`TESTING.md` 卷七已列为盲区 |

## 卷五、怎么复跑

```bash
cd tarot

node _sources/_content_audit.js    # 完整 / 标点 / 字符 / 重复 / 术语残留
node _sources/_content_audit2.js   # 句式分布 / 术语映射 / 页面文案配对
```

`_content_audit2.js` 的「术语映射」段会列出每条「中文含某占辞而英文无对应词」的明细。第二·一与第二·二两处发现即出于此。

**须注意**　它自带词表。改过译法后要同步改脚本里的 `MAP`，否则误报。
