# -*- coding: utf-8 -*-
import re
js = open("../data.js", encoding="utf-8").read()
c = re.findall(r'id:"([^"]+)"[\s\S]{0,400}?up:"([^"]*)"[\s\S]{0,200}?rev:"([^"]*)"', js)
us = [len(x[1]) for x in c]
rs = [len(x[2]) for x in c]
print("条数:", len(c))
print("up  最短/最长/均值:", min(us), max(us), round(sum(us) / len(us)))
print("rev 最短/最长/均值:", min(rs), max(rs), round(sum(rs) / len(rs)))
print("\nup 偏短(<20):")
for x in c:
    if len(x[1]) < 20:
        print("  ", x[0], len(x[1]), x[1])
print("\nrev 偏短(<16):")
for x in c:
    if len(x[2]) < 16:
        print("  ", x[0], len(x[2]), x[2])
print("\nrev 偏长(>40):")
for x in c:
    if len(x[2]) > 40:
        print("  ", x[0], len(x[2]), x[2])
