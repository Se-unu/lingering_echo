# -*- coding: utf-8 -*-
"""注入圣杯/宝剑/星币共 42 张的 upEn/revEn。以中文原文为锚点。"""
import re, io, shutil, os

SRC = r"D:/WorkBuddy/2026-12-01-17-33-46/tarot/data.js"

DATA = [
# 圣杯
("象征新感情与喜悦，代表情感的开端与丰沛的感受力。敞开心扉、接纳爱的可能，一段滋养的时光。",
 "象征情感的压抑或失落。或表现为感受受阻、内心枯竭。也可能指新的感情尚未成熟。",
 "Symbolizes new feeling and joy, representing the beginning of emotion and abundant sensitivity. Opening the heart, accepting the possibility of love, a nourishing time.",
 "Symbolizes suppressed or lost emotion. Or it may manifest as blocked feeling and inner drought. It may also indicate that a new feeling is not yet mature."),

("象征结合与情谊，代表平等而和谐的关系。互敬互爱、心意相通，情感或合作的结合。",
 "象征关系失衡或分离。或表现为沟通不畅、信任动摇。也可能指不欢而散、各自为政。",
 "Symbolizes union and affection, representing an equal and harmonious relationship. Mutual respect and love, hearts in accord, a bond of feeling or cooperation.",
 "Symbolizes an imbalanced relationship or separation. Or it may manifest as poor communication and shaken trust. It may also indicate parting unhappily, each going their own way."),

("象征欢庆与友谊，代表共享的喜悦与情感的支持。与亲近之人共同庆祝，情感联结紧密。",
 "象征过度放纵或友情的疏远。或表现为浮于表面的社交。也可能指乐极生悲、群体失和。",
 "Symbolizes celebration and friendship, representing shared joy and emotional support. Celebrating with those close, bonds deeply tied.",
 "Symbolizes over-indulgence or drifting friendship. Or it may manifest as superficial socializing. It may also indicate joy turning to sorrow, a group in discord."),

("象征不满与倦怠，代表对现状的冷淡与不满足。机会就在眼前却视而不见，沉溺于内心的疏离。",
 "象征走出倦怠、重新接纳。或表现为持续的不满与冷漠。也可能指错过的机会重新出现。",
 "Symbolizes discontent and apathy, representing coolness toward and dissatisfaction with the present. Opportunity lies before one yet is ignored, lost in inner detachment.",
 "Symbolizes emerging from apathy and accepting anew. Or it may manifest as persistent discontent and coldness. It may also indicate a missed opportunity reappearing."),

("象征悲伤与失落，代表对失去的哀悼。为倒下的东西哀伤，却忽略了仍然留存的部分。",
 "象征走出悲伤、重拾希望。或表现为沉溺于悔恨、难以释怀。也可能指被忽略的转机浮现。",
 "Symbolizes grief and loss, representing mourning for what is lost. Lamenting what has fallen while overlooking what still remains.",
 "Symbolizes moving out of grief and regaining hope. Or it may manifest as dwelling in regret, unable to let go. It may also indicate an overlooked turn emerging."),

("象征回忆与怀旧，代表对过去的眷恋与纯真的情感。重温往昔的美好，或来自旧识的馈赠。",
 "象征沉溺过去或走向未来。或表现为难以放下、活在回忆里。也可能指告别过去、重新出发。",
 "Symbolizes memory and nostalgia, representing attachment to the past and innocent affection. Reliving past beauty, or a gift from an old acquaintance.",
 "Symbolizes dwelling in the past or moving toward the future. Or it may manifest as being unable to let go, living in memory. It may also indicate bidding farewell to the past and starting anew."),

("象征幻想与选择，代表面对众多可能时的迷惑。愿望繁多而不切实际，需要辨明真实所需。",
 "象征从幻想中清醒、作出抉择。或表现为脱离现实、耽于空想。也可能指目标混乱、难以取舍。",
 "Symbolizes fantasy and choice, representing confusion before many possibilities. Desires many and unrealistic, requiring one to discern what is truly needed.",
 "Symbolizes waking from fantasy and making a choice. Or it may manifest as detachment from reality, indulging in daydreams. It may also indicate muddled goals, hard to decide."),

("象征舍弃与追寻，代表离开现状、寻求更深的满足。放下已有的，走向未知，去寻找缺失之物。",
 "象征犹豫不决或无法离开。或表现为留恋过去、不敢放手。也可能指半途而废、无功而返。",
 "Symbolizes letting go and seeking, representing leaving the present to seek deeper fulfillment. Setting down what one has, walking into the unknown to find what is missing.",
 "Symbolizes indecision or inability to leave. Or it may manifest as clinging to the past, not daring to let go. It may also indicate giving up halfway and returning empty-handed."),

("象征满足与享受，代表愿望达成、身心愉悦。安享成果，一段富足而自在的时光。",
 "象征满足背后的空虚或放纵。或表现为欲求不满、贪得无厌。也可能指表面的满足掩盖了缺憾。",
 "Symbolizes contentment and enjoyment, representing a wish fulfilled and ease of body and mind. Enjoying the fruits, a time of abundance and ease.",
 "Symbolizes emptiness or indulgence behind contentment. Or it may manifest as insatiable desire and greed. It may also indicate surface satisfaction masking a regret."),

("象征圆满与和谐，代表情感的巅峰与家庭的幸福。关系融洽、心愿达成，一片和睦的景象。",
 "象征家庭失和或理想破灭。或表现为表面的和谐、内在的疏离。也可能指幸福尚欠完整。",
 "Symbolizes fulfillment and harmony, representing the peak of emotion and family happiness. Relations in accord, wishes achieved, a scene of concord.",
 "Symbolizes family discord or a broken ideal. Or it may manifest as surface harmony and inner detachment. It may also indicate happiness not yet complete."),

("象征想象与敏感，代表细腻的感受力与艺术气质。带来情感上的讯息，心怀温柔与梦想。",
 "象征情绪化或逃避现实。或表现为过度敏感、缺乏安全感。也可能指讯息延迟、灵感受阻。",
 "Symbolizes imagination and sensitivity, representing delicate feeling and artistic temperament. Bringing emotional messages, gentle and dreamy at heart.",
 "Symbolizes emotionality or escaping reality. Or it may manifest as over-sensitivity and insecurity. It may also indicate delayed messages or blocked inspiration."),

("象征浪漫与理想，代表温柔而富有魅力的追求。带着理想与想象行动，追寻心灵上的契合。",
 "象征不切实际或情感漂浮。或表现为逃避现实、缺乏行动。也可能指理想破灭、热情消退。",
 "Symbolizes romance and idealism, representing a gentle, charming pursuit. Acting with ideals and imagination, seeking a meeting of souls.",
 "Symbolizes impracticality or floating emotion. Or it may manifest as escaping reality and lacking action. It may also indicate a shattered ideal and fading passion."),

("象征共情与直觉，代表温柔而深邃的情感力量。善于体察人心、富有同理心，是情感的守护者。",
 "象征情绪失控或过度敏感。或表现为情感封闭、冷漠疏离。也可能指沉溺于情绪、难以自拔。",
 "Symbolizes empathy and intuition, representing a gentle yet deep emotional power. Attuned to others, rich in compassion, a guardian of feeling.",
 "Symbolizes emotional loss of control or over-sensitivity. Or it may manifest as emotional closure and cold detachment. It may also indicate drowning in emotion, hard to escape."),

("象征包容与慈爱，代表成熟而沉稳的情感。驾驭情绪而不被其淹没，宽厚、体贴、值得信赖。",
 "象征情感的压抑或操控。或表现为冷漠、逃避情感。也可能指情绪化、喜怒无常。",
 "Symbolizes tolerance and kindness, representing mature, composed emotion. Mastering feeling without being overwhelmed, generous, considerate and trustworthy.",
 "Symbolizes suppressed or manipulative emotion. Or it may manifest as coldness and avoidance of feeling. It may also indicate moodiness and fickleness."),

# 宝剑
("象征清明与决断，代表理智的锋芒与清晰的认知。破除迷雾、直指真相，一个清醒的新开端。",
 "象征判断混乱或误用理智。或表现为迟疑不决、真相不明。也可能指决断带来伤害。",
 "Symbolizes clarity and decision, representing the edge of reason and clear cognition. Dispelling fog, pointing straight at truth, a lucid new beginning.",
 "Symbolizes confused judgment or misused reason. Or it may manifest as hesitation and an unclear truth. It may also indicate a decision that brings harm."),

("象征僵持与回避，代表面对抉择时的闭目不见。以暂时的平衡回避决定，维持表面的平静。",
 "象征僵局打破、必须抉择。或表现为更深的逃避与自我欺骗。也可能指信息浮现、真相逼近。",
 "Symbolizes stalemate and avoidance, representing shutting one's eyes before a choice. Postponing the decision through temporary balance, keeping a surface calm.",
 "Symbolizes the deadlock breaking and a decision becoming necessary. Or it may manifest as deeper avoidance and self-deception. It may also indicate information surfacing, truth drawing near."),

("象征明确而直接的伤害，指向心痛、分离与悲伤。伤痛来自真实的失去，无法回避，需要经历与接纳。",
 "象征悲伤被压抑或延迟消化，情绪未获释放。或表现为麻木、回避。也可能指伤痛正在愈合、走出低谷。",
 "Symbolizes clear, direct hurt, pointing to heartache, separation and sorrow. The pain comes from real loss, unavoidable, requiring experience and acceptance.",
 "Symbolizes suppressed or delayed grief, emotion unreleased. Or it may manifest as numbness and avoidance. It may also indicate the wound healing, emerging from the low point."),

("象征休息与沉思，代表暂时退避以恢复。停歇、静养，为下一阶段积蓄力量。",
 "象征无法休息或强制休养。或表现为精力耗尽、迟迟无法恢复。也可能指该静却静不下来。",
 "Symbolizes rest and contemplation, representing temporary withdrawal to recover. Pausing and resting, gathering strength for the next phase.",
 "Symbolizes inability to rest or forced recuperation. Or it may manifest as depleted energy, slow to recover. It may also indicate being unable to be still when stillness is needed."),

("象征冲突与无谓的胜利，代表损人而不利己的争执。表面得胜，实则失去更多。",
 "象征冲突的化解或旧怨重提。或表现为愿意和解、放下胜负。也可能指悔恨与自省。",
 "Symbolizes conflict and a hollow victory, representing a quarrel that harms others without benefiting oneself. Winning on the surface while losing more in truth.",
 "Symbolizes the resolution of conflict or old grievances resurfacing. Or it may manifest as willingness to reconcile and lay down the win-lose. It may also indicate remorse and self-examination."),

("象征过渡与疗愈，代表离开困境、走向平静。带着伤痛前行，朝向更安稳的彼岸。",
 "象征过渡受阻或难以离开。或表现为旧伤复发、情绪反复。也可能指无法放下过去。",
 "Symbolizes transition and healing, representing leaving difficulty and moving toward calm. Carrying the hurt forward, toward a safer shore.",
 "Symbolizes a blocked transition or difficulty leaving. Or it may manifest as old wounds reopening and emotions recurring. It may also indicate being unable to let go of the past."),

("象征策略与隐瞒，代表以计谋达成目的、独自行动。暗中进行，可能涉及不诚实。",
 "象征计谋败露或改过自新。或表现为自我欺骗、犹豫不决。也可能指摆脱隐瞒、坦白从宽。",
 "Symbolizes strategy and concealment, representing achieving an end by craft and acting alone. Done in secret, possibly involving dishonesty.",
 "Symbolizes a scheme exposed or a turn toward honesty. Or it may manifest as self-deception and hesitation. It may also indicate casting off concealment and confessing."),

("象征束缚与受限，代表自我设限、动弹不得。看似被困，实则束缚多来自内心。",
 "象征挣脱束缚、重获自由。或表现为更深的无力与恐惧。也可能指逐渐看清处境、寻求出路。",
 "Symbolizes bondage and restriction, representing self-imposed limits and immobility. Seemingly trapped, yet the bonds come mostly from within.",
 "Symbolizes breaking free and regaining freedom. Or it may manifest as deeper powerlessness and fear. It may also indicate gradually seeing the situation clearly and seeking a way out."),

("象征焦虑与痛苦，代表深陷恐惧、难以入眠。痛苦多来自内心，在深夜里被放大。",
 "象征痛苦加剧或开始缓解。或表现为无法摆脱的梦魇、陷入绝望。也可能指求助、寻求出口。",
 "Symbolizes anxiety and distress, representing being deep in fear, unable to sleep. The pain comes mostly from within, magnified in the night.",
 "Symbolizes pain intensifying or beginning to ease. Or it may manifest as inescapable nightmares and despair. It may also indicate seeking help, searching for an exit."),

("象征终结与低谷，代表彻底的结束与无可挽回的失败。跌至谷底，却也意味着再无更坏。",
 "象征谷底后的回升、痛苦过去。或表现为沉溺于失败、难以翻篇。也可能指最坏的时刻尚未结束。",
 "Symbolizes an ending and rock bottom, representing a complete close and irretrievable failure. Having fallen to the bottom, which also means nothing worse remains.",
 "Symbolizes rising after rock bottom, the pain passing. Or it may manifest as dwelling in failure, unable to turn the page. It may also indicate the worst is not yet over."),

("象征观察与警觉，代表敏锐的洞察与求知。带来思想上的讯息，保持警惕、不断探索。",
 "象征多疑或轻率。或表现为言语伤人、搬弄是非。也可能指讯息被误读、计划生变。",
 "Symbolizes observation and vigilance, representing keen insight and a thirst for knowledge. Bringing messages of the mind, staying alert, always exploring.",
 "Symbolizes suspicion or recklessness. Or it may manifest as hurtful words and gossip. It may also indicate misread messages and shifting plans."),

("象征果决与进取，代表迅捷的行动与明确的意图。直奔目标、毫不迟疑，却也容易过激。",
 "象征鲁莽或缺乏方向。或表现为冲动行事、树敌过多。也可能指行动受阻、进退失据。",
 "Symbolizes decisiveness and enterprise, representing swift action and clear intent. Heading straight for the goal without hesitation, yet prone to excess.",
 "Symbolizes recklessness or lack of direction. Or it may manifest as impulsive action and too many enemies. It may also indicate blocked action, at a loss whether to advance or retreat."),

("象征理性与独立，代表清醒的洞察与不受情绪左右的判断。冷静、公正、思路清晰。",
 "象征冷漠或偏见，理性走向刻薄。或表现为情绪化、失去判断。也可能指被误解、孤立。",
 "Symbolizes rationality and independence, representing clear insight and judgment unmoved by emotion. Calm, fair and clear-headed.",
 "Symbolizes coldness or prejudice, reason turning harsh. Or it may manifest as emotionality and lost judgment. It may also indicate being misunderstood and isolated."),

("象征理智与权威，代表以逻辑与原则作出公正判断。成熟、冷静、值得信赖的决策者。",
 "象征冷酷或独断。或表现为判断失当、滥用权力。也可能指过于理性、缺乏人情。",
 "Symbolizes intellect and authority, representing fair judgment through logic and principle. A mature, calm and trustworthy decision-maker.",
 "Symbolizes coldness or autocracy. Or it may manifest as poor judgment and abuse of power. It may also indicate excessive rationality and a lack of warmth."),

# 星币
("象征富足与机遇，代表物质层面的新开始。稳固、实在的根基，一个带来实际收益的机会。",
 "象征机遇被错失或根基不稳。或表现为物质上的拖延、缺乏安全感。也可能指机会虽在但把握不住。",
 "Symbolizes prosperity and opportunity, representing a new beginning on the material plane. A solid, tangible foundation, an opportunity that brings real gain.",
 "Symbolizes a missed opportunity or unstable foundation. Or it may manifest as material delay and insecurity. It may also indicate an opportunity present yet hard to grasp."),

("象征平衡与弹性，代表在变动中维持节奏。同时处理多项事务，需要灵活与协调。",
 "象征失衡或手忙脚乱。或表现为难以兼顾、顾此失彼。也可能指失去平衡、陷入混乱。",
 "Symbolizes balance and flexibility, representing keeping rhythm amid change. Handling several matters at once, requiring agility and coordination.",
 "Symbolizes imbalance or being overwhelmed. Or it may manifest as difficulty juggling, losing one thing while tending another. It may also indicate losing balance and falling into chaos."),

("象征合作与技艺，代表专业能力的运用与协同作业。各司其职、共同建造，成果扎实可见。",
 "象征合作不畅或技艺不足。或表现为缺乏协作、各行其是。也可能指工作质量被忽视。",
 "Symbolizes cooperation and skill, representing the exercise of expertise and joint work. Each doing their part, building together, the result solid and visible.",
 "Symbolizes poor cooperation or insufficient skill. Or it may manifest as lack of coordination, each going their own way. It may also indicate overlooked workmanship."),

("象征占有与稳固，代表对资源的牢牢掌控。执着于守住已有之物，追求安定与安全。",
 "象征过度守成或失去掌控。或表现为吝啬、不愿付出。也可能指放下执念、松手分享。",
 "Symbolizes possession and security, representing firm control over resources. Clinging to what one has, seeking stability and safety.",
 "Symbolizes excessive conservatism or loss of control. Or it may manifest as stinginess and unwillingness to give. It may also indicate letting go of attachment and sharing."),

("象征匮乏与困顿，代表物质或精神上的贫乏。身处艰难、孤立无援，却也近在援助之旁而不自知。",
 "象征走出困境、重获支撑。或表现为更深的困顿、拒绝帮助。也可能指难关将过、曙光初现。",
 "Symbolizes lack and hardship, representing poverty of body or spirit. In difficulty and isolated, yet standing near help without knowing it.",
 "Symbolizes emerging from difficulty and regaining support. Or it may manifest as deeper hardship and refusal of help. It may also indicate the hard time passing, dawn appearing."),

("象征施与受，代表资源的流动与公平的分配。给予与接受、扶持与感恩之间的平衡。",
 "象征失衡的施受或不公。或表现为吝于付出、施舍带条件。也可能指受制于人、依赖施舍。",
 "Symbolizes giving and receiving, representing the flow of resources and fair distribution. The balance between giving and accepting, support and gratitude.",
 "Symbolizes imbalanced give-and-take or injustice. Or it may manifest as grudging generosity and conditional charity. It may also indicate being beholden to others, dependent on handouts."),

("象征评估与耐心，代表耕耘后的审视。成果初现，需要评估投入与回报，决定继续或调整。",
 "象征投入无果或急于求成。或表现为对成果失望、缺乏耐心。也可能指劳而无获、白费心力。",
 "Symbolizes assessment and patience, representing review after cultivation. Results beginning to show, requiring an evaluation of input and return, deciding to continue or adjust.",
 "Symbolizes fruitless effort or rushing for results. Or it may manifest as disappointment in the outcome and impatience. It may also indicate toil without harvest, wasted effort."),

("象征勤勉与精进，代表专注的投入与技能的磨练。踏实努力、精益求精，积累扎实的成果。",
 "象征懈怠或急功近利。或表现为缺乏耐心、半途而废。也可能指重复劳动、缺乏成长。",
 "Symbolizes diligence and refinement, representing focused effort and the honing of skill. Steady work, striving for excellence, accumulating solid results.",
 "Symbolizes slackness or seeking quick gains. Or it may manifest as impatience and giving up halfway. It may also indicate repetitive labor without growth."),

("象征独立与自律，代表凭借自身努力获得的成就。自给自足、从容优雅，享受成果而不依赖他人。",
 "象征过度的自我要求或孤立。或表现为挥霍成果、缺乏自律。也可能指成就感失落、难以满足。",
 "Symbolizes independence and self-discipline, representing achievement won through one's own effort. Self-sufficient, poised and graceful, enjoying the fruits without relying on others.",
 "Symbolizes excessive self-demand or isolation. Or it may manifest as squandering the fruits and lacking discipline. It may also indicate lost fulfillment, hard to satisfy."),

("象征传承与富足，代表长期积累的成果与家族的稳固。物质充裕、根基深厚，惠及后代。",
 "象征家业不稳或传承断裂。或表现为物质负担、家族纷争。也可能指财务问题、根基动摇。",
 "Symbolizes legacy and wealth, representing long-accumulated results and family stability. Material abundance, deep roots, benefiting later generations.",
 "Symbolizes an unstable estate or a broken lineage. Or it may manifest as material burden and family strife. It may also indicate financial trouble and shaken foundations."),

("象征学习与务实，代表脚踏实地地积累。带来现实层面的讯息，专注、可靠、勤奋。",
 "象征怠惰或脱离实际。或表现为缺乏专注、半途而废。也可能指机会流失、进展缓慢。",
 "Symbolizes learning and practicality, representing down-to-earth accumulation. Bringing messages on the material plane, focused, dependable and diligent.",
 "Symbolizes idleness or being out of touch with reality. Or it may manifest as lack of focus and giving up halfway. It may also indicate lost opportunity and slow progress."),

("象征踏实与责任，代表稳重而可靠的推进。勤恳务实、坚持不懈，一步一个脚印。",
 "象征停滞或过度保守。或表现为墨守成规、不愿改变。也可能指懒散、拖延。",
 "Symbolizes dependability and responsibility, representing steady, reliable progress. Diligent and pragmatic, persevering step by step.",
 "Symbolizes stagnation or excessive conservatism. Or it may manifest as clinging to routine and resisting change. It may also indicate laziness and delay."),

("象征务实与滋养，代表安稳而富足的生活。善于经营、照顾周全，营造舒适与丰饶。",
 "象征忽视自我或过度操劳。或表现为物质至上、缺乏温度。也可能指家庭失和、照顾失衡。",
 "Symbolizes practicality and nurturing, representing a secure and prosperous life. Skilled in managing and thorough in care, creating comfort and abundance.",
 "Symbolizes neglecting oneself or overworking. Or it may manifest as materialism without warmth. It may also indicate family discord and imbalanced care."),

("象征成就与稳健，代表成熟而务实的经营。善于积累、值得信赖，成就稳固而丰厚。",
 "象征固执或贪婪。或表现为经营失当、守旧不前。也可能指重利轻义、缺乏远见。",
 "Symbolizes achievement and stability, representing mature, pragmatic management. Skilled in accumulation and trustworthy, the achievement solid and abundant.",
 "Symbolizes stubbornness or greed. Or it may manifest as mismanagement and resistance to progress. It may also indicate valuing profit over principle and lacking vision."),
]

def main():
    with io.open(SRC, "r", encoding="utf-8") as f:
        js = f.read()

    bak = SRC + ".before_upen"
    if not os.path.exists(bak):
        shutil.copyfile(SRC, bak)

    count = 0
    for up_cn, rev_cn, upEn, revEn in DATA:
        idx = js.find('up:"%s"' % up_cn)
        if idx < 0:
            print("MISS up:", up_cn[:12]); continue
        end = js.find('"', idx + 4 + len(up_cn))
        if end < 0:
            print("MISS end up:", up_cn[:12]); continue
        if "upEn" in js[idx-40:idx]:
            print("SKIP upEn:", up_cn[:12]); continue
        js = js[:end+1] + ', upEn:"%s"' % upEn + js[end+1:]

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
