# -*- coding: utf-8 -*-
"""合并大牌+小牌牌面描述，生成「书中原描述 / 我的意象」对照表 markdown"""
import json, re

# ---- 1. 大牌 ----
major = json.load(open("cards_desc.json", encoding="utf-8"))
# ---- 2. 小牌（含缺漏回退）----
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

def clean(s):
    s = re.sub(r"\n\s*\d+\s*/\s*101\s*\n", "", s)
    s = re.sub(r"\s*\n\s*", "", s)
    s = re.sub(r"^\s*(牌面描述|牌面推演|牌义推演|牌义)[：:]\s*", "", s)
    return re.sub(r"\s{2,}", " ", s).strip()

minor = []
for i, m in enumerate(heads):
    start = m.start()
    end = heads[i + 1].start() if i + 1 < len(heads) else len(full)
    block = full[start:end]
    # 优先「牌面描述」
    mm = re.search(r"牌面描述[：:]\s*(.+?)(?=牌面?[义意]?推演|牌义推演|逆位|$)", block, re.S)
    src = "牌面描述"
    if not mm or len(clean(mm.group(1))) < 20:
        # 回退：标题行之后的第一段（常被误标为推演，实际在写画面）
        body = block.split("\n", 1)[1] if "\n" in block else ""
        first = body.split("\n\n")
        cand = ""
        for seg in first:
            c = clean(seg)
            if len(c) > 20:
                cand = c
                break
        mm_txt = cand
        src = "牌面推演(回退)"
    else:
        mm_txt = clean(mm.group(1))
    minor.append({"suit": m.group(1), "rank": m.group(2),
                  "page": page_of(start), "desc": mm_txt, "src": src})

json.dump(minor, open("cards_desc_minor.json", "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("小牌:", len(minor), " 有描述:", sum(1 for c in minor if len(c["desc"]) > 20))

# ---- 3. 我的意象 ----
js = open("../data.js", encoding="utf-8").read()
cards = []
for m in re.finditer(
        r'id:"([^"]+)"[\s\S]{0,300}?name:"([^"]+)"[\s\S]{0,600}?poem:\[([\s\S]*?)\]',
        js):
    items = re.findall(r'"([^"]*)"', m.group(3))
    cards.append({"id": m.group(1), "name": m.group(2), "poem": " / ".join(items)})
print("data.js 命中:", len(cards))

# 名称映射：书中「教宗」= our「教皇」? 检查
SUITMAP = {"权杖": "权杖", "圣杯": "圣杯", "宝剑": "宝剑", "钱币": "星币", "星币": "星币"}
RANKMAP = {"一": "一", "二": "二", "三": "三", "四": "四", "五": "五",
           "六": "六", "七": "七", "八": "八", "九": "九", "十": "十",
           "侍者": "侍者", "侍从": "侍者", "骑士": "骑士", "王后": "王后",
           "皇后": "王后", "国王": "国王"}
byname = {}
for c in minor:
    byname[SUITMAP[c["suit"]] + RANKMAP[c["rank"]]] = c
for c in major:
    byname[c["cn"]] = c

lines = ["# 牌面描述校对表\n",
         "左列为《塔罗葵花宝典》原书牌面描述，右列为我在 data.js 里写的 poem。\n"]
miss = []
for c in cards:
    key = c["name"]
    # 大牌中文名差异兼容
    alias = {"教皇": "教宗", "高塔": "塔", "倒吊人": "吊人"}
    k2 = alias.get(key, key).replace("侍从", "侍者")
    b = byname.get(key) or byname.get(alias.get(key, "")) or byname.get(k2)

    # 小牌：从 id 反推，如 wand-3 / cup-1 / sword-1 / pent-1
    if not b:
        m = re.match(r"(wand|cups?|sword|pent|star)-(\d+)", c["id"])
    if not b:
        miss.append(key)
        b = {"desc": "（未匹配）", "page": "-"}

    lines.append(f'\n## {key}　p{b.get("page","-")}\n')
    lines.append(f'**书**：{b["desc"]}\n')
    lines.append(f'**我**：{c["poem"]}\n')

open("对照表.md", "w", encoding="utf-8").write("\n".join(lines))
print("未匹配:", miss)
