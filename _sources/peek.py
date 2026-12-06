# -*- coding: utf-8 -*-
import re
js = open("../data.js", encoding="utf-8").read()
targets = ["高塔", "权杖八", "宝剑一", "宝剑八", "星币六", "星币十",
           "宝剑五", "权杖二", "星币八", "权杖国王"]
for name in targets:
    m = re.search(
        r'id:"[^"]+"[\s\S]{0,400}?name:"' + re.escape(name) +
        r'"[\s\S]{0,900}?poem:\[([\s\S]*?)\]', js)
    print("##", name)
    print(m.group(1).strip() if m else "  NOT FOUND")
    print()
