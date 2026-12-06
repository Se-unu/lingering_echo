# -*- coding: utf-8 -*-
"""HTML → 纯文本，保留块级换行，便于阅读释义原文"""
import re, html

src = open("tarot_shiyi.html", encoding="utf-8").read()
body = src.split("<body", 1)[-1]
if ">" in body:
    body = body.split(">", 1)[1]

# 块级标签转换行
body = re.sub(r"</(p|div|h[1-6]|li|tr|td|table)>", "\n", body, flags=re.I)
body = re.sub(r"<br\s*/?>", "\n", body, flags=re.I)
body = re.sub(r"<[^>]+>", "", body)
txt = html.unescape(body)
txt = re.sub(r"[ \t\u00a0]+", " ", txt)
lines = [l.strip() for l in txt.split("\n")]
out = [l for l in lines if l]
# 压缩连续空行已由上面过滤
res = "\n".join(out)
open("tarot_shiyi.txt", "w", encoding="utf-8").write(res)
print("字符数:", len(res), " 行数:", len(out))
print("--- 前 60 行 ---")
print("\n".join(out[:60]))
