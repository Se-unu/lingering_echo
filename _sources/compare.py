# -*- coding: utf-8 -*-
"""比对书中关键词与本站 key 字段，输出校对清单。"""
import json, io, re

book = json.load(io.open("D:/tmp/book_keys.json", encoding="utf-8"))

MAJOR = ["愚人","魔术师","女祭司","皇后","皇帝","教宗","恋人","战车","力量","隐士",
         "命运之轮","正义","吊人","死神","节制","恶魔","塔","星星","月亮","太阳","审判","世界"]
NUM = "一二三四五六七八九十"
COURT = {"侍者": "p", "骑士": "n", "王后": "q", "国王": "k"}
SUIT = {"权杖": "wands", "圣杯": "cups", "宝剑": "swords", "钱币": "pent"}

name2id = {}
for i, m in enumerate(MAJOR):
    name2id[m] = "major-%d" % i
for s, pre in SUIT.items():
    for j, n in enumerate(NUM, 1):
        name2id[s + n] = "%s-%d" % (pre, j)
    for c, sfx in COURT.items():
        name2id[s + c] = "%s-%s" % (pre, sfx)

src = io.open("data.js", encoding="utf-8").read()

# 不用正则，按字符串切分解析 key 字段
mine = {}
parts = src.split('id:"')[1:]
for p in parts:
    cid = p.split('"')[0]
    if 'key:[' not in p:
        continue
    seg = p.split('key:[', 1)[1].split(']', 1)[0]
    keys = [x.strip().strip('"') for x in seg.split('","') if x.strip()]
    mine[cid] = keys

def toks(s):
    return [x for x in re.split(u"[，,、；;／/]", s) if x]

rows, zero = [], []
for cn, cid in name2id.items():
    bk = toks(book.get(cn, ""))
    mk = mine.get(cid, [])
    ov = [k for k in mk if any(k == b or k in b or b in k for b in bk)]
    rows.append((cn, cid, bk, mk, ov))
    if not ov:
        zero.append((cn, cid, bk, mk))

out = [u"# 塔罗牌义校对清单", "",
       u"> 底本：《塔罗葵花宝典》（伟特系）。关键词取自书中各牌章节标题。",
       u"> 比对对象：本站 data.js 的 key 字段。", "",
       u"## 一、总览", "",
       u"- 比对牌数：78",
       u"- 有关键词重叠：%d 张" % (78 - len(zero)),
       u"- 零重叠（建议修正）：%d 张" % len(zero), "",
       u"## 二、零重叠明细", "",
       u"| 牌 | id | 书中关键词 | 我的关键词 |", "|---|---|---|---|"]
for cn, cid, bk, mk in zero:
    out.append(u"| %s | %s | %s | %s |" % (cn, cid, u"、".join(bk[:5]), u"、".join(mk)))

out += ["", u"## 三、全部对照", "",
        u"| 牌 | 书中关键词（前5） | 我的关键词 | 重叠 |", "|---|---|---|---|"]
for cn, cid, bk, mk, ov in rows:
    out.append(u"| %s | %s | %s | %s |" % (cn, u"、".join(bk[:5]), u"、".join(mk), u"✓" if ov else u"✗"))

io.open("_sources/校对清单.md", "w", encoding="utf-8").write("\n".join(out))
print(u"解析到本站牌数:", len(mine), u"  零重叠:", len(zero))
for cn, cid, bk, mk in zero[:16]:
    print(u" -", cn, u"|书:", u",".join(bk[:4]), u"|我:", u",".join(mk))
