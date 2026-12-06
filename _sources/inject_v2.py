# -*- coding: utf-8 -*-
"""把「画面 + 长版正逆位」注入 data.js：新增 sym 字段，替换 up / rev"""
import json, re, shutil
import v2_major1, v2_wands, v2_cups, v2_swords, v2_pent

DATA = "../data.js"
shutil.copy(DATA, "data.before_v2.js")

pool = {}
for mod in (v2_major1, v2_wands, v2_cups, v2_swords, v2_pent):
    for cid, sym, up, rev in mod.CARDS:
        if cid in pool:
            print("重复 id:", cid)
        pool[cid] = (sym, up, rev)

print("合计:", len(pool))
js = open(DATA, encoding="utf-8").read()
ids = re.findall(r'id:"([^"]+)"', js)
print("data.js 牌数:", len(ids))
print("多余:", [k for k in pool if k not in ids])
print("缺写:", [k for k in ids if k not in pool])

ok, miss = 0, []
for cid in ids:
    if cid not in pool:
        miss.append(cid)
        continue
    sym, up, rev = pool[cid]
    pat = re.compile(
        r'(id:"' + re.escape(cid) + r'"[\s\S]{0,300}?key:\[[^\]]*\])'
        r'([\s\S]{0,300}?up:")([^"]*)("[\s\S]{0,200}?rev:")([^"]*)(")'
    )
    m = pat.search(js)
    if not m:
        miss.append(cid + "(未匹配)")
        continue
    sym_js = json.dumps(sym, ensure_ascii=False)
    head = m.group(1) + ",\n  sym:" + sym_js
    new = head + m.group(2) + up + m.group(4) + rev + m.group(6)
    js = js[:m.start()] + new + js[m.end():]
    ok += 1

open(DATA, "w", encoding="utf-8").write(js)
print("写入:", ok, " 失败:", miss)

# 回读
cards = re.findall(r'id:"([^"]+)"[\s\S]{0,400}?sym:\[([^\]]*)\][\s\S]{0,300}?up:"([^"]*)"[\s\S]{0,200}?rev:"([^"]*)"', js)
print("回读带 sym 的牌:", len(cards))
us = [len(c[2]) for c in cards]
rs = [len(c[3]) for c in cards]
print("up  最短/最长/均值:", min(us), max(us), round(sum(us) / len(us)))
print("rev 最短/最长/均值:", min(rs), max(rs), round(sum(rs) / len(rs)))
bad = [c[0] for c in cards if len(re.findall(r'"', c[1])) < 6]
print("画面条数不足 3 条:", bad)
