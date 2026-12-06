# -*- coding: utf-8 -*-
"""把 data.js 的 key 与底本标题括号内关键词逐一对账"""
import json, re

d = json.load(open("pdf_pages.json", encoding="utf-8"))
full = "\n".join(o["text"] for o in d)

# 底本关键词：标题行括号/冒号后的词组
book = {}
for m in re.finditer(
        r"^\s{0,4}(?:(\d{1,2})\s+[A-Z][A-Za-z' ]{2,24}?\s+)?([\u4e00-\u9fa5]{1,5}|"
        r"权杖[一二三四五六七八九十侍者从骑士王后国王]+|圣杯[一二三四五六七八九十侍者从骑士王后国王]+|"
        r"宝剑[一二三四五六七八九十侍者从骑士王后国王]+|钱币[一二三四五六七八九十侍者从骑士王后国王]+)"
        r"\s*[（(：:]\s*([^）)\n]{2,80})", full, re.M):
    name = m.group(2)
    kws = re.split(r"[，,、;；]", m.group(3))
    kws = [k.strip() for k in kws if 1 < len(k.strip()) < 8]
    if kws:
        book.setdefault(name, kws)

js = open("../data.js", encoding="utf-8").read()
cards = []
for m in re.finditer(
        r'id:"([^"]+)"[\s\S]{0,300}?name:"([^"]+)"[\s\S]{0,200}?key:\[([^\]]*)\]', js):
    keys = re.findall(r'"([^"]*)"', m.group(3))
    cards.append({"id": m.group(1), "name": m.group(2), "keys": keys})

ALIAS = {"教皇": "教宗", "高塔": "塔", "倒吊人": "吊人"}
bad = 0
for c in cards:
    nm = ALIAS.get(c["name"], c["name"]).replace("侍从", "侍者").replace("星币", "钱币")
    bk = book.get(nm) or book.get(c["name"])
    if not bk:
        print(f'[无底本] {c["name"]}: {c["keys"]}')
        continue
    off = [k for k in c["keys"] if k not in bk]
    if off:
        bad += 1
        print(f'[不符] {c["name"]:<5} 我={c["keys"]}  书={bk}  多出={off}')

print("\n不符数量:", bad, "/", len(cards))
json.dump(book, open("book_keys.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
