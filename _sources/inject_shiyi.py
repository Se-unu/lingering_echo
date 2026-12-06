# -*- coding: utf-8 -*-
"""把 156 条新释义注入 data.js 的 up / rev 字段"""
import re, shutil, sys
from shiyi_new import CARDS

DATA = "../data.js"
shutil.copy(DATA, "data.before_shiyi.js")
js = open(DATA, encoding="utf-8").read()

print("待注入:", len(CARDS), "条")
missing, replaced = [], 0
for cid, up, rev in CARDS:
    # 定位该牌块，替换块内 up / rev（限定在 poem 之前）
    pat = re.compile(
        r'(id:"' + re.escape(cid) + r'"[\s\S]{0,400}?)up:"([^"]*)"([\s\S]{0,200}?)rev:"([^"]*)"'
    )
    m = pat.search(js)
    if not m:
        missing.append(cid)
        continue
    new = m.group(1) + 'up:"' + up + '"' + m.group(3) + 'rev:"' + rev + '"'
    js = js[:m.start()] + new + js[m.end():]
    replaced += 1

open(DATA, "w", encoding="utf-8").write(js)
print("已替换:", replaced, " 未匹配:", missing)

# 复核
cards = re.findall(r'id:"([^"]+)"[\s\S]{0,400}?up:"([^"]*)"[\s\S]{0,200}?rev:"([^"]*)"', js)
print("回读条数:", len(cards))
bad = [(c[0], len(c[1]), len(c[2])) for c in cards if len(c[1]) < 10 or len(c[2]) < 10]
print("过短:", bad)
