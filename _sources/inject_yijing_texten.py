# -*- coding: utf-8 -*-
"""把 Wilhelm 译本卦辞英文 textEn、爻辞英文 yaoEn 注入 data-yijing.js。
策略：用 node 读出每卦的 n 与中文 text，建立映射；再以中文 text 原文为锚点注入。
"""
import re, io, json, os, shutil, subprocess

SRC = r"D:/WorkBuddy/2026-12-01-17-33-46/tarot/data-yijing.js"
PARSED = r"D:/WorkBuddy/2026-12-01-17-33-46/tarot/_sources/wilhelm/parsed.json"

def get_cn_text_map():
    """用 node 读出 n -> text 中文原文 的映射"""
    js = io.open(SRC, 'r', encoding='utf-8').read()
    # 用 node 执行
    tmp = r"D:/WorkBuddy/2026-12-01-17-33-46/tarot/_sources/_tmp_map.js"
    script = """
global.window={};
eval(require('fs').readFileSync('data-yijing.js','utf8'));
const out = {};
window.YIJING.forEach(h => out[h.n] = { text: h.text, yao: h.yao });
console.log(JSON.stringify(out));
"""
    io.open(tmp, 'w', encoding='utf-8').write(script)
    r = subprocess.run(['node', '-e', script], capture_output=True, text=True, cwd=os.path.dirname(SRC))
    # 实际上 node -e 用 cwd 运行，data-yijing.js 需在 cwd
    os.remove(tmp)
    return json.loads(r.stdout.strip())

def main():
    cn = get_cn_text_map()
    d = json.loads(io.open(PARSED, encoding='utf-8').read())
    with io.open(SRC, 'r', encoding='utf-8') as f:
        js = f.read()

    bak = SRC + '.before_texten'
    if not os.path.exists(bak):
        shutil.copyfile(SRC, bak)

    count = 0
    for n_str, h in d.items():
        n = int(n_str)
        cn_text = cn.get(str(n), {}).get('text', '')
        if not cn_text:
            print("MISS cn text n=%d" % n); continue
        # 以中文 text 原文为锚点
        anchor = 'text:"%s"' % cn_text
        idx = js.find(anchor)
        if idx < 0:
            print("MISS anchor n=%d: %s" % (n, cn_text[:20])); continue
        # text 值结尾的引号：从 "text:" 之后（idx+6）找第一个引号
        end = js.find('"', idx + 6)
        if end < 0:
            print("MISS end n=%d" % n); continue
        if "textEn" in js[idx-40:idx]:
            print("SKIP textEn n=%d" % n); continue
        js = js[:end+1] + ', textEn:"%s"' % h['judgement'] + js[end+1:]

        # yaoEn：以中文 yao 数组为锚点，找到 ] 结尾
        cn_yao = cn.get(str(n), {}).get('yao', [])
        if len(cn_yao) != 6:
            print("MISS yao n=%d" % n); continue
        # 定位该卦的 yao:[ 起点
        # 用 textEn 注入后的位置附近找
        # 直接找 "yao:[" 然后匹配到 ]
        # 更稳：用 textEn 后的内容定位该卦
        # 这里用中文 yao 第一条做锚点
        first_yao = cn_yao[0]
        # 定位 yao:[ ... 第一条 ... ] 的 ]
        yao_pat = re.compile(r'yao:\[\s*"%s"' % re.escape(first_yao))
        m = yao_pat.search(js)
        if not m:
            print("MISS yao array n=%d" % n); continue
        # 找到 yao 数组的结尾 ]（在第一条之后，匹配到行尾的 ]）
        # yao 数组是 yao:[ "..", "..", ... ]
        # 找 "亢龙有悔。" 这种最后一条之后紧跟的 ]
        last_yao = cn_yao[5]
        last_idx = js.find('"%s"' % last_yao, m.start())
        if last_idx < 0:
            print("MISS last yao n=%d" % n); continue
        end_yao = js.find(']', last_idx)
        if end_yao < 0:
            print("MISS end yao n=%d" % n); continue
        yaoEn_str = ', yaoEn:["%s"]' % '","'.join(h['lines'])
        js = js[:end_yao+1] + yaoEn_str + js[end_yao+1:]
        count += 1

    with io.open(SRC, 'w', encoding='utf-8') as f:
        f.write(js)
    print("injected:", count, "/ 64")

if __name__ == '__main__':
    main()
