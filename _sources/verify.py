# -*- coding: utf-8 -*-
"""改后校验：条目数、poem 行数、是否残留可疑写法"""
import re
js = open("../data.js", encoding="utf-8").read()

cards = re.findall(
    r'id:"([^"]+)"[\s\S]{0,400}?name:"([^"]+)"[\s\S]{0,900}?poem:\[([\s\S]*?)\]', js)
print("牌数:", len(cards))

# 括号配平粗检
print("window.TAROT 结束:", js.rstrip().endswith("];") or "window.TAROT" in js)

few = []
for cid, name, body in cards:
    n = len(re.findall(r'"[^"]*"', body))
    if n < 3:
        few.append((name, n))
print("poem 少于 3 行的牌:", few)

# 残留可疑片段
bad = ["／", "今日宜", "颠倒世界", "旗帜是白的", "王冠 在我", "一条狗"]
for b in bad:
    hits = [name for cid, name, body in cards if b in body]
    print(f"残留「{b}」:", hits)
