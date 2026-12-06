# -*- coding: utf-8 -*-
import re
js = open("../data.js", encoding="utf-8").read()
cards = re.findall(r'id:"([^"]+)"[\s\S]{0,400}?sym:\[([^\]]*)\][\s\S]{0,300}?up:"([^"]*)"[\s\S]{0,200}?rev:"([^"]*)"', js)
print("rev < 50:")
for c in cards:
    if len(c[3]) < 50:
        print("  ", c[0], len(c[3]), c[3])
print("\nup < 80:")
for c in cards:
    if len(c[2]) < 80:
        print("  ", c[0], len(c[2]), c[2])
print("\nsym 条数分布:")
from collections import Counter
print(Counter(len(re.findall(r'"', c[1])) // 2 for c in cards))
