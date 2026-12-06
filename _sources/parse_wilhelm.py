# -*- coding: utf-8 -*-
"""从 Wilhelm/Baynes 译本 HTML 提取 64 卦卦辞 + 384 爻辞英文（鲁棒版）。
处理源文本的拼写错误与换行断词。
来源：http://www.fen.bilkent.edu.tr/~gunes/
"""
import re, io, glob, os, json

WIL = r"D:/WorkBuddy/2026-12-01-17-33-46/tarot/_sources/wilhelm"

def clean(s):
    s = re.sub(r'\s+', ' ', s)
    return s.strip()

def parse_all():
    files = sorted(glob.glob(os.path.join(WIL, 'hexa*.html')))
    alltext = ''
    for fp in files:
        h = io.open(fp, encoding='utf-8', errors='ignore').read()
        txt = re.sub(r'<[^>]+>', ' ', h)
        txt = txt.replace('&nbsp;', ' ')
        txt = re.sub(r'[ \t]+', ' ', txt)
        alltext += txt + '\n'

    # 修正源文本已知笔误
    alltext = alltext.replace('The Judgemen:', 'The Judgement:')
    alltext = alltext.replace('third places', 'third place')
    alltext = alltext.replace('second\n place', 'second place')
    alltext = alltext.replace('second\nplace', 'second place')

    parts = re.split(r'(\d+)\.\s+', alltext)
    hexes = {}
    for i in range(1, len(parts), 2):
        num = parts[i]
        body = parts[i+1] if i+1 < len(parts) else ''

        jm = re.search(r'The Judgement:\s*(.*?)\s*The Image:', body, re.S)
        judgement = clean(jm.group(1)) if jm else ''
        if not judgement:
            print("MISS Judgement hex", num); continue

        # 爻辞：The Lines / The Line（单数笔误）之后到结尾
        lm = re.search(r'The Lines?:\s*(.*)', body, re.S)
        lines_text = lm.group(1) if lm else ''

        # 宽松匹配 6 个位置：at the beginning / in the second place / ... / at the top
        # 位置短语容忍换行（\s+ 已被压缩为空格，但 "second\nplace" 修正后仍有 "second place"）
        pos_phrases = [
            r'at the beginning',
            r'in the second place',
            r'in the third place',
            r'in the fourth place',
            r'in the fifth place',
            r'at the top',
        ]
        # 构建统一的位置正则，按顺序找
        line_list = []
        # 用 finditer 找所有位置标记
        marker = re.compile(r'(9|6)\s+(' + '|'.join(pos_phrases) + r')\s*:\s*')
        matches = list(marker.finditer(lines_text))
        for k, m in enumerate(matches):
            start = m.end()
            end = matches[k+1].start() if k+1 < len(matches) else len(lines_text)
            seg = clean(lines_text[start:end])
            # 截断「用九/用六」残留文本（"When all the lines are ..."）
            seg = re.split(r'\s*When all the lines', seg)[0]
            line_list.append(seg)

        hexes[int(num)] = {
            'judgement': judgement,
            'lines': line_list[:6]
        }
    return hexes

def main():
    hexes = parse_all()
    print("解析到的卦数:", len(hexes))
    missing = [n for n in range(1,65) if n not in hexes]
    print("缺失卦号:", missing)
    bad = [n for n,h in hexes.items() if len(h['lines']) != 6]
    print("爻辞 != 6 条的卦:", bad)
    # 打印爻辞数量分布
    from collections import Counter
    print("爻辞数分布:", Counter(len(h['lines']) for h in hexes.values()))

    out = {str(n): hexes.get(n) for n in range(1,65)}
    io.open(os.path.join(WIL, 'parsed.json'), 'w', encoding='utf-8').write(
        json.dumps(out, ensure_ascii=False, indent=1))
    print("已写入 parsed.json")

if __name__ == '__main__':
    main()
