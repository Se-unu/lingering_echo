# -*- coding: utf-8 -*-
"""给 data.js 的 78 张塔罗牌注入英文关键词 keyEn。
与中文 key 一一对应，采用 Rider-Waite 标准英文关键词。
幂等：若已存在 keyEn 则跳过。
"""
import re, io, shutil, os

SRC = r"D:/WorkBuddy/2026-12-01-17-33-46/tarot/data.js"

KEYEN = {
"major-0": ["Beginnings","Adventure","Innocence"],
"major-1": ["Creation","Communication","Action"],
"major-2": ["Intuition","Stillness","Inner"],
"major-3": ["Abundance","Nurturing","Creation"],
"major-4": ["Order","Authority","Stability"],
"major-5": ["Tradition","Faith","Guidance"],
"major-6": ["Choice","Union","Relationships"],
"major-7": ["Willpower","Discipline","Victory"],
"major-8": ["Strength","Courage","Patience"],
"major-9": ["Introspection","Solitude","Guidance"],
"major-10": ["Change","Opportunity","Cycles"],
"major-11": ["Justice","Balance","Judgment"],
"major-12": ["Sacrifice","Waiting","New Perspective"],
"major-13": ["Ending","Transformation","Rebirth"],
"major-14": ["Harmony","Balance","Moderation"],
"major-15": ["Bondage","Desire","Addiction"],
"major-16": ["Upheaval","Collapse","Awakening"],
"major-17": ["Hope","Healing","Serenity"],
"major-18": ["Illusion","Anxiety","Subconscious"],
"major-19": ["Success","Joy","Radiance"],
"major-20": ["Awakening","Calling","Decision"],
"major-21": ["Completion","Fulfillment","Integration"],
"wands-1": ["New Action","Creation","Opportunity"],
"wands-2": ["Planning","Decision","Vision"],
"wands-3": ["Expansion","Foresight","Waiting"],
"wands-4": ["Stability","Celebration","Harmony"],
"wands-5": ["Conflict","Competition","Friction"],
"wands-6": ["Victory","Recognition","Confidence"],
"wands-7": ["Defense","Perseverance","Challenge"],
"wands-8": ["Speed","Progress","Messages"],
"wands-9": ["Vigilance","Resilience","Fatigue"],
"wands-10": ["Burden","Responsibility","Endurance"],
"wands-p": ["Exploration","Messages","Enthusiasm"],
"wands-n": ["Action","Adventure","Drive"],
"wands-q": ["Confidence","Passion","Independence"],
"wands-k": ["Leadership","Vision","Boldness"],
"cups-1": ["New Feeling","Joy","Emotion"],
"cups-2": ["Union","Connection","Partnership"],
"cups-3": ["Celebration","Friendship","Sharing"],
"cups-4": ["Discontent","Apathy","Contemplation"],
"cups-5": ["Grief","Loss","Regret"],
"cups-6": ["Memory","Nostalgia","Innocence"],
"cups-7": ["Fantasy","Choice","Confusion"],
"cups-8": ["Letting Go","Search","Departure"],
"cups-9": ["Contentment","Enjoyment","Wish Fulfilled"],
"cups-10": ["Fulfillment","Family","Harmony"],
"cups-p": ["Imagination","Sensitivity","Messages"],
"cups-n": ["Romance","Idealism","Pursuit"],
"cups-q": ["Empathy","Intuition","Gentleness"],
"cups-k": ["Compassion","Kindness","Calm"],
"swords-1": ["Clarity","Decision","New Challenge"],
"swords-2": ["Stalemate","Avoidance","Balance"],
"swords-3": ["Sorrow","Loss","Pain"],
"swords-4": ["Rest","Contemplation","Recovery"],
"swords-5": ["Conflict","Hollow Victory","Opposition"],
"swords-6": ["Transition","Healing","Departure"],
"swords-7": ["Strategy","Secrecy","Going Alone"],
"swords-8": ["Restriction","Limitation","Powerlessness"],
"swords-9": ["Anxiety","Nightmares","Distress"],
"swords-10": ["Ending","Rock Bottom","Release"],
"swords-p": ["Observation","Vigilance","Messages"],
"swords-n": ["Decisiveness","Ambition","Drive"],
"swords-q": ["Rationality","Independence","Clarity"],
"swords-k": ["Intellect","Authority","Judgment"],
"pent-1": ["Prosperity","Opportunity","Practicality"],
"pent-2": ["Balance","Flexibility","Juggling"],
"pent-3": ["Cooperation","Skill","Building"],
"pent-4": ["Possession","Security","Conservatism"],
"pent-5": ["Lack","Hardship","Isolation"],
"pent-6": ["Giving & Receiving","Generosity","Balance"],
"pent-7": ["Assessment","Patience","Cultivation"],
"pent-8": ["Diligence","Refinement","Focus"],
"pent-9": ["Independence","Discipline","Achievement"],
"pent-10": ["Legacy","Wealth","Family"],
"pent-p": ["Learning","Practicality","Messages"],
"pent-n": ["Dependability","Responsibility","Diligence"],
"pent-q": ["Practicality","Nurturing","Security"],
"pent-k": ["Achievement","Stability","Wealth"],
}

def main():
    with io.open(SRC, "r", encoding="utf-8") as f:
        js = f.read()

    bak = SRC + ".before_keyen"
    if not os.path.exists(bak):
        shutil.copyfile(SRC, bak)

    count = 0
    for id_, arr in KEYEN.items():
        # 匹配 key:[...] 数组（可能跨行）
        pat = re.compile(
            r'(id:"%s"[^\n]*\n[^\n]*?key:\[)([^\]]*)(\])' % re.escape(id_)
        )
        m = pat.search(js)
        if not m:
            print("MISS", id_); continue
        # 检查是否已注入 keyEn
        after = js[m.end():m.end()+12]
        if after.lstrip().startswith(", keyEn") or "keyEn" in js[m.start():m.start()+80]:
            print("SKIP(exists)", id_); continue
        keyen_str = ', keyEn:["%s"]' % '","'.join(arr)
        js = js[:m.end()] + keyen_str + js[m.end():]
        count += 1

    with io.open(SRC, "w", encoding="utf-8") as f:
        f.write(js)
    print("injected keyEn:", count, "/", len(KEYEN))

if __name__ == "__main__":
    main()
