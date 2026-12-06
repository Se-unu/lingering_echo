# -*- coding: utf-8 -*-
"""给 data.js 注入 upEn/revEn。以中文 up/rev 原文为唯一锚点匹配。
客观手册体英文，与中文严格对应。
幂等：若已存在 upEn 则跳过。
"""
import re, io, shutil, os

SRC = r"D:/WorkBuddy/2026-12-01-17-33-46/tarot/data.js"

# (中文 up 原文, 中文 rev 原文, upEn, revEn)
DATA = [
# 大阿卡纳
("象征新的开始，尚未定型，蕴含无限可能。代表出发的勇气与对未知的信任，也提示准备尚不充分。处于旅途的起点，方向未明，一切皆可发生。",
 "象征轻率与鲁莽，将冲动当作勇气，缺乏计划。或表现为裹足不前，因过度谨慎而错失时机。也可能漂泊不定，难以安定。",
 "Symbolizes a new beginning, not yet formed, holding unlimited potential. It represents the courage to set out and trust in the unknown, while also hinting that preparation is incomplete. At the starting point of a journey, direction unclear, anything may happen.",
 "Symbolizes recklessness, mistaking impulse for courage and lacking a plan. Or it may manifest as hesitation, missing opportunity through excessive caution. It may also indicate restlessness, unable to settle."),

("象征创造力与潜能，代表万事俱备、可以展开行动。沟通天意与现实的桥梁，将想法化为现实，具备实现目标所需的资源与能力。",
 "象征才能被误用或流于空谈，力量未能落实。或表现为欺骗、操纵与不诚实。也可能缺乏方向，徒有工具而无行动。",
 "Symbolizes creativity and potential, representing readiness and the power to act. A bridge between heaven and earth, turning ideas into reality, possessing the resources and ability needed to achieve the goal.",
 "Symbolizes talent misused or wasted in empty talk, power left unrealized. Or it may manifest as deception, manipulation and dishonesty. It may also indicate a lack of direction, tools without action."),

("象征内在的智慧与直觉，代表隐藏的真理与潜意识的力量。处于观察而非行动的阶段，答案来自内心而非外求，需要静待与倾听。",
 "象征忽视直觉、压抑内在的声音。或表现为情绪波动、秘密泄露。也可能过度依赖表面信息，与内心失联。",
 "Symbolizes inner wisdom and intuition, representing hidden truth and the power of the subconscious. A stage of observation rather than action, the answer comes from within rather than without, requiring stillness and listening.",
 "Symbolizes ignoring intuition and suppressing the inner voice. Or it may manifest as emotional turbulence or a leaked secret. It may also indicate over-reliance on surface information, disconnected from the inner self."),

("象征丰饶、生长与创造，代表母性的滋养与自然的富足。事物处于成长与繁荣之中，生命力旺盛，成果丰硕。",
 "象征创造力受阻或过度依赖他人。或表现为忽视自我、情绪压抑。也可能指过度溺爱或资源被浪费。",
 "Symbolizes abundance, growth and creation, representing maternal nurturing and natural plenty. Matters are in a state of growth and prosperity, full of vitality, bearing rich fruit.",
 "Symbolizes blocked creativity or over-dependence on others. Or it may manifest as neglecting the self or suppressing emotion. It may also indicate over-indulgence or wasted resources."),

("象征秩序、权威与结构，代表领导力与掌控力。通过规则与纪律建立稳定，承担责任的成熟力量。",
 "象征权威的滥用或僵化，控制欲过强。或表现为软弱、缺乏决断，无法承担责任。也可能指与权威的冲突。",
 "Symbolizes order, authority and structure, representing leadership and control. Stability is built through rules and discipline, a mature force that bears responsibility.",
 "Symbolizes abuse or rigidity of authority, an excessive need to control. Or it may manifest as weakness and indecision, unable to bear responsibility. It may also indicate conflict with authority."),

("象征传统、信仰与制度，代表正统的规范与精神引导。遵循既有的体系与教义，寻求权威的指引与群体的归属。",
 "象征对传统的质疑或僵化地固守教条。或表现为独立于体制之外、挑战权威。也可能指精神上的迷茫与不信。",
 "Symbolizes tradition, faith and institution, representing orthodox norms and spiritual guidance. Following an established system and doctrine, seeking authoritative guidance and a sense of belonging.",
 "Symbolizes questioning tradition or rigidly clinging to dogma. Or it may manifest as independence outside the system, challenging authority. It may also indicate spiritual confusion and disbelief."),

("象征爱与结合，也代表重大的选择。指情感的联结、价值的契合，或需要在两条道路之间作出决定。",
 "象征关系的不和谐、价值冲突，或选择错误。或表现为分离、缺乏承诺。也可能指逃避面对内心真正的渴望。",
 "Symbolizes love and union, and also a momentous choice. It refers to emotional bond and shared values, or the need to decide between two paths.",
 "Symbolizes disharmony in relationship, conflicting values, or a wrong choice. Or it may manifest as separation or lack of commitment. It may also indicate avoiding one's true inner desire."),

("象征意志力与自律，代表通过掌控相反的力量而取胜。凭借决心与方向感克服障碍，走向成功。",
 "象征失控或方向迷失，意志涣散。或表现为蛮力硬闯、缺乏自律。也可能指进展受阻、胜利被拖延。",
 "Symbolizes willpower and self-discipline, representing victory through mastering opposing forces. Overcoming obstacles by determination and a sense of direction, moving toward success.",
 "Symbolizes loss of control or a lost direction, scattered will. Or it may manifest as forcing one's way through, lacking discipline. It may also indicate stalled progress or delayed victory."),

("象征以柔克刚的力量，代表勇气、耐心与内在的坚定。不是压制而是安抚，以温和化解野性。",
 "象征内在力量的缺失，自我怀疑与恐惧。或表现为蛮力逞强、情绪失控。也可能指缺乏耐心，难以坚持。",
 "Symbolizes strength that overcomes the hard with the soft, representing courage, patience and inner firmness. Not suppression but gentling, taming wildness through gentleness.",
 "Symbolizes a lack of inner strength, self-doubt and fear. Or it may manifest as brute force or loss of emotional control. It may also indicate impatience and difficulty persisting."),

("象征内省、孤独与寻求，代表退隐以寻求内在的真理。独处、深思，寻找精神上的方向与答案。",
 "象征过度的孤立与封闭，脱离人群。或表现为拒绝指引、固执己见。也可能指走出孤独、重新接触外界。",
 "Symbolizes introspection, solitude and seeking, representing withdrawal in search of inner truth. Being alone, deep reflection, seeking spiritual direction and answers.",
 "Symbolizes excessive isolation and withdrawal from others. Or it may manifest as refusing guidance and clinging to one's own view. It may also indicate emerging from solitude to reconnect with the world."),

("象征命运的变化与转机，代表不可控的转折点。局势正在变动，机遇与风险并存，循环进入新的阶段。",
 "象征时运不济或变化受阻。或表现为抗拒改变、被命运摆布。也可能指转机将至，但尚未显现。",
 "Symbolizes change and a turning point of fate, representing an uncontrollable pivot. The situation is shifting, opportunity and risk coexisting, the cycle entering a new phase.",
 "Symbolizes poor fortune or blocked change. Or it may manifest as resisting change, at the mercy of fate. It may also indicate that a turning point is approaching but not yet visible."),

("象征公正、平衡与真理，代表公平的裁决与清晰的判断。权衡利弊，以理性作出正确的决定。",
 "象征不公、偏见或失衡。或表现为逃避责任、判断失误。也可能指不诚实、法律纠纷。",
 "Symbolizes justice, balance and truth, representing fair judgment and clear discernment. Weighing pros and cons, making the right decision through reason.",
 "Symbolizes injustice, bias or imbalance. Or it may manifest as evading responsibility or poor judgment. It may also indicate dishonesty or legal disputes."),

("象征牺牲、等待与放下，代表以不同的视角看待事物。主动的暂停与退让，为了更高的意义而付出。",
 "象征无谓的牺牲或停滞不前。或表现为抗拒改变、无法放下。也可能指不愿等待、急于求成。",
 "Symbolizes sacrifice, waiting and letting go, representing seeing things from a different angle. A voluntary pause and yielding, paying for a higher meaning.",
 "Symbolizes pointless sacrifice or stagnation. Or it may manifest as resisting change, unable to let go. It may also indicate unwillingness to wait, rushing for results."),

("象征结束、转变与重生，代表一个阶段的终结。旧有形式的消解，为新的开始腾出空间。",
 "象征抗拒结束、拖延转变。或表现为停滞与腐朽，旧事物迟迟不去。也可能指转变的过程尚未完成。",
 "Symbolizes ending, transformation and rebirth, representing the close of a phase. The dissolution of old forms, making room for a new beginning.",
 "Symbolizes resisting an ending and delaying transformation. Or it may manifest as stagnation and decay, the old refusing to leave. It may also indicate the process of change not yet complete."),

("象征调和、平衡与适度，代表对立面的融合。以耐心与节制达成和谐，循序渐进、恰到好处。",
 "象征失衡、过度或失调。或表现为急躁、缺乏节制。也可能指对立无法调和、关系紧张。",
 "Symbolizes temperance, balance and moderation, representing the fusion of opposites. Achieving harmony through patience and restraint, gradual and measured.",
 "Symbolizes imbalance, excess or disharmony. Or it may manifest as impatience and lack of moderation. It may also indicate opposites that cannot reconcile, strained relations."),

("象征束缚、欲望与沉迷，代表被物质或欲望所困。明知不自由却难以挣脱，陷入习惯性的沉溺。",
 "象征觉察束缚、开始挣脱。或表现为更深层的堕落、无力自拔。也可能指从欲望中清醒、重获自由。",
 "Symbolizes bondage, desire and obsession, representing being trapped by material or carnal craving. Knowing one is not free yet unable to break loose, falling into habitual indulgence.",
 "Symbolizes awareness of bondage and beginning to break free. Or it may manifest as deeper corruption, unable to escape. It may also indicate waking from desire and regaining freedom."),

("象征突如其来的剧变与崩塌，代表既有结构的瓦解。虚假的根基被摧毁，虽痛苦却是必要的觉醒。",
 "象征对灾难的恐惧或延缓必然的改变。或表现为内在的崩塌、信念动摇。也可能指灾后重建、危机缓和。",
 "Symbolizes sudden upheaval and collapse, representing the dismantling of an existing structure. False foundations are destroyed; painful yet a necessary awakening.",
 "Symbolizes fear of disaster or delaying inevitable change. Or it may manifest as inner collapse, shaken conviction. It may also indicate rebuilding after the fall, easing of the crisis."),

("象征希望、疗愈与信心，代表困境后的平静与新生。内心的澄明，相信未来、安于当下。",
 "象征希望渺茫、信心动摇。或表现为消极悲观、自我怀疑。也可能指疗愈受阻、难以平静。",
 "Symbolizes hope, healing and faith, representing calm and renewal after hardship. Inner clarity, trusting the future, at peace with the present.",
 "Symbolizes dimming hope and shaken faith. Or it may manifest as pessimism and self-doubt. It may also indicate blocked healing, difficulty finding peace."),

("象征幻觉、不安与潜意识，代表看不清的迷雾与隐藏的情绪。真相模糊，需要深入内心辨明。",
 "象征迷雾散去、真相浮现。或表现为更深的自欺与恐惧。也可能指情绪波动、焦虑缓解。",
 "Symbolizes illusion, unease and the subconscious, representing an unclear fog and hidden emotions. The truth is blurred, requiring one to go inward to discern it.",
 "Symbolizes the fog lifting and the truth emerging. Or it may manifest as deeper self-deception and fear. It may also indicate emotional fluctuation, easing anxiety."),

("象征成功、快乐与光明，代表坦荡的喜悦与充沛的活力。一切都清晰可见，成就与满足。",
 "象征快乐受阻或过度乐观。或表现为成功延迟、缺乏自信。也可能指表面的快乐掩盖了问题。",
 "Symbolizes success, joy and radiance, representing open delight and abundant vitality. Everything is clearly visible, achievement and contentment.",
 "Symbolizes blocked joy or excessive optimism. Or it may manifest as delayed success or lack of confidence. It may also indicate surface happiness masking a problem."),

("象征觉醒、召唤与重生，代表被唤醒的觉悟与重要的决定。回顾过往，接受召唤，走向新的阶段。",
 "象征逃避召唤、拒绝面对。或表现为自我怀疑、错失良机。也可能指沉溺于过去、无法释怀。",
 "Symbolizes awakening, a calling and rebirth, representing an awakened consciousness and an important decision. Reviewing the past, answering the call, moving into a new phase.",
 "Symbolizes evading the call and refusing to face it. Or it may manifest as self-doubt and missed opportunity. It may also indicate dwelling on the past, unable to let go."),

("象征完成、圆满与整合，代表一个周期的终结与成就。各方面达成和谐，旅程圆满。",
 "象征接近完成但尚未圆满，或有缺失。或表现为功亏一篑、无法收尾。也可能指停滞在终点、难以开始新的旅程。",
 "Symbolizes completion, fulfillment and integration, representing the close and achievement of a cycle. All aspects in harmony, the journey complete.",
 "Symbolizes near-completion that is not yet whole, or something missing. Or it may manifest as falling short at the last step, unable to finish. It may also indicate stagnation at the end, hard to begin anew."),

# 权杖
("象征新的开始与创造，代表一个行动或计划的开端。充满潜能与活力，是着手新事物的契机。",
 "象征起步受阻或动力不足。或表现为计划延宕、缺乏热情。也可能指新方向尚未明确。",
 "Symbolizes a new beginning and creation, representing the start of an action or plan. Full of potential and vitality, an opportunity to begin something new.",
 "Symbolizes a hindered start or insufficient drive. Or it may manifest as delayed plans or waning enthusiasm. It may also indicate that the new direction is not yet clear."),

("象征规划与决策，代表放眼未来、权衡方向。已握有资源与视野，正谋划下一步的扩展。",
 "象征犹豫不决或目光受限。或表现为缺乏规划、错失时机。也可能指惧怕离开现状、不敢冒险。",
 "Symbolizes planning and decision, representing looking to the future and weighing directions. Possessing resources and vision, planning the next step of expansion.",
 "Symbolizes indecision or a limited view. Or it may manifest as lack of planning and missed opportunity. It may also indicate fear of leaving the status quo, not daring to take risks."),

("象征扩展与远见，代表初步的成功与更远的展望。已有所布局，等待成果，视野投向更广阔的未来。",
 "象征进展延迟或合作受阻。或表现为目光短浅、缺乏远见。也可能指时机未到、成果未回。",
 "Symbolizes expansion and foresight, representing initial success and a longer view. Having laid the groundwork, awaiting results, eyes set on a broader future.",
 "Symbolizes delayed progress or blocked cooperation. Or it may manifest as shortsightedness and lack of vision. It may also indicate that the time is not yet ripe, results not yet returned."),

("象征稳固与和谐，代表阶段性的完成与安定。基础已立，值得庆祝，一段平和富足的时期。",
 "象征根基不稳或庆祝中断。或表现为家庭失和、缺乏安定。也可能指幸福短暂、尚欠稳固。",
 "Symbolizes stability and harmony, representing a stage of completion and security. The foundation is laid, worthy of celebration, a period of peace and plenty.",
 "Symbolizes an unstable foundation or interrupted celebration. Or it may manifest as family discord and lack of security. It may also indicate happiness that is brief and not yet firm."),

("象征冲突与竞争，代表多方意见的碰撞与争执。处于混乱的对抗之中，是磨合而非致命的争斗。",
 "象征冲突平息或逃避竞争。或表现为内部的混乱、无谓的争执。也可能指分歧被搁置而非解决。",
 "Symbolizes conflict and competition, representing the clash and quarrel of many opinions. A state of chaotic confrontation, friction rather than a fatal struggle.",
 "Symbolizes conflict subsiding or evading competition. Or it may manifest as inner chaos and pointless quarrels. It may also indicate differences shelved rather than resolved."),

("象征胜利与认可，代表努力得到回报、声誉提升。经过奋斗而获得的成功与荣耀。",
 "象征胜利延迟或名不副实。或表现为骄傲自满、好大喜功。也可能指缺乏自信、不敢领受成功。",
 "Symbolizes victory and recognition, representing effort rewarded and reputation rising. Success and honor won through struggle.",
 "Symbolizes delayed victory or undeserved fame. Or it may manifest as arrogance and vainglory. It may also indicate lack of confidence, not daring to receive success."),

("象征坚守与防御，代表面对挑战时的坚持。身处有利位置，抵御来自各方的压力，不轻易退让。",
 "象征难以招架或孤立无援。或表现为放弃抵抗、疲惫不堪。也可能指过度防御、处处设防。",
 "Symbolizes holding one's ground and defense, representing persistence in the face of challenge. In a favorable position, resisting pressure from all sides, not yielding easily.",
 "Symbolizes being overwhelmed or isolated. Or it may manifest as giving up resistance, exhausted. It may also indicate over-defensiveness, guarded on every side."),

("象征迅速与进展，代表事情加速推进、消息将至。行动顺畅，目标快速接近，变化来得突然。",
 "象征延迟或失控。或表现为欲速不达、仓促行事。也可能指讯息迟滞、计划受阻。",
 "Symbolizes speed and progress, representing matters accelerating and news arriving. Action flows smoothly, the goal approaching fast, change coming suddenly.",
 "Symbolizes delay or loss of control. Or it may manifest as haste that defeats the purpose, acting recklessly. It may also indicate delayed news or blocked plans."),

("象征警觉与坚守，代表经历考验后的谨慎。身处戒备之中，防备再次受伤，也保持着最后的底线。",
 "象征过度防备或疲惫不堪。或表现为孤立、多疑。也可能指终于可以卸下防备、稍作喘息。",
 "Symbolizes vigilance and standing firm, representing caution after trials. On guard, wary of being hurt again, yet holding the last line.",
 "Symbolizes over-defensiveness or exhaustion. Or it may manifest as isolation and suspicion. It may also indicate that one can finally lower one's guard and breathe."),

("象征重负与责任，代表负荷过重却仍在坚持。承担过多，临近极限，付出沉重而暂时看不到回报。",
 "象征难以承受或不愿放下。或表现为过度操劳、精疲力竭。也可能指卸下重担、重新分配责任。",
 "Symbolizes burden and responsibility, representing an over-heavy load borne through persistence. Taking on too much, near the limit, the cost heavy with no visible return yet.",
 "Symbolizes being unable to bear or unwilling to let go. Or it may manifest as overwork and exhaustion. It may also indicate laying down the burden and redistributing responsibility."),

("象征探索与热忱，代表充满好奇的新鲜视角。带着热情尝试新事物，是讯息与机会的带来者。",
 "象征兴趣难以持续或缺乏方向。或表现为冲动、善变。也可能指迟疑不决、错过讯息。",
 "Symbolizes exploration and enthusiasm, representing a fresh, curious perspective. Trying new things with passion, a bearer of messages and opportunities.",
 "Symbolizes interests that are hard to sustain or a lack of direction. Or it may manifest as impulsiveness and fickleness. It may also indicate hesitation, missing the message."),

("象征行动与冒险，代表热情而冲动的进取。果断、有活力，勇往直前，但也欠考虑。",
 "象征鲁莽或行动受挫。或表现为虎头蛇尾、半途而废。也可能指冲动带来的延误与阻碍。",
 "Symbolizes action and adventure, representing passionate, impulsive enterprise. Decisive and energetic, charging ahead, though without much forethought.",
 "Symbolizes recklessness or thwarted action. Or it may manifest as starting strong but fading, giving up halfway. It may also indicate delays and obstacles caused by impulse."),

("象征自信与热情，代表阳光、独立而坚定的力量。充满魅力与活力，能鼓舞他人，坚守自我。",
 "象征嫉妒或强势，热情失控。或表现为缺乏自信、情绪化。也可能指咄咄逼人、难以合作。",
 "Symbolizes confidence and passion, representing a warm, independent and resolute force. Charismatic and vital, able to inspire others while holding to herself.",
 "Symbolizes jealousy or overbearing passion out of control. Or it may manifest as lack of confidence and emotionality. It may also indicate being aggressive, hard to cooperate with."),

("象征领导与远见，代表成熟而富有魄力的开创力量。有担当、有胆识，能带领众人开创新局。",
 "象征专断或好大喜功。或表现为优柔寡断、缺乏魄力。也可能指刚愎自用、难以听取意见。",
 "Symbolizes leadership and vision, representing a mature, bold creative force. Responsible and courageous, able to lead others to break new ground.",
 "Symbolizes autocracy or vainglory. Or it may manifest as indecision and lack of boldness. It may also indicate stubbornness, unwilling to heed advice."),
]

def main():
    with io.open(SRC, "r", encoding="utf-8") as f:
        js = f.read()

    bak = SRC + ".before_upen"
    if not os.path.exists(bak):
        shutil.copyfile(SRC, bak)

    count = 0
    for up_cn, rev_cn, upEn, revEn in DATA:
        # 以 up 中文为锚点
        idx = js.find('up:"%s"' % up_cn)
        if idx < 0:
            print("MISS up:", up_cn[:12]); continue
        # 找到 up 值结束的引号
        end = js.find('"', idx + 4 + len(up_cn))
        if end < 0:
            print("MISS end up:", up_cn[:12]); continue
        if "upEn" in js[idx-40:idx]:
            print("SKIP upEn:", up_cn[:12]); continue
        js = js[:end+1] + ', upEn:"%s"' % upEn + js[end+1:]

        # rev 锚点
        idx2 = js.find('rev:"%s"' % rev_cn)
        if idx2 < 0:
            print("MISS rev:", rev_cn[:12]); continue
        end2 = js.find('"', idx2 + 5 + len(rev_cn))
        if end2 < 0:
            print("MISS end rev:", rev_cn[:12]); continue
        js = js[:end2+1] + ', revEn:"%s"' % revEn + js[end2+1:]
        count += 1

    with io.open(SRC, "w", encoding="utf-8") as f:
        f.write(js)
    print("injected:", count, "/", len(DATA))

if __name__ == "__main__":
    main()
