# -*- coding: utf-8 -*-
"""生成 notes.js：塔罗 78 张 + 易经 64 卦的意象留白，写一条显示一条"""
import re

js = open("../data.js", encoding="utf-8").read()
t_ids = re.findall(r'id:"([^"]+)"', js)
t_names = re.findall(r'id:"[^"]+"[\s\S]{0,200}?name:"([^"]+)"', js)

yg = open("../data-yijing.js", encoding="utf-8").read()
hx = re.findall(r'\{\s*n:(\d+),\s*name:"([^"]+)"', yg)

lines = [
    "/* 月山 · 意象笔记（塔罗 78 张 + 易经 64 卦）",
    "   这里放我自己的解读，不参考、不代写。写一张显示一张，空着就整块不出现。",
    "   改法：把想写的行填进对应 id 的数组，一行一句。",
    "   例：\"major-0\": [\"悬崖边上 只带一朵白玫瑰\", \"狗在叫 太阳很白\"],",
    "   卦用 hex-01 ~ hex-64，对应第 1 至第 64 卦。",
    "   页面只读这个文件，data.js / data-yijing.js 里的旧草稿不参与渲染。 */",
    "",
    "window.NOTES = {",
    "",
    "  /* ===== 塔罗 78 ===== */",
]
for cid, nm in zip(t_ids, t_names):
    lines.append(f'  "{cid}": [],  /* {nm} */')

lines.append("")
lines.append("  /* ===== 易经 64 ===== */")
for n, nm in hx:
    lines.append(f'  "hex-{int(n):02d}": [],  /* {int(n)}. {nm} */')

# 最后一项去掉尾逗号
idx = max(i for i, l in enumerate(lines) if l.strip().startswith('"'))
lines[idx] = lines[idx].replace("[],  ", "[]  ")
lines.append("};")
lines.append("")

open("../notes.js", "w", encoding="utf-8").write("\n".join(lines))
print("塔罗:", len(t_ids), " 卦:", len(hx))
print("\n".join(lines[7:13]))
print("...")
print("\n".join(lines[-4:]))
