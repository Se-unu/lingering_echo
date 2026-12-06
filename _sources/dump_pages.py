# -*- coding: utf-8 -*-
"""把 PDF 全文按页导出成带页码的纯文本，便于定位各牌章节"""
import json, re
from pypdf import PdfReader

PDF = r"D:/圆圆文件/2024/塔罗/塔罗葵花宝典完整版.pdf"
out = []
r = PdfReader(PDF)
for i, p in enumerate(r.pages, 1):
    try:
        t = p.extract_text() or ""
    except Exception as e:
        t = ""
    out.append({"page": i, "text": t})

with open("pdf_pages.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False)

print("总页数:", len(out))
# 打印每页首行，观察章节分布
for o in out:
    head = o["text"].strip().split("\n")[0][:40] if o["text"].strip() else "(空)"
    print(o["page"], "|", head)
