# -*- coding: utf-8 -*-
"""用书中关键词校正本站 key 字段（每牌取 3 个标准词），并重写校对清单。"""
import json, io, re

book_raw = json.load(io.open("D:/tmp/book_keys.json", encoding="utf-8"))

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

BAD = (u"牌面", u"推演", u"描述", u"实例", u"人物", u"解析", u"逆位", u"正位")

def clean(s):
    # 截断到“牌面描述”等噪声之前
    for b in BAD:
        k = s.find(b)
        if k > 0:
            s = s[:k]
    toks = [x for x in re.split(u"[，,、；;／/。\s]+", s) if x]
    out = []
    for t in toks:
        t = re.sub(u"[0-9A-Za-z（）()：:]+", "", t).strip()
        if not t or len(t) > 6:
            continue
        if any(b in t for b in BAD):
            continue
        if t not in out:
            out.append(t)
    return out

book = {}
for cn, cid in name2id.items():
    book[cid] = clean(book_raw.get(cn, ""))[:3]

src = io.open("data.js", encoding="utf-8").read()
old = {}
repl = 0
for cid, newkeys in book.items():
    tag = 'id:"%s"' % cid
    i = src.find(tag)
    if i < 0:
        print("未找到", cid); continue
    j = src.find("key:[", i)
    k = src.find("]", j)
    if j < 0 or k < 0:
        print("未找到 key", cid); continue
    seg = src[j+5:k]
    old[cid] = [x.strip().strip('"') for x in seg.split('","') if x.strip()]
    if not newkeys:
        continue
    src = src[:j] + "key:[" + ",".join('"%s"' % t for t in newkeys) + src[k:]
    repl += 1

io.open("data.js", "w", encoding="utf-8").write(src)
print("改写 key 的牌数:", repl)

# 重写校对清单
rows = []
for cn, cid in name2id.items():
    rows.append((cn, cid, book[cid], old.get(cid, [])))

out = [u"# 塔罗牌义校对清单（已按底本校正）", "",
       u"> 底本：《塔罗葵花宝典》（伟特系）。",
       u"> 处理：把 data.js 的 key 字段统一替换为底本体系内的关键词（每牌 3 个），原诗性词保留在意象里。", "",
       u"## 一、总览", "",
       u"- 牌数：78", u"- 已替换 key：%d 张" % repl,
       u"- 释义与意象：未改动，属个人写法", "",
       u"## 二、改动明细（原 → 新）", "",
       u"| 牌 | id | 原关键词 | 现关键词 |", "|---|---|---|---|"]
chg = 0
for cn, cid, nk, ok in rows:
    if nk and nk != ok:
        chg += 1
        out.append(u"| %s | %s | %s | %s |" % (cn, cid, u"、".join(ok), u"、".join(nk)))
out.append(u"\n共 %d 张有变化。" % chg)
io.open("_sources/校对清单.md", "w", encoding="utf-8").write("\n".join(out))
print("有变化:", chg)
