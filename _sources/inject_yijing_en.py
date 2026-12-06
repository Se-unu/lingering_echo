# -*- coding: utf-8 -*-
"""给 data-yijing.js 的 64 卦注入英文卦名 en 与英文关键词 keyEn。
卦名采用 Wilhelm/Baynes 译本（拼音 + 意译），关键词意译核心卦理。
幂等：若已存在 en / keyEn 则跳过。
"""
import re, io, shutil, os

SRC = r"D:/WorkBuddy/2026-12-01-17-33-46/tarot/data-yijing.js"

# n -> (en 卦名, keyEn 关键词列表)
DATA = {
1:("Qian · The Creative", ["Strength","Creativity","Perseverance"]),
2:("Kun · The Receptive", ["Receptivity","Devotion","Nurturing"]),
3:("Zhun · Difficulty at the Beginning", ["Beginning","Struggle","Rooting"]),
4:("Meng · Youthful Folly", ["Inexperience","Seeking","Learning"]),
5:("Xu · Waiting", ["Patience","Preparation","Trust"]),
6:("Song · Conflict", ["Dispute","Retreat","Ceasing Strife"]),
7:("Shi · The Army", ["Discipline","Leadership","Mobilization"]),
8:("Bi · Holding Together", ["Union","Reliance","Choosing"]),
9:("Xiao Xu · The Taming Power of the Small", ["Accumulation","Restraint","Small Gain"]),
10:("Lü · Treading", ["Caution","Conduct","Propriety"]),
11:("Tai · Peace", ["Harmony","Communion","Prosperity"]),
12:("Pi · Standstill", ["Obstruction","Stagnation","Self-preservation"]),
13:("Tong Ren · Fellowship", ["Community","Openness","Alliance"]),
14:("Da You · Possession in Great Measure", ["Abundance","Clarity","Sharing"]),
15:("Qian · Modesty", ["Humility","Balance","Completion"]),
16:("Yu · Enthusiasm", ["Joy","Harmony","Preparedness"]),
17:("Sui · Following", ["Following","Adaptation","Choice"]),
18:("Gu · Work on the Decayed", ["Correction","Reform","Inheritance"]),
19:("Lin · Approach", ["Approach","Closeness","Caution"]),
20:("Guan · Contemplation", ["Observation","Example","Reflection"]),
21:("Shi He · Biting Through", ["Resolution","Removing Obstacles","Clarity"]),
22:("Bi · Grace", ["Adornment","Form","Essence"]),
23:("Bo · Splitting Apart", ["Decline","Preservation","Retreat"]),
24:("Fu · Return", ["Return","Renewal","Turning Point"]),
25:("Wu Wang · Innocence", ["Authenticity","Simplicity","Unexpected"]),
26:("Da Xu · The Taming Power of the Great", ["Nourishing","Accumulation","Restraint"]),
27:("Yi · Nourishment", ["Nourishment","Sustenance","Self-reliance"]),
28:("Da Guo · Preponderance of the Great", ["Excess","Crisis","Transcendence"]),
29:("Kan · The Abysmal", ["Danger","Practice","Inner Clarity"]),
30:("Li · The Clinging", ["Attachment","Radiance","Flexibility"]),
31:("Xian · Influence", ["Attraction","Openness","Union"]),
32:("Heng · Duration", ["Constancy","Persistence","Steadfastness"]),
33:("Dun · Retreat", ["Withdrawal","Concealment","Integrity"]),
34:("Da Zhuang · The Power of the Great", ["Strength","Righteous Force","Caution"]),
35:("Jin · Progress", ["Advancement","Recognition","Radiance"]),
36:("Ming Yi · Darkening of the Light", ["Concealment","Injury","Inner Guard"]),
37:("Jia Ren · The Family", ["Family","Inner Order","Sincerity"]),
38:("Kui · Opposition", ["Divergence","Difference","Small Gains"]),
39:("Jian · Obstruction", ["Difficulty","Detour","Self-reflection"]),
40:("Xie · Deliverance", ["Release","Relief","Not Lingering"]),
41:("Sun · Decrease", ["Reduction","Giving","Sincerity"]),
42:("Yi · Increase", ["Increase","Giving","Momentum"]),
43:("Guai · Breakthrough", ["Resolution","Uprooting Evil","Openness"]),
44:("Gou · Coming to Meet", ["Encounter","Caution","Non-possession"]),
45:("Cui · Gathering Together", ["Gathering","Center","Preparedness"]),
46:("Sheng · Pushing Upward", ["Ascending","Gentle Progress","Accumulation"]),
47:("Kun · Oppression", ["Hardship","Faith","Resolution"]),
48:("Jing · The Well", ["Nourishment","Depth","Constancy"]),
49:("Ge · Revolution", ["Transformation","Timing","Renewal"]),
50:("Ding · The Cauldron", ["Renewal","Nourishment","Stability"]),
51:("Zhen · The Arousing", ["Shock","Awakening","After-fear Joy"]),
52:("Gen · Keeping Still", ["Stillness","Restraint","Detachment"]),
53:("Jian · Development", ["Gradual Progress","Order","Steadiness"]),
54:("Gui Mei · The Marrying Maiden", ["Impropriety","Haste","Caution"]),
55:("Feng · Abundance", ["Fullness","Brilliance","Decline After Peak"]),
56:("Lü · The Wanderer", ["Travel","Sojourning","Adaptability"]),
57:("Xun · The Gentle", ["Penetration","Compliance","Persuasion"]),
58:("Dui · The Joyous", ["Joy","Communication","Harmony"]),
59:("Huan · Dispersion", ["Dissolution","Regathering","Foundation"]),
60:("Jie · Limitation", ["Restraint","Measure","Moderation"]),
61:("Zhong Fu · Inner Truth", ["Sincerity","Trust","Openness"]),
62:("Xiao Guo · Preponderance of the Small", ["Small Excess","Humility","Caution"]),
63:("Ji Ji · After Completion", ["Completion","Preservation","Caution"]),
64:("Wei Ji · Before Completion", ["Incompletion","Continuation","Careful End"]),
}

def main():
    with io.open(SRC, "r", encoding="utf-8") as f:
        js = f.read()

    bak = SRC + ".before_en"
    if not os.path.exists(bak):
        shutil.copyfile(SRC, bak)

    done = 0
    for n, (en, keyen) in DATA.items():
        # 定位该卦的 name 字段（形如 name:"乾"）
        pat = re.compile(r'(n:%d, name:"[^"]*")' % n)
        m = pat.search(js)
        if not m:
            print("MISS n=%d" % n); continue
        # 检查是否已注入 en
        tail = js[m.end():m.end()+6]
        if tail.startswith(', en:') or ', en:' in js[m.end():m.end()+30]:
            print("SKIP en exists n=%d" % n); continue
        en_str = ', en:"%s"' % en
        js = js[:m.end()] + en_str + js[m.end():]
        # 注入 keyEn：定位该卦的 key:[...]
        # 重新定位（因为上面改动后位置偏移）
        done += 1

    # keyEn 单独一遍：定位 key 数组
    for n, (en, keyen) in DATA.items():
        pat = re.compile(r'(n:%d,[^\n]*?key:\[)([^\]]*)(\])' % n)
        m = pat.search(js)
        if not m:
            print("MISS key n=%d" % n); continue
        if "keyEn" in js[m.start():m.start()+120]:
            print("SKIP keyEn exists n=%d" % n); continue
        keyen_str = ', keyEn:["%s"]' % '","'.join(keyen)
        js = js[:m.end()] + keyen_str + js[m.end():]

    with io.open(SRC, "w", encoding="utf-8") as f:
        f.write(js)
    print("injected en:", done, "/ 64")

if __name__ == "__main__":
    main()
