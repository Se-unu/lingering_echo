# -*- coding: utf-8 -*-
"""抽取 56 张小牌的「牌面描述」段（标题形如 权杖一（…） / 权杖二：…）"""
import json, re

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

SUIT = r"(权杖|圣杯|宝剑|钱币|星币|金币)"
RANK = r"(一|二|三|四|五|六|七|八|九|十|侍者|侍从|骑士|王后|皇后|国王)"
pat = re.compile(r"^\s{0,4}" + SUIT + RANK + r"\s*[：:（(]", re.M)

heads = list(pat.finditer(full))
print("命中小牌标题:", len(heads))

out = []
for i, m in enumerate(heads):
    start = m.start()
    end = heads[i + 1].start() if i + 1 < len(heads) else len(full)
    block = full[start:end]
    # 标题行本身取出关键词
    title = block.split("\n")[0].strip()
    mm = re.search(r"牌面描[述术][：:]\s*(.+?)(?=牌面?[义意]?推演|牌义推演|逆位|$)", block, re.S)
    desc = ""
    if mm:
        desc = mm.group(1)
        desc = re.sub(r"\n\s*\d+\s*/\s*101\s*\n", "", desc)
        desc = re.sub(r"\s*\n\s*", "", desc)
        desc = re.sub(r"\s{2,}", " ", desc).strip()
    out.append({"suit": m.group(1), "rank": m.group(2), "title": title,
                "page": page_of(start), "desc": desc,
                "_pos": start})

with open("cards_desc_minor.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)

print("有描述:", sum(1 for c in out if len(c["desc"]) > 20), "/", len(out))
for c in out:
    flag = "" if len(c["desc"]) > 20 else "  <<< 空/过短"
    print(f'{c["suit"]}{c["rank"]:<3} p{c["page"]:<4} len={len(c["desc"]):<4}{flag}  {c["title"][:44]}')
