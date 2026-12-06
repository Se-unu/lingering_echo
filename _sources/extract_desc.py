# -*- coding: utf-8 -*-
"""按「编号 英文名 中文名(关键词)」章节标题切分，抽取每张牌的「牌面描述」段"""
import json, re, sys

d = json.load(open("pdf_pages.json", encoding="utf-8"))
full = ""
marks = []
for o in d:
    marks.append((len(full), o["page"]))
    full += o["text"] + "\n"

def page_of(pos):
    pg = 1
    for off, p in marks:
        if off <= pos:
            pg = p
        else:
            break
    return pg

# 章节标题： 0 The Fool 愚人(开始，冒险，...
pat = re.compile(
    r"\n\s{0,4}(\d{1,2})\s+([A-Z][A-Za-z' ]{2,24}?)\s+([\u4e00-\u9fa5]{1,5})\s*[(（]"
)
heads = list(pat.finditer(full))
print("命中标题数:", len(heads))
for m in heads[:5]:
    print("  ", m.group(1), m.group(2), m.group(3), "@p", page_of(m.start()))

out = []
for i, m in enumerate(heads):
    start = m.start()
    end = heads[i + 1].start() if i + 1 < len(heads) else len(full)
    block = full[start:end]
    # 牌面描述段：从「牌面描述」到「牌义推演」/「逆位解析」
    mm = re.search(r"牌面描述[：:]\s*(.+?)(?=牌义推演|牌义|逆位解析|$)", block, re.S)
    desc = ""
    if mm:
        desc = mm.group(1)
        desc = re.sub(r"\s*\n\s*", "", desc)          # 去换行
        desc = re.sub(r"^\s*\d+\s*/\s*101\s*", "", desc)
        desc = re.sub(r"\s{2,}", " ", desc).strip()
    out.append({
        "num": m.group(1), "en": m.group(2).strip(), "cn": m.group(3),
        "page": page_of(start), "desc": desc
    })

with open("cards_desc.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)

ok = [c for c in out if len(c["desc"]) > 20]
print("有描述的牌:", len(ok), "/", len(out))
for c in out:
    flag = "" if len(c["desc"]) > 20 else "  <<< 空"
    print(f'[{c["num"]:>2}] {c["cn"]:<6} p{c["page"]:<4} len={len(c["desc"]):<4}{flag}')
