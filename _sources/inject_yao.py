import json, re, sys, io, os

BASE = os.path.dirname(os.path.abspath(__file__))
TAROT = os.path.dirname(BASE)

sys.path.insert(0, r"C:\Users\14367\.workbuddy\binaries\python\envs\default\Lib\site-packages")
import zhconv

src = {}
for f in ("yao-1-32.json", "yao-33-64.json"):
    with io.open(os.path.join(BASE, f), encoding="utf-8") as fh:
        src.update(json.load(fh))

assert len(src) == 64, len(src)

def s(t):
    return zhconv.convert(t, "zh-cn")

data = {}
for k, (guaci, yaos) in src.items():
    assert len(yaos) == 6, (k, len(yaos))
    data[int(k)] = (s(guaci), [s(x) for x in yaos])

path = os.path.join(TAROT, "data-yijing.js")
with io.open(path, encoding="utf-8") as fh:
    txt = fh.read()

count = 0
for n in range(1, 65):
    guaci, yaos = data[n]
    start = txt.find("{ n:%d," % n)
    if start < 0:
        raise SystemExit("找不到第 %d 卦" % n)
    # 块结束：用下一卦起点定位，再回退到该块最后一个 "}"
    if n < 64:
        nxt = txt.find("{ n:%d," % (n + 1))
        if nxt < 0:
            raise SystemExit("找不到第 %d 卦的下一卦" % n)
    else:
        nxt = len(txt)
    end = start + txt[start:nxt].rfind("}") + 1
    block = txt[start:end]

    # 删除已有 yao 数组（乾/坤 两卦是我先前手工加的，多行格式）
    block = re.sub(r"\n  yao:\[[\s\S]*?\n  \]", "", block)
    block = re.sub(r"\n  yao:\[[^\]]*\]", "", block)

    # 替换卦辞，并在其后插入六爻
    yao_js = ",\n".join('    "%s"' % y for y in yaos)
    new_text = '  text:"%s",\n  yao:[\n%s\n  ],' % (guaci, yao_js)
    block2, n_sub = re.subn(r'  text:"[^"]*",', new_text, block, count=1)
    if n_sub != 1:
        raise SystemExit("第 %d 卦 text 替换失败" % n)

    txt = txt[:start] + block2 + txt[end:]
    count += 1

with io.open(path, "w", encoding="utf-8") as fh:
    fh.write(txt)

print("已注入 %d 卦，每卦 6 爻" % count)
