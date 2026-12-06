/* 月山 · 塔罗牌义数据
   字段：id 唯一标识 / num 编号 / name 中文名 / en 英文名 / suit 花色
        key 关键词 / sym 画面（元素｜暗示） / up 正位 / rev 逆位
        poem 早期草稿，已不参与渲染，正式意象见 notes.js
   说明：key、sym、up、rev 由《塔罗葵花宝典》《Tarot释义》《伟特系卡牌释义》归纳；
        不作预测之用。 */

window.TAROT = [

/* ============ 大阿卡纳 22 ============ */

{
  id:"major-0", num:"0", name:"愚人", en:"The Fool", suit:"major",
  key:["开始", "冒险", "天真"], keyEn:["Beginnings","Adventure","Innocence"],
  sym:["崖边｜站在悬崖边缘，脚下是深渊。象征未知的前方与潜在的风险。", "红帽与红羽｜头戴红帽，插一根红羽毛。象征热情与生命的活力。", "白玫瑰｜手持一朵白玫瑰。白色象征纯洁，玫瑰象征热情。", "权杖与包袱｜肩扛权杖，杖尾系着包袱。象征力量与随身携带的经验。", "脚边白狗｜一只小白狗相伴。象征本能与忠诚。", "彩衣｜身着色彩斑斓的衣裳。象征自由与不受拘束。", "远山与白日｜背景有远山与白日。象征前方的旅程与未知。", "编号零｜编号为 0。象征无限的可能与尚未定型。"],
      symEn:["Cliff's edge｜Stands at the cliff's edge, the abyss below. Symbolizes the unknown ahead and hidden risk.","Red hat & red feather｜Wears a red hat with a red feather. Symbolizes passion and the vitality of life.","White rose｜Holds a white rose. White symbolizes purity, the rose passion.","Staff & bundle｜Carries a staff over the shoulder, a bundle tied to its end. Symbolizes strength and experience carried along.","White dog at heel｜A small white dog keeps company. Symbolizes instinct and loyalty.","Colorful robe｜Wears colorful clothing. Symbolizes freedom and being unbound.","Distant mountains & white sun｜Distant mountains and a white sun in the background. Symbolizes the journey ahead and the unknown.","Number zero｜Numbered 0. Symbolizes unlimited potential and not yet being formed."],
    up:"象征新的开始，尚未定型，蕴含无限可能。代表出发的勇气与对未知的信任，也提示准备尚不充分。处于旅途的起点，方向未明，一切皆可发生。", upEn:"Symbolizes a new beginning, not yet formed, holding unlimited potential. It represents the courage to set out and trust in the unknown, while also hinting that preparation is incomplete. At the starting point of a journey, direction unclear, anything may happen.",
  rev:"象征轻率与鲁莽，将冲动当作勇气，缺乏计划。或表现为裹足不前，因过度谨慎而错失时机。也可能漂泊不定，难以安定。", revEn:"Symbolizes recklessness, mistaking impulse for courage and lacking a plan. Or it may manifest as hesitation, missing opportunity through excessive caution. It may also indicate restlessness, unable to settle.",
  poem:[
    "悬崖边上 只带一朵白玫瑰",
    "狗在叫 太阳很白",
    "他们说前面没有路",
    "我看看脚下 觉得路可以自己长出来"
  ]
},
{
  id:"major-1", num:"I", name:"魔术师", en:"The Magician", suit:"major",
  key:["创造", "沟通", "行动"], keyEn:["Creation","Communication","Action"],
  sym:["一手指天指地｜右手指天，左手指地。象征连接天界与人间的桥梁。", "桌上四器｜桌上有权杖、圣杯、宝剑、星币。象征四种要素的齐备。", "头顶倒八｜头顶有一个横置的无限符号。象征无穷的力量。", "腰间青蛇｜腰间缠绕一条蛇。象征智慧与启发。", "内白外红｜白色内衫，红色外袍。象征纯净的内在与热情的外在。", "玫瑰与百合｜身前有红玫瑰与白百合。象征热情与智慧。"],
      symEn:["One hand up, one down｜Right hand points to heaven, left to earth. Symbolizes the bridge between heaven and the human world.","Four tools on the table｜Wand, cup, sword and coin rest on the table. Symbolizes the four elements all in readiness.","Infinity above the head｜An infinity symbol hovers above the head. Symbolizes boundless power.","Serpent at the waist｜A serpent coils at the waist. Symbolizes wisdom and inspiration.","White inside, red outside｜White under-garment, red outer robe. Symbolizes a pure inner self and passionate exterior.","Rose & lily｜Red roses and white lilies before him. Symbolizes passion and wisdom."],
    up:"象征创造力与潜能，代表万事俱备、可以展开行动。沟通天意与现实的桥梁，将想法化为现实，具备实现目标所需的资源与能力。", upEn:"Symbolizes creativity and potential, representing readiness and the power to act. A bridge between heaven and earth, turning ideas into reality, possessing the resources and ability needed to achieve the goal.",
  rev:"象征才能被误用或流于空谈，力量未能落实。或表现为欺骗、操纵与不诚实。也可能缺乏方向，徒有工具而无行动。", revEn:"Symbolizes talent misused or wasted in empty talk, power left unrealized. Or it may manifest as deception, manipulation and dishonesty. It may also indicate a lack of direction, tools without action.",
  poem:[
    "一手指天 一指点地",
    "桌上四样东西 早已备齐",
    "∞横在头顶 像一句许可",
    "不是我不会 是我还没点头"
  ]
},
{
  id:"major-2", num:"II", name:"女祭司", en:"The High Priestess", suit:"major",
  key:["直觉", "静止", "内在"], keyEn:["Intuition","Stillness","Inner"],
  sym:["黑白双柱｜身后一黑一白两根柱子，上刻 B 与 J。象征对立的二元。", "新月冠｜头戴新月形的头冠。象征女神的印记。", "膝上卷轴｜膝上放着一卷写有 TORA 的卷轴。象征深奥的智慧。", "胸前十字｜胸前挂一个等臂十字。象征阴阳的平衡。", "脚边新月｜脚边有一轮新月。象征直觉。", "身后帷幕｜身后有绣着石榴与棕榈的帷幕。象征隐藏的奥秘。"],
      symEn:["Black & white pillars｜A black and a white pillar stand behind, engraved B and J. Symbolizes the opposing duality.","Crescent crown｜Wears a crescent-shaped crown. Symbolizes the mark of the goddess.","Scroll on the lap｜A scroll inscribed TORA rests on her lap. Symbolizes profound wisdom.","Cross on the chest｜An equal-armed cross hangs at the chest. Symbolizes the balance of yin and yang.","Crescent at the feet｜A crescent moon lies at her feet. Symbolizes intuition.","Veil behind｜A veil embroidered with pomegranates and palms hangs behind. Symbolizes hidden mysteries."],
    up:"象征内在的智慧与直觉，代表隐藏的真理与潜意识的力量。处于观察而非行动的阶段，答案来自内心而非外求，需要静待与倾听。", upEn:"Symbolizes inner wisdom and intuition, representing hidden truth and the power of the subconscious. A stage of observation rather than action, the answer comes from within rather than without, requiring stillness and listening.",
  rev:"象征忽视直觉、压抑内在的声音。或表现为情绪波动、秘密泄露。也可能过度依赖表面信息，与内心失联。", revEn:"Symbolizes ignoring intuition and suppressing the inner voice. Or it may manifest as emotional turbulence or a leaked secret. It may also indicate over-reliance on surface information, disconnected from the inner self.",
  poem:[
    "帷幕上结满石榴",
    "卷轴上写着未说完的话",
    "她不解释 也不否认",
    "最先知道的人 从来是我"
  ]
},
{
  id:"major-3", num:"III", name:"皇后", en:"The Empress", suit:"major",
  key:["丰收", "滋养", "创造"], keyEn:["Abundance","Nurturing","Creation"],
  sym:["十二星冠｜头戴十二颗星的冠冕。象征十二星座与一年的周期。", "九珠项链｜颈戴九颗珍珠。象征九颗行星。", "心形枕｜座旁有心形靠枕，上绘金星符号。象征爱与守护。", "球形手杖｜手持顶端成球的手杖。象征对世界的掌管。", "石榴袍｜衣袍上绘满石榴。象征丰饶与多产。", "成熟麦田｜前方是成熟的麦田。象征丰收。", "丝柏与瀑布｜身后有森林与瀑布。象征生命力。"],
      symEn:["Crown of twelve stars｜Wears a crown of twelve stars. Symbolizes the twelve signs and the cycle of the year.","Necklace of nine pearls｜Nine pearls hang at the neck. Symbolizes the nine planets.","Heart-shaped cushion｜A heart-shaped cushion bearing the Venus sign rests beside the seat. Symbolizes love and protection.","Orb-topped scepter｜Holds a scepter with an orb at the tip. Symbolizes command over the world.","Pomegranate robe｜The robe is patterned with pomegranates. Symbolizes fertility and fruitfulness.","Ripened wheat field｜A ripened wheat field lies ahead. Symbolizes harvest.","Cypress & waterfall｜Forest and waterfall lie behind. Symbolizes life force."],
    up:"象征丰饶、生长与创造，代表母性的滋养与自然的富足。事物处于成长与繁荣之中，生命力旺盛，成果丰硕。", upEn:"Symbolizes abundance, growth and creation, representing maternal nurturing and natural plenty. Matters are in a state of growth and prosperity, full of vitality, bearing rich fruit.",
  rev:"象征创造力受阻或过度依赖他人。或表现为忽视自我、情绪压抑。也可能指过度溺爱或资源被浪费。", revEn:"Symbolizes blocked creativity or over-dependence on others. Or it may manifest as neglecting the self or suppressing emotion. It may also indicate over-indulgence or wasted resources.",
  poem:[
    "麦田长到脚边 石榴落在裙上",
    "她的椅子朝着太阳",
    "万物都在长 不急",
    "只是我忘了 先喂自己"
  ]
},
{
  id:"major-4", num:"IV", name:"皇帝", en:"The Emperor", suit:"major",
  key:["秩序", "权威", "稳定"], keyEn:["Order","Authority","Stability"],
  sym:["牡羊石座｜王座两侧刻有羊头。象征白羊座与开创的力量。", "安卡杖｜手持顶端成环的权杖。象征生命与权柄。", "甲在袍下｜红袍之内身着铠甲，脚蹬铁靴。象征纪律与权威。", "背后荒山｜背景是裸露的山岩。象征严峻的处境。", "红袍橙底｜身着红袍，背景橙色。象征热情与统治。"],
      symEn:["Ram-carved throne｜The throne is carved with rams' heads. Symbolizes Aries and pioneering power.","Ankh scepter｜Holds a scepter with a ring at the tip. Symbolizes life and authority.","Armor under the robe｜Armor worn beneath the red robe, iron boots on the feet. Symbolizes discipline and authority.","Barren mountains behind｜Bare rock forms the background. Symbolizes a harsh situation.","Red robe, orange ground｜Wears a red robe against an orange ground. Symbolizes passion and rule."],
    up:"象征秩序、权威与结构，代表领导力与掌控力。通过规则与纪律建立稳定，承担责任的成熟力量。", upEn:"Symbolizes order, authority and structure, representing leadership and control. Stability is built through rules and discipline, a mature force that bears responsibility.",
  rev:"象征权威的滥用或僵化，控制欲过强。或表现为软弱、缺乏决断，无法承担责任。也可能指与权威的冲突。", revEn:"Symbolizes abuse or rigidity of authority, an excessive need to control. Or it may manifest as weakness and indecision, unable to bear responsibility. It may also indicate conflict with authority.",
  poem:[
    "石座冰冷 公羊头在两侧",
    "权杖握紧 世界才排好队",
    "他不动 所以没人敢动",
    "我学会站直 才敢坐下"
  ]
},
{
  id:"major-5", num:"V", name:"教皇", en:"The Hierophant", suit:"major",
  key:["传统", "信仰", "引导"], keyEn:["Tradition","Faith","Guidance"],
  sym:["三重冠｜头戴三层冠冕。象征身心灵三个层次。", "右手赐福｜右手两指朝天。象征祝福。", "三重十字杖｜左手持十字权杖。象征神圣与权力。", "交叉钥匙｜脚前有两把交叉的钥匙。象征开启智慧之门。", "阶前信众｜面前有两位信众。象征追随与指引。", "灰色双柱｜身后两根灰柱。象征经验与智慧。"],
      symEn:["Triple crown｜Wears a three-tiered crown. Symbolizes the three levels of body, mind and spirit.","Right hand in blessing｜Right hand raises two fingers skyward. Symbolizes blessing.","Triple-cross staff｜Left hand holds a cross-topped staff. Symbolizes the sacred and authority.","Crossed keys｜Two crossed keys lie before him. Symbolizes opening the gate of wisdom.","Followers before the steps｜Two followers kneel before him. Symbolizes discipleship and guidance.","Two grey pillars｜Two grey pillars stand behind. Symbolizes experience and wisdom."],
    up:"象征传统、信仰与制度，代表正统的规范与精神引导。遵循既有的体系与教义，寻求权威的指引与群体的归属。", upEn:"Symbolizes tradition, faith and institution, representing orthodox norms and spiritual guidance. Following an established system and doctrine, seeking authoritative guidance and a sense of belonging.",
  rev:"象征对传统的质疑或僵化地固守教条。或表现为独立于体制之外、挑战权威。也可能指精神上的迷茫与不信。", revEn:"Symbolizes questioning tradition or rigidly clinging to dogma. Or it may manifest as independence outside the system, challenging authority. It may also indicate spiritual confusion and disbelief.",
  poem:[
    "三重冠 两把钥匙",
    "两个信徒跪着 听同一句话",
    "门里很暖 门外很冷",
    "我想了很久 哪里才是我的"
  ]
},
{
  id:"major-6", num:"VI", name:"恋人", en:"The Lovers", suit:"major",
  key:["选择", "结合", "关系"], keyEn:["Choice","Union","Relationships"],
  sym:["亚当与夏娃｜一男一女分站两旁，赤身相对。象征纯真与本真。", "风之天使｜上方有天使张开双臂。象征沟通与祝福。", "女人身后的果树｜女人身后是一棵结果的树。象征欲望与诱惑。", "男人身后的蛇树｜男人身后是一棵缠着蛇的树。象征智慧与引诱。", "中间的山｜两人之间有一座山。象征阴阳的调和。"],
      symEn:["Adam & Eve｜A man and a woman stand naked on either side. Symbolizes innocence and authenticity.","Angel of the air｜An angel spreads its arms above. Symbolizes communication and blessing.","Fruit tree behind the woman｜A fruit-bearing tree stands behind the woman. Symbolizes desire and temptation.","Serpent tree behind the man｜A tree entwined with a serpent stands behind the man. Symbolizes wisdom and enticement.","Mountain between them｜A mountain rises between them. Symbolizes the harmony of yin and yang."],
    up:"象征爱与结合，也代表重大的选择。指情感的联结、价值的契合，或需要在两条道路之间作出决定。", upEn:"Symbolizes love and union, and also a momentous choice. It refers to emotional bond and shared values, or the need to decide between two paths.",
  rev:"象征关系的不和谐、价值冲突，或选择错误。或表现为分离、缺乏承诺。也可能指逃避面对内心真正的渴望。", revEn:"Symbolizes disharmony in relationship, conflicting values, or a wrong choice. Or it may manifest as separation or lack of commitment. It may also indicate avoiding one's true inner desire.",
  poem:[
    "天使张开手臂 树下站两个人",
    "一个看向我 一个看向别处",
    "爱的背面不是恨",
    "是那个迟迟不肯选的我"
  ]
},
{
  id:"major-7", num:"VII", name:"战车", en:"The Chariot", suit:"major",
  key:["意志", "自律", "胜利"], keyEn:["Willpower","Discipline","Victory"],
  sym:["两头狮身兽｜一黑一白两只狮身人面兽。象征相反力量的平衡。", "四柱车棚｜战车有四根柱子，车棚缀满星星。象征四要素与天时。", "手中无缰｜手持权杖而无缰绳。象征以意志掌控。", "星冠与桂冠｜头戴八角星冠与桂冠。象征统治与胜利。", "胸前方徽｜胸前有一方徽章。象征意志的力量。", "身后城池｜背景是城墙。象征身后的物质世界。"],
      symEn:["Two sphinxes｜A black and a white sphinx. Symbolizes the balance of opposing forces.","Four-pillared canopy｜The chariot has four pillars, its canopy studded with stars. Symbolizes the four elements and the heavens.","No reins in hand｜Holds a wand yet no reins. Symbolizes control through will.","Star crown & laurel｜Wears an eight-pointed star crown and laurel. Symbolizes dominion and victory.","Square emblem on the chest｜A square emblem rests on the chest. Symbolizes the power of will.","Walled city behind｜A city wall forms the background. Symbolizes the material world left behind."],
    up:"象征意志力与自律，代表通过掌控相反的力量而取胜。凭借决心与方向感克服障碍，走向成功。", upEn:"Symbolizes willpower and self-discipline, representing victory through mastering opposing forces. Overcoming obstacles by determination and a sense of direction, moving toward success.",
  rev:"象征失控或方向迷失，意志涣散。或表现为蛮力硬闯、缺乏自律。也可能指进展受阻、胜利被拖延。", revEn:"Symbolizes loss of control or a lost direction, scattered will. Or it may manifest as forcing one's way through, lacking discipline. It may also indicate stalled progress or delayed victory.",
  poem:[
    "两只兽 两个方向",
    "缰绳勒进掌心 才叫同一辆车",
    "城在身后 越来越小",
    "不是我赢了 是我不再回头"
  ]
},
{
  id:"major-8", num:"VIII", name:"力量", en:"Strength", suit:"major",
  key:["力量", "勇气", "耐心"], keyEn:["Strength","Courage","Patience"],
  sym:["合上狮口｜女子轻柔地合上狮子的嘴。象征以柔克刚。", "发间倒八｜头顶有无限符号。象征无穷的力量。", "双花环｜头戴与腰间各有花环。象征柔和与连接。", "垂尾的狮｜狮子身体微倾，尾巴下垂。象征驯服。", "素衣｜身着素色长袍。象征纯净。", "亮处｜背景开阔明亮。象征光明。"],
      symEn:["Closing the lion's jaws｜The woman gently closes the lion's jaws. Symbolizes overcoming force with gentleness.","Infinity in the hair｜An infinity symbol hovers above the head. Symbolizes boundless strength.","Two garlands｜Garlands circle the head and waist. Symbolizes gentleness and connection.","Lion with lowered tail｜The lion leans slightly, tail lowered. Symbolizes taming.","Plain robe｜Wears a plain robe. Symbolizes purity.","Bright open ground｜The background is open and bright. Symbolizes light."],
    up:"象征以柔克刚的力量，代表勇气、耐心与内在的坚定。不是压制而是安抚，以温和化解野性。", upEn:"Symbolizes strength that overcomes the hard with the soft, representing courage, patience and inner firmness. Not suppression but gentling, taming wildness through gentleness.",
  rev:"象征内在力量的缺失，自我怀疑与恐惧。或表现为蛮力逞强、情绪失控。也可能指缺乏耐心，难以坚持。", revEn:"Symbolizes a lack of inner strength, self-doubt and fear. Or it may manifest as brute force or loss of emotional control. It may also indicate impatience and difficulty persisting.",
  poem:[
    "她的手掌放在狮子口上",
    "没有绳 没有鞭 也没有怕",
    "∞悬在头顶 慢慢转",
    "原来制服我的 只能是我"
  ]
},
{
  id:"major-9", num:"IX", name:"隐士", en:"The Hermit", suit:"major",
  key:["内省", "孤独", "指引"], keyEn:["Introspection","Solitude","Guidance"],
  sym:["提灯｜手中提一盏灯，内有一颗六角星。象征内在的真理之光。", "族长之杖｜左手拄一根长杖。象征指引。", "灰袍兜帽｜身着灰色斗篷。象征内省与隐退。", "雪地｜脚下是雪地，背景蓝天。象征高处与孤独。", "低头｜俯首沉思。象征内省。"],
      symEn:["Lantern｜Holds a lantern with a six-pointed star inside. Symbolizes the inner light of truth.","Patriarch's staff｜Left hand leans on a long staff. Symbolizes guidance.","Grey hooded cloak｜Wears a grey cloak. Symbolizes introspection and retreat.","Snowy ground｜Snowy ground below, blue sky behind. Symbolizes height and solitude.","Lowered head｜Head bowed in contemplation. Symbolizes introspection."],
    up:"象征内省、孤独与寻求，代表退隐以寻求内在的真理。独处、深思，寻找精神上的方向与答案。", upEn:"Symbolizes introspection, solitude and seeking, representing withdrawal in search of inner truth. Being alone, deep reflection, seeking spiritual direction and answers.",
  rev:"象征过度的孤立与封闭，脱离人群。或表现为拒绝指引、固执己见。也可能指走出孤独、重新接触外界。", revEn:"Symbolizes excessive isolation and withdrawal from others. Or it may manifest as refusing guidance and clinging to one's own view. It may also indicate emerging from solitude to reconnect with the world.",
  poem:[
    "灯里只有一颗六角星",
    "雪很静 没有人上来",
    "照亮的路 只有一步宽",
    "原来我一直找的 是我自己"
  ]
},
{
  id:"major-10", num:"X", name:"命运之轮", en:"Wheel of Fortune", suit:"major",
  key:["转变", "契机", "循环"], keyEn:["Change","Opportunity","Cycles"],
  sym:["三重圆轮｜轮盘由三层圆构成。象征创造的层次。", "四字母｜外圈有 TARO 四个字母。象征不同的读解。", "上座斯芬克斯｜轮顶蹲着持剑的斯芬克斯。象征不变的智慧。", "一侧升一侧沉｜蛇下沉，胡狼上升。象征循环的升降。", "八道轮辐｜轮盘放射出八道直线。象征能量的流动。"],
      symEn:["Triple wheel｜The wheel is made of three concentric circles. Symbolizes the layers of creation.","Four letters｜The letters T-A-R-O circle the rim. Symbolizes different readings.","Sphinx atop｜A sphinx with a sword crouches atop the wheel. Symbolizes unchanging wisdom.","One rises, one sinks｜A serpent descends as a jackal rises. Symbolizes the cyclical rise and fall.","Eight spokes｜Eight spokes radiate from the wheel. Symbolizes the flow of energy."],
    up:"象征命运的变化与转机，代表不可控的转折点。局势正在变动，机遇与风险并存，循环进入新的阶段。", upEn:"Symbolizes change and a turning point of fate, representing an uncontrollable pivot. The situation is shifting, opportunity and risk coexisting, the cycle entering a new phase.",
  rev:"象征时运不济或变化受阻。或表现为抗拒改变、被命运摆布。也可能指转机将至，但尚未显现。", revEn:"Symbolizes poor fortune or blocked change. Or it may manifest as resisting change, at the mercy of fate. It may also indicate that a turning point is approaching but not yet visible.",
  poem:[
    "轮子转起来 四活物各守一角",
    "蛇往下沉 狮身人面往上走",
    "他们说这是命",
    "可我摸到轴心 它在我的手里"
  ]
},
{
  id:"major-11", num:"XI", name:"正义", en:"Justice", suit:"major",
  key:["公正", "平衡", "判断"], keyEn:["Justice","Balance","Judgment"],
  sym:["天平｜左手持天平。象征公正与权衡。", "直剑朝天｜右手高举直剑。象征决心与判断。", "红袍绿披｜身着红袍，披绿色披肩。象征热情与冷静。", "方扣｜披肩以方扣固定。象征四要素的调和。", "金冠石座｜头戴金冠，坐于石凳。象征公道的分量。", "身后紫幔｜身后垂着紫色帷幕。象征隐藏的智慧。"],
      symEn:["Scales｜Left hand holds the scales. Symbolizes fairness and weighing.","Sword raised upright｜Right hand raises a straight sword. Symbolizes resolve and judgment.","Red robe, green mantle｜Wears a red robe and green mantle. Symbolizes passion and calm.","Square clasp｜The mantle is fastened with a square clasp. Symbolizes the harmony of the four elements.","Gold crown, stone seat｜Wears a gold crown, seated on a stone bench. Symbolizes the weight of justice.","Purple veil behind｜A purple veil hangs behind. Symbolizes hidden wisdom."],
    up:"象征公正、平衡与真理，代表公平的裁决与清晰的判断。权衡利弊，以理性作出正确的决定。", upEn:"Symbolizes justice, balance and truth, representing fair judgment and clear discernment. Weighing pros and cons, making the right decision through reason.",
  rev:"象征不公、偏见或失衡。或表现为逃避责任、判断失误。也可能指不诚实、法律纠纷。", revEn:"Symbolizes injustice, bias or imbalance. Or it may manifest as evading responsibility or poor judgment. It may also indicate dishonesty or legal disputes.",
  poem:[
    "天平一端是给出去的 一端是收回的",
    "剑立着 不偏不倚",
    "她看着我 什么也没说",
    "该算的账 我一直记着"
  ]
},
{
  id:"major-12", num:"XII", name:"倒吊人", en:"The Hanged Man", suit:"major",
  key:["牺牲", "等待", "换个视角"], keyEn:["Sacrifice","Waiting","New Perspective"],
  sym:["倒吊的姿势｜头朝下，一腿系于树上。象征以不同视角看待。", "十字与三角｜两腿成十字，两臂成三角。象征转化。", "平静的脸｜神情平静，头有光环。象征放下与觉悟。", "红裤蓝衣｜身着蓝衣红裤。象征身与心。", "T 形活树｜悬挂于活树之上。象征牺牲与新生。", "脚不落地｜双脚离地。象征悬而未决。"],
      symEn:["Upside-down pose｜Hangs head-down, one leg bound to the tree. Symbolizes seeing from a different angle.","Cross & triangle｜The legs form a cross, the arms a triangle. Symbolizes transformation.","Serene face｜Serene expression, a halo about the head. Symbolizes letting go and awakening.","Blue shirt, red trousers｜Wears a blue shirt and red trousers. Symbolizes body and mind.","Living tree, T-shaped｜Hangs from a living tree. Symbolizes sacrifice and rebirth.","Feet off the ground｜Both feet off the ground. Symbolizes being suspended and unresolved."],
    up:"象征牺牲、等待与放下，代表以不同的视角看待事物。主动的暂停与退让，为了更高的意义而付出。", upEn:"Symbolizes sacrifice, waiting and letting go, representing seeing things from a different angle. A voluntary pause and yielding, paying for a higher meaning.",
  rev:"象征无谓的牺牲或停滞不前。或表现为抗拒改变、无法放下。也可能指不愿等待、急于求成。", revEn:"Symbolizes pointless sacrifice or stagnation. Or it may manifest as resisting change, unable to let go. It may also indicate unwillingness to wait, rushing for results.",
  poem:[
    "倒挂着 脚下是天空",
    "光环在头顶 绳子是松的",
    "所有人都在往前赶",
    "只有我 看见了另一个方向"
  ]
},
{
  id:"major-13", num:"XIII", name:"死神", en:"Death", suit:"major",
  key:["结束", "转变", "新生"], keyEn:["Ending","Transformation","Rebirth"],
  sym:["白骨骑士｜骷髅骑着白马。象征死亡。", "黑旗白玫瑰｜黑旗上绣白玫瑰。象征结束中的新生。", "四人｜国王、主教、女人、孩子各现反应。象征面对死亡的众生相。", "落地权杖｜主教的权杖落地。象征世俗权力的失效。", "远处日出｜两塔之间太阳升起。象征新的开始。"],
      symEn:["Skeletal knight｜A skeleton rides a white horse. Symbolizes death.","Black flag, white rose｜A black flag bears a white rose. Symbolizes new life within an ending.","Four figures｜King, bishop, woman and child each react. Symbolizes the faces of all before death.","Fallen staff｜The bishop's staff falls to the ground. Symbolizes the failure of worldly power.","Sunrise between towers｜The sun rises between two towers. Symbolizes a new beginning."],
    up:"象征结束、转变与重生，代表一个阶段的终结。旧有形式的消解，为新的开始腾出空间。", upEn:"Symbolizes ending, transformation and rebirth, representing the close of a phase. The dissolution of old forms, making room for a new beginning.",
  rev:"象征抗拒结束、拖延转变。或表现为停滞与腐朽，旧事物迟迟不去。也可能指转变的过程尚未完成。", revEn:"Symbolizes resisting an ending and delaying transformation. Or it may manifest as stagnation and decay, the old refusing to leave. It may also indicate the process of change not yet complete.",
  poem:[
    "白马慢慢走过 旗是黑的",
    "倒下的王还戴着冠",
    "太阳在两根塔之间升起",
    "该埋的 我一直留着"
  ]
},
{
  id:"major-14", num:"XIV", name:"节制", en:"Temperance", suit:"major",
  key:["调和", "平衡", "适度"], keyEn:["Harmony","Balance","Moderation"],
  sym:["两杯倒水｜双手各持一杯，水在一杯间流动。象征调和。", "方与三角｜胸前方框内套三角。象征物质与精神的结合。", "一脚踏水｜一脚在水里，一脚在岸上。象征潜意识与显意识。", "岸边长路｜远处有小径通向两山之间。象征漫长的旅程。", "双山顶金光｜山顶闪耀金光。象征终极的目标。"],
      symEn:["Pouring between two cups｜Holds a cup in each hand, water flowing between them. Symbolizes tempering.","Square & triangle｜A triangle within a square rests at the chest. Symbolizes the union of matter and spirit.","One foot in water｜One foot in the water, one on the shore. Symbolizes the subconscious and conscious.","Long path to the shore｜A path leads between two mountains in the distance. Symbolizes the long journey.","Golden light on twin peaks｜Golden light shines on the peaks. Symbolizes the ultimate goal."],
    up:"象征调和、平衡与适度，代表对立面的融合。以耐心与节制达成和谐，循序渐进、恰到好处。", upEn:"Symbolizes temperance, balance and moderation, representing the fusion of opposites. Achieving harmony through patience and restraint, gradual and measured.",
  rev:"象征失衡、过度或失调。或表现为急躁、缺乏节制。也可能指对立无法调和、关系紧张。", revEn:"Symbolizes imbalance, excess or disharmony. Or it may manifest as impatience and lack of moderation. It may also indicate opposites that cannot reconcile, strained relations.",
  poem:[
    "一脚踏水 一脚踩岸",
    "两杯之间 水没有洒",
    "路的尽头有一朵鸢尾",
    "刚刚好 这三个字最难"
  ]
},
{
  id:"major-15", num:"XV", name:"恶魔", en:"The Devil", suit:"major",
  key:["束缚", "欲望", "沉迷"], keyEn:["Bondage","Desire","Addiction"],
  sym:["倒五芒星｜额头刻有倒置的五芒星。象征物质的颠倒。", "黑魔法手势｜右手向上做出手势。象征与祝福相对的力量。", "向下火炬｜左手持朝下的火炬。象征被引向低处的欲望。", "角、翼、驴耳｜生有羊角、蝙蝠翼、驴耳。象征本能与固执。", "松垮的锁链｜两人颈上锁链松散。象征可挣脱的束缚。", "亚当夏娃的尾｜两人身后各有一条尾巴。象征显露的兽性。", "全黑背景｜背景全黑。象征精神的黑暗。"],
      symEn:["Inverted pentagram｜An inverted pentagram is engraved on the brow. Symbolizes the inversion of matter.","Occult hand sign｜The right hand makes an upward sign. Symbolizes a force opposed to blessing.","Down-turned torch｜The left hand holds a downward torch. Symbolizes desire drawn toward the low.","Horns, wings, ass's ears｜Bears horns, bat wings and ass's ears. Symbolizes instinct and stubbornness.","Loose chains｜Loose chains hang from the two figures' necks. Symbolizes bonds that can be broken.","Tails of Adam & Eve｜Each of the two figures has a tail behind. Symbolizes revealed bestial nature.","Pitch-black background｜The background is pitch black. Symbolizes the darkness of the spirit."],
    up:"象征束缚、欲望与沉迷，代表被物质或欲望所困。明知不自由却难以挣脱，陷入习惯性的沉溺。", upEn:"Symbolizes bondage, desire and obsession, representing being trapped by material or carnal craving. Knowing one is not free yet unable to break loose, falling into habitual indulgence.",
  rev:"象征觉察束缚、开始挣脱。或表现为更深层的堕落、无力自拔。也可能指从欲望中清醒、重获自由。", revEn:"Symbolizes awareness of bondage and beginning to break free. Or it may manifest as deeper corruption, unable to escape. It may also indicate waking from desire and regaining freedom.",
  poem:[
    "火炬朝下 照见的都是阴影",
    "铁链挂在脖子上 很松",
    "我抬头看了看 原来没锁",
    "是我自己 一直站在原地"
  ]
},
{
  id:"major-16", num:"XVI", name:"高塔", en:"The Tower", suit:"major",
  key:["剧变", "崩塌", "觉醒"], keyEn:["Upheaval","Collapse","Awakening"],
  sym:["闪电｜一道闪电击中塔顶。象征突来的剧变。", "坠落的王冠｜王冠从塔顶坠落。象征权威的崩塌。", "两人下坠｜两人头朝下坠落。象征失控。", "二十二点火花｜雷旁有二十二点火花。象征二十二张大牌。", "灰色石塔｜灰石垒成的高塔。象征物质的建构。", "全黑背景｜背景全黑。象征黑暗的时期。"],
      symEn:["Lightning｜A lightning bolt strikes the tower top. Symbolizes sudden upheaval.","Falling crown｜A crown falls from the tower top. Symbolizes the collapse of authority.","Two falling figures｜Two figures fall head-down. Symbolizes loss of control.","Twenty-two sparks｜Twenty-two sparks fly beside the lightning. Symbolizes the twenty-two Major Arcana.","Grey stone tower｜A tall tower of grey stone. Symbolizes the construction of matter.","Pitch-black background｜The background is pitch black. Symbolizes a dark period."],
    up:"象征突如其来的剧变与崩塌，代表既有结构的瓦解。虚假的根基被摧毁，虽痛苦却是必要的觉醒。", upEn:"Symbolizes sudden upheaval and collapse, representing the dismantling of an existing structure. False foundations are destroyed; painful yet a necessary awakening.",
  rev:"象征对灾难的恐惧或延缓必然的改变。或表现为内在的崩塌、信念动摇。也可能指灾后重建、危机缓和。", revEn:"Symbolizes fear of disaster or delaying inevitable change. Or it may manifest as inner collapse, shaken conviction. It may also indicate rebuilding after the fall, easing of the crisis.",
  poem:[
    "闪电劈开云 王冠往下落",
    "火焰爬上墙 人从窗口跌出",
    "不破不立 说得轻",
    "站在塔下的人 没有选择"
  ]
},
{
  id:"major-17", num:"XVII", name:"星星", en:"The Star", suit:"major",
  key:["希望", "疗愈", "宁静"], keyEn:["Hope","Healing","Serenity"],
  sym:["裸身女子｜女子单膝跪地，一脚踏水。象征坦荡与疗愈。", "两壶倒水｜双手各持一壶倒水。象征给予与滋养。", "五道水流｜浇地的水分成五股。象征五种感官。", "八角金星｜天上一颗大星七颗小星。象征希望与指引。", "枝头朱鹭｜树上有只朱鹭。象征智慧。", "深夜的天｜背景是夜空。象征黑暗中仍有希望。"],
      symEn:["Naked woman｜The woman kneels on one knee, one foot in the water. Symbolizes openness and healing.","Pouring from two vessels｜Pours from a vessel in each hand. Symbolizes giving and nourishing.","Five streams of water｜The poured water divides into five streams. Symbolizes the five senses.","Eight-pointed star｜One large and seven small stars in the sky. Symbolizes hope and guidance.","Ibis on a branch｜An ibis perches on a branch. Symbolizes wisdom.","Night sky｜A night sky forms the background. Symbolizes hope even in darkness."],
    up:"象征希望、疗愈与信心，代表困境后的平静与新生。内心的澄明，相信未来、安于当下。", upEn:"Symbolizes hope, healing and faith, representing calm and renewal after hardship. Inner clarity, trusting the future, at peace with the present.",
  rev:"象征希望渺茫、信心动摇。或表现为消极悲观、自我怀疑。也可能指疗愈受阻、难以平静。", revEn:"Symbolizes dimming hope and shaken faith. Or it may manifest as pessimism and self-doubt. It may also indicate blocked healing, difficulty finding peace.",
  poem:[
    "一壶水给池 一壶水给地",
    "八颗星 慢慢亮",
    "赤裸站在夜里 有点冷",
    "可我终于不怕被看见"
  ]
},
{
  id:"major-18", num:"XVIII", name:"月亮", en:"The Moon", suit:"major",
  key:["幻觉", "不安", "潜意识"], keyEn:["Illusion","Anxiety","Subconscious"],
  sym:["爬出的龙虾｜龙虾从水中爬出。象征深层的情绪。", "一狗一狼｜一狗一狼对月嚎叫。象征驯化与未驯化的本能。", "两座塔｜远处两座塔，中间一条小径。象征未知的出口。", "三层月｜新月、满月与中间的慈悲面。象征渐进的阶段。", "滴落的露珠｜月亮下方滴落露珠。象征思想的渗入。", "平静的水面｜水面平静。象征深藏的秘密。"],
      symEn:["Crawfish emerging｜A crawfish climbs from the water. Symbolizes deep emotion.","Dog & wolf｜A dog and a wolf howl at the moon. Symbolizes the tamed and untamed instinct.","Two towers｜Two towers with a path between them in the distance. Symbolizes the unknown way out.","Three-phase moon｜A crescent, a full moon and a face between. Symbolizes progressive stages.","Falling dew｜Dewdrops fall beneath the moon. Symbolizes the seeping in of thought.","Still water｜The water is still. Symbolizes deeply hidden secrets."],
    up:"象征幻觉、不安与潜意识，代表看不清的迷雾与隐藏的情绪。真相模糊，需要深入内心辨明。", upEn:"Symbolizes illusion, unease and the subconscious, representing an unclear fog and hidden emotions. The truth is blurred, requiring one to go inward to discern it.",
  rev:"象征迷雾散去、真相浮现。或表现为更深的自欺与恐惧。也可能指情绪波动、焦虑缓解。", revEn:"Symbolizes the fog lifting and the truth emerging. Or it may manifest as deeper self-deception and fear. It may also indicate emotional fluctuation, easing anxiety.",
  poem:[
    "两座塔之间 一条湿的路",
    "狼与犬 朝着同一个方向",
    "龙虾从水里爬出来",
    "我怕的 从来不是黑"
  ]
},
{
  id:"major-19", num:"XIX", name:"太阳", en:"The Sun", suit:"major",
  key:["成功", "快乐", "光明"], keyEn:["Success","Joy","Radiance"],
  sym:["裸体孩童｜孩童骑白马，未握缰绳。象征纯真与自由。", "四朵向日葵｜身后四朵向日葵。象征四要素。", "红羽与花环｜头戴花环，插红羽毛。象征生命与重生。", "红旗下跃墙｜举红旗，跃出灰色围墙。象征离开人工的束缚。", "太阳｜天上一轮大太阳。象征生命之源。"],
      symEn:["Naked child｜A child rides a white horse, holding no reins. Symbolizes innocence and freedom.","Four sunflowers｜Four sunflowers bloom behind. Symbolizes the four elements.","Red feather & garland｜Wears a garland with a red feather. Symbolizes life and rebirth.","Red banner, leaping the wall｜Raises a red banner, leaping over a grey wall. Symbolizes leaving artificial bonds.","The sun｜A great sun fills the sky. Symbolizes the source of life."],
    up:"象征成功、快乐与光明，代表坦荡的喜悦与充沛的活力。一切都清晰可见，成就与满足。", upEn:"Symbolizes success, joy and radiance, representing open delight and abundant vitality. Everything is clearly visible, achievement and contentment.",
  rev:"象征快乐受阻或过度乐观。或表现为成功延迟、缺乏自信。也可能指表面的快乐掩盖了问题。", revEn:"Symbolizes blocked joy or excessive optimism. Or it may manifest as delayed success or lack of confidence. It may also indicate surface happiness masking a problem.",
  poem:[
    "向日葵长过墙头",
    "孩子骑白马 旗子很轻",
    "他不问为什么开心",
    "我也曾经 这样笑过"
  ]
},
{
  id:"major-20", num:"XX", name:"审判", en:"Judgement", suit:"major",
  key:["觉醒", "召唤", "决定"], keyEn:["Awakening","Calling","Decision"],
  sym:["云中号角｜天使吹号，号口有七条线。象征召唤。", "红十字旗｜号角上系红十字旗。象征业力的平衡。", "海中棺木｜海上漂浮载人的棺木。象征旧模式的终结。", "起身的人｜男女与孩子从棺中起身。象征重生。", "远处雪峰｜远处有雪山。象征抽象的顶峰。", "双手张开｜人们张开双臂。象征接纳。"],
      symEn:["Trumpet in the clouds｜An angel blows a trumpet with seven lines at its mouth. Symbolizes a summons.","Red-cross flag｜A red-cross flag hangs from the trumpet. Symbolizes the balance of karma.","Coffins on the sea｜Coffins bearing figures float on the sea. Symbolizes the end of old patterns.","Rising figures｜Man, woman and child rise from the coffins. Symbolizes rebirth.","Distant snow peaks｜Snowy mountains lie in the distance. Symbolizes an abstract summit.","Open arms｜The figures open their arms. Symbolizes acceptance."],
    up:"象征觉醒、召唤与重生，代表被唤醒的觉悟与重要的决定。回顾过往，接受召唤，走向新的阶段。", upEn:"Symbolizes awakening, a calling and rebirth, representing an awakened consciousness and an important decision. Reviewing the past, answering the call, moving into a new phase.",
  rev:"象征逃避召唤、拒绝面对。或表现为自我怀疑、错失良机。也可能指沉溺于过去、无法释怀。", revEn:"Symbolizes evading the call and refusing to face it. Or it may manifest as self-doubt and missed opportunity. It may also indicate dwelling on the past, unable to let go.",
  poem:[
    "天使吹号 旗上十字",
    "棺盖开了 一个个站起来",
    "不是谁在叫我的名字",
    "是我等的这一声 终于到了"
  ]
},
{
  id:"major-21", num:"XXI", name:"世界", en:"The World", suit:"major",
  key:["完成", "圆满", "整合"], keyEn:["Completion","Fulfillment","Integration"],
  sym:["月桂花环｜椭圆花环环绕舞者。象征圆满。", "舞者｜舞者于环中起舞。象征完成与自由。", "两根短杖｜双手各持一根权杖。象征进化与退化。", "紫色丝巾｜紫色丝巾缠绕身上。象征神性。", "四角活物｜四角有天使、鹰、牛、狮。象征四方守护。"],
      symEn:["Laurel wreath｜An oval laurel wreath encircles the dancer. Symbolizes wholeness.","Dancer｜The dancer dances within the wreath. Symbolizes completion and freedom.","Two wands｜Holds a wand in each hand. Symbolizes evolution and regression.","Purple scarf｜A purple scarf winds about the body. Symbolizes divinity.","Four living beings｜Angel, eagle, ox and lion in the four corners. Symbolizes guardianship of the four quarters."],
    up:"象征完成、圆满与整合，代表一个周期的终结与成就。各方面达成和谐，旅程圆满。", upEn:"Symbolizes completion, fulfillment and integration, representing the close and achievement of a cycle. All aspects in harmony, the journey complete.",
  rev:"象征接近完成但尚未圆满，或有缺失。或表现为功亏一篑、无法收尾。也可能指停滞在终点、难以开始新的旅程。", revEn:"Symbolizes near-completion that is not yet whole, or something missing. Or it may manifest as falling short at the last step, unable to finish. It may also indicate stagnation at the end, hard to begin anew.",
  poem:[
    "花环围住舞者 四活物在四角",
    "一圈走完 又回到这里",
    "什么都没多 什么都没少",
    "只是我 走完了这一圈"
  ]
},

/* ============ 权杖 · 火 14 ============ */
{
  id:"wands-1", num:"一", name:"权杖一", en:"Ace of Wands", suit:"wands",
  key:["新行动", "创造", "机会"], keyEn:["New Action","Creation","Opportunity"],
  sym:["云中之手｜云中伸出一只手握住权杖。象征来自上天的赐予。", "发芽的杖｜权杖上长满绿叶。象征生命力。", "飘落的叶｜八片叶子飘落。象征成长与释放。", "远处城堡｜远处有一座城堡。象征未来的目标。"],
      symEn:["Hand from the clouds｜A hand reaches from a cloud to grasp a wand. Symbolizes a gift from above.","Sprouting wand｜Green leaves sprout from the wand. Symbolizes life force.","Falling leaves｜Eight leaves drift down. Symbolizes growth and release.","Distant castle｜A castle stands in the distance. Symbolizes a future goal."],
    up:"象征新的开始与创造，代表一个行动或计划的开端。充满潜能与活力，是着手新事物的契机。", upEn:"Symbolizes a new beginning and creation, representing the start of an action or plan. Full of potential and vitality, an opportunity to begin something new.",
  rev:"象征起步受阻或动力不足。或表现为计划延宕、缺乏热情。也可能指新方向尚未明确。", revEn:"Symbolizes a hindered start or insufficient drive. Or it may manifest as delayed plans or waning enthusiasm. It may also indicate that the new direction is not yet clear.",
  poem:["手心冒出一截新芽","火在枝上 还没成势","这一下 我不想等"]
},
{
  id:"wands-2", num:"二", name:"权杖二", en:"Two of Wands", suit:"wands",
  key:["计划", "决策", "远见"], keyEn:["Planning","Decision","Vision"],
  sym:["手中地球｜右手托着一颗球体。象征对全局的把握。", "扶着另一杖｜左手扶着立在墙上的权杖。象征尚未行动的权力。", "城垛｜站在城墙上。象征居高临下的视野。", "望向领地｜望向远方的领地与海洋。象征规划与展望。"],
      symEn:["Globe in hand｜The right hand holds a globe. Symbolizes grasp of the whole.","Holding another wand｜The left hand rests on a wand propped against the wall. Symbolizes power not yet acted upon.","Battlement｜Stands on the battlements. Symbolizes a commanding view from on high.","Gazing over the land｜Gazes over the land and sea beyond. Symbolizes planning and outlook."],
    up:"象征规划与决策，代表放眼未来、权衡方向。已握有资源与视野，正谋划下一步的扩展。", upEn:"Symbolizes planning and decision, representing looking to the future and weighing directions. Possessing resources and vision, planning the next step of expansion.",
  rev:"象征犹豫不决或目光受限。或表现为缺乏规划、错失时机。也可能指惧怕离开现状、不敢冒险。", revEn:"Symbolizes indecision or a limited view. Or it may manifest as lack of planning and missed opportunity. It may also indicate fear of leaving the status quo, not daring to take risks.",
  poem:["城墙很高 远处很小","一手托着世界 一手按着杖","我怕的不是远 是空"]
},
{
  id:"wands-3", num:"三", name:"权杖三", en:"Three of Wands", suit:"wands",
  key:["扩张", "远见", "等待"], keyEn:["Expansion","Foresight","Waiting"],
  sym:["背对画面｜人物背对观者望向大海。象征向前看的决心。", "海上的船｜海面上有船驶过。象征已启程的事业。", "三根杖｜三根权杖立于身旁。象征稳固的基础。", "崖上高地｜站在高地上。象征开阔的视野。"],
      symEn:["Back to the viewer｜The figure stands with back to the viewer, facing the sea. Symbolizes determination to look ahead.","Ships on the sea｜Ships sail across the sea. Symbolizes an enterprise already underway.","Three wands｜Three wands stand beside him. Symbolizes a firm foundation.","High cliff-top｜Stands on high ground. Symbolizes a broad view."],
    up:"象征扩展与远见，代表初步的成功与更远的展望。已有所布局，等待成果，视野投向更广阔的未来。", upEn:"Symbolizes expansion and foresight, representing initial success and a longer view. Having laid the groundwork, awaiting results, eyes set on a broader future.",
  rev:"象征进展延迟或合作受阻。或表现为目光短浅、缺乏远见。也可能指时机未到、成果未回。", revEn:"Symbolizes delayed progress or blocked cooperation. Or it may manifest as shortsightedness and lack of vision. It may also indicate that the time is not yet ripe, results not yet returned.",
  poem:["船在海上 只剩一个点","我数着日子 数到第九天","有些事 只能等"]
},
{
  id:"wands-4", num:"四", name:"权杖四", en:"Four of Wands", suit:"wands",
  key:["稳固", "欢庆", "和谐"], keyEn:["Stability","Celebration","Harmony"],
  sym:["花环｜四根权杖之间挂着花环。象征胜利与庆祝。", "举花的两人｜两人举着花束舞蹈。象征欢庆。", "远处人群｜远处有庆祝的人群。象征群体的喜悦。", "四杖落地｜四根权杖稳稳立着。象征稳固。"],
      symEn:["Garland｜A garland hangs between four wands. Symbolizes victory and celebration.","Two raising flowers｜Two figures dance, raising bouquets. Symbolizes festivity.","Distant crowd｜A celebrating crowd gathers in the distance. Symbolizes collective joy.","Four planted wands｜Four wands stand firmly planted. Symbolizes stability."],
    up:"象征稳固与和谐，代表阶段性的完成与安定。基础已立，值得庆祝，一段平和富足的时期。", upEn:"Symbolizes stability and harmony, representing a stage of completion and security. The foundation is laid, worthy of celebration, a period of peace and plenty.",
  rev:"象征根基不稳或庆祝中断。或表现为家庭失和、缺乏安定。也可能指幸福短暂、尚欠稳固。", revEn:"Symbolizes an unstable foundation or interrupted celebration. Or it may manifest as family discord and lack of security. It may also indicate happiness that is brief and not yet firm.",
  poem:["四根木杆 一圈花","有人举杯 有人抬头","我站在门口 犹豫要不要进去"]
},
{
  id:"wands-5", num:"五", name:"权杖五", en:"Five of Wands", suit:"wands",
  key:["冲突", "竞争", "磨合"], keyEn:["Conflict","Competition","Friction"],
  sym:["五杖交错｜五根权杖交错挥舞。象征冲突与竞争。", "五个青年｜五个青年各执一杖。象征多方的争执。", "没人倒地｜争斗激烈却无人受伤。象征非致命的磨合。", "空地｜在一片空地上。象征公开的较量。"],
      symEn:["Five crossed wands｜Five wands clash and swing. Symbolizes conflict and competition.","Five youths｜Five youths each hold a wand. Symbolizes many-sided contention.","No one fallen｜The struggle is fierce yet no one is hurt. Symbolizes non-fatal friction.","Open ground｜On open ground. Symbolizes an open contest."],
    up:"象征冲突与竞争，代表多方意见的碰撞与争执。处于混乱的对抗之中，是磨合而非致命的争斗。", upEn:"Symbolizes conflict and competition, representing the clash and quarrel of many opinions. A state of chaotic confrontation, friction rather than a fatal struggle.",
  rev:"象征冲突平息或逃避竞争。或表现为内部的混乱、无谓的争执。也可能指分歧被搁置而非解决。", revEn:"Symbolizes conflict subsiding or evading competition. Or it may manifest as inner chaos and pointless quarrels. It may also indicate differences shelved rather than resolved.",
  poem:["五根棍子 举得很高","没有人真打 没有人退","我在中间 分不清哪根是我的"]
},
{
  id:"wands-6", num:"六", name:"权杖六", en:"Six of Wands", suit:"wands",
  key:["胜利", "认可", "自信"], keyEn:["Victory","Recognition","Confidence"],
  sym:["桂冠｜头戴桂冠，杖上也系着花环。象征胜利。", "白马｜骑白马凯旋。象征力量与纯洁。", "随行的人｜两旁有人执杖随行。象征认可与追随。", "绿披风｜身披绿色披风。象征新生的荣耀。"],
      symEn:["Laurel｜Wears a laurel crown, a garland tied to the wand too. Symbolizes victory.","White horse｜Rides a white horse in triumph. Symbolizes strength and purity.","Attendants｜Attendants walk beside carrying wands. Symbolizes recognition and following.","Green mantle｜Wears a green mantle. Symbolizes new-born glory."],
    up:"象征胜利与认可，代表努力得到回报、声誉提升。经过奋斗而获得的成功与荣耀。", upEn:"Symbolizes victory and recognition, representing effort rewarded and reputation rising. Success and honor won through struggle.",
  rev:"象征胜利延迟或名不副实。或表现为骄傲自满、好大喜功。也可能指缺乏自信、不敢领受成功。", revEn:"Symbolizes delayed victory or undeserved fame. Or it may manifest as arrogance and vainglory. It may also indicate lack of confidence, not daring to receive success.",
  poem:["桂冠戴在头上 有点重","两边的人都在喊","我只想找回 那个没人看时的我"]
},
{
  id:"wands-7", num:"七", name:"权杖七", en:"Seven of Wands", suit:"wands",
  key:["防御", "坚持", "挑战"], keyEn:["Defense","Perseverance","Challenge"],
  sym:["站在高处｜站在高坡之上。象征有利的位置。", "一杖对六杖｜以一杖迎击六杖。象征以一敌众。", "鞋不成对｜两只鞋穿得不同。象征仓促应战。", "绷着的脸｜神情坚定。象征坚持与警惕。"],
      symEn:["On high ground｜Stands on a high slope. Symbolizes an advantageous position.","One wand against six｜Meets six wands with one. Symbolizes standing against the many.","Mismatched shoes｜Wears mismatched shoes. Symbolizes a hasty stand.","Set expression｜Firm expression. Symbolizes persistence and vigilance."],
    up:"象征坚守与防御，代表面对挑战时的坚持。身处有利位置，抵御来自各方的压力，不轻易退让。", upEn:"Symbolizes holding one's ground and defense, representing persistence in the face of challenge. In a favorable position, resisting pressure from all sides, not yielding easily.",
  rev:"象征难以招架或孤立无援。或表现为放弃抵抗、疲惫不堪。也可能指过度防御、处处设防。", revEn:"Symbolizes being overwhelmed or isolated. Or it may manifest as giving up resistance, exhausted. It may also indicate over-defensiveness, guarded on every side.",
  poem:["站在坡上 六根棍子指着我","脚已经麻了 手没有松","守的是位置 还是面子"]
},
{
  id:"wands-8", num:"八", name:"权杖八", en:"Eight of Wands", suit:"wands",
  key:["迅速", "进展", "讯息"], keyEn:["Speed","Progress","Messages"],
  sym:["八杖齐飞｜八根权杖在空中平行飞过。象征迅速。", "杖尖朝下｜杖尖向下，即将落地。象征目标的临近。", "同一方向｜权杖朝同一方向。象征一致的行动。", "空着的地面｜下方是田野与矮房。象征无阻碍。"],
      symEn:["Eight flying wands｜Eight wands fly parallel through the air. Symbolizes swiftness.","Tips pointing down｜Tips point downward, about to land. Symbolizes the approaching goal.","Same direction｜The wands all point one way. Symbolizes unified action.","Open ground below｜Fields and low houses below. Symbolizes a clear path."],
    up:"象征迅速与进展，代表事情加速推进、消息将至。行动顺畅，目标快速接近，变化来得突然。", upEn:"Symbolizes speed and progress, representing matters accelerating and news arriving. Action flows smoothly, the goal approaching fast, change coming suddenly.",
  rev:"象征延迟或失控。或表现为欲速不达、仓促行事。也可能指讯息迟滞、计划受阻。", revEn:"Symbolizes delay or loss of control. Or it may manifest as haste that defeats the purpose, acting recklessly. It may also indicate delayed news or blocked plans.",
  poem:[
    "八根木杖 同时离了手",
    "没有风 它们自己在飞",
    "河在下面走 山在后面退",
    "快到这个地步 是停不下来的"
  ]
},
{
  id:"wands-9", num:"九", name:"权杖九", en:"Nine of Wands", suit:"wands",
  key:["警觉", "坚守", "疲惫"], keyEn:["Vigilance","Resilience","Fatigue"],
  sym:["头上的绷带｜头上缠着绷带。象征受过伤。", "倚着的杖｜倚靠着一根权杖。象征支撑。", "身后八杖｜身后立着八根权杖。象征过往的防线。", "侧看的眼神｜警惕地望向一侧。象征戒备。"],
      symEn:["Bandaged head｜A bandage wraps the head. Symbolizes having been wounded.","Leaning on a wand｜Leans on a wand. Symbolizes support.","Eight wands behind｜Eight wands stand behind. Symbolizes past defenses.","Wary glance｜Glances warily to one side. Symbolizes vigilance."],
    up:"象征警觉与坚守，代表经历考验后的谨慎。身处戒备之中，防备再次受伤，也保持着最后的底线。", upEn:"Symbolizes vigilance and standing firm, representing caution after trials. On guard, wary of being hurt again, yet holding the last line.",
  rev:"象征过度防备或疲惫不堪。或表现为孤立、多疑。也可能指终于可以卸下防备、稍作喘息。", revEn:"Symbolizes over-defensiveness or exhaustion. Or it may manifest as isolation and suspicion. It may also indicate that one can finally lower one's guard and breathe.",
  poem:["头上裹着布 靠在最后一根杖","九次了 我还是站着","累的不是身体 是等着再挨一下"]
},
{
  id:"wands-10", num:"十", name:"权杖十", en:"Ten of Wands", suit:"wands",
  key:["重负", "责任", "坚持"], keyEn:["Burden","Responsibility","Endurance"],
  sym:["十根杖｜抱着十根权杖。象征沉重的负担。", "看不见前方｜权杖遮住了视线。象征负荷遮蔽方向。", "远处的房子｜远处有房屋。象征临近的目标。", "一个人｜独自背负。象征独自承担。"],
      symEn:["Ten wands｜Carries ten wands. Symbolizes a heavy burden.","View blocked｜The wands block the view. Symbolizes a burden obscuring the way.","Distant house｜Houses stand in the distance. Symbolizes the nearing goal.","A lone figure｜Bears it alone. Symbolizes bearing it alone."],
    up:"象征重负与责任，代表负荷过重却仍在坚持。承担过多，临近极限，付出沉重而暂时看不到回报。", upEn:"Symbolizes burden and responsibility, representing an over-heavy load borne through persistence. Taking on too much, near the limit, the cost heavy with no visible return yet.",
  rev:"象征难以承受或不愿放下。或表现为过度操劳、精疲力竭。也可能指卸下重担、重新分配责任。", revEn:"Symbolizes being unable to bear or unwilling to let go. Or it may manifest as overwork and exhaustion. It may also indicate laying down the burden and redistributing responsibility.",
  poem:["十根木头 抱着走","眼睛看不见路 只看见脚尖","快到了 我对自己说"]
},
{
  id:"wands-p", num:"侍从", name:"权杖侍从", en:"Page of Wands", suit:"wands",
  key:["探索", "讯息", "热忱"], keyEn:["Exploration","Messages","Enthusiasm"],
  sym:["双手持杖｜双手握着权杖，注视杖顶。象征探索。", "站姿不稳｜站姿略显失衡。象征尚未成熟。", "沙丘背景｜背景是荒漠与沙丘。象征荒芜中的探索。", "火蜥蜴纹袍｜衣袍绣着火蜥蜴。象征火元素的特质。"],
      symEn:["Holding the wand｜Holds the wand in both hands, gazing at its tip. Symbolizes exploration.","Unsteady stance｜Stands slightly off-balance. Symbolizes not yet matured.","Dunes behind｜Desert and dunes form the background. Symbolizes exploration in the barren.","Salamander-pattern robe｜The robe is embroidered with salamanders. Symbolizes the nature of fire."],
    up:"象征探索与热忱，代表充满好奇的新鲜视角。带着热情尝试新事物，是讯息与机会的带来者。", upEn:"Symbolizes exploration and enthusiasm, representing a fresh, curious perspective. Trying new things with passion, a bearer of messages and opportunities.",
  rev:"象征兴趣难以持续或缺乏方向。或表现为冲动、善变。也可能指迟疑不决、错过讯息。", revEn:"Symbolizes interests that are hard to sustain or a lack of direction. Or it may manifest as impulsiveness and fickleness. It may also indicate hesitation, missing the message.",
  poem:["他举着杖 站在沙地上","身上有火 眼里有光","我也曾这样 不问值不值"]
},
{
  id:"wands-n", num:"骑士", name:"权杖骑士", en:"Knight of Wands", suit:"wands",
  key:["行动", "冒险", "冲劲"], keyEn:["Action","Adventure","Drive"],
  sym:["马前蹄腾空｜马前蹄扬起。象征冲劲。", "举起的杖｜高举权杖。象征宣告与行动。", "盔上红缨｜头盔上有红缨飘动。象征热情。", "沙丘与荒原｜背景是荒原。象征无畏的前行。"],
      symEn:["Horse rearing｜The horse rears, forelegs raised. Symbolizes momentum.","Raised wand｜Raises a wand high. Symbolizes proclamation and action.","Red plume on the helm｜A red plume streams from the helm. Symbolizes passion.","Dunes & wasteland｜Wasteland forms the background. Symbolizes fearless advance."],
    up:"象征行动与冒险，代表热情而冲动的进取。果断、有活力，勇往直前，但也欠考虑。", upEn:"Symbolizes action and adventure, representing passionate, impulsive enterprise. Decisive and energetic, charging ahead, though without much forethought.",
  rev:"象征鲁莽或行动受挫。或表现为虎头蛇尾、半途而废。也可能指冲动带来的延误与阻碍。", revEn:"Symbolizes recklessness or thwarted action. Or it may manifest as starting strong but fading, giving up halfway. It may also indicate delays and obstacles caused by impulse.",
  poem:["马蹄扬沙 火在身后","他不知道去哪 只知道要快","我也曾这样 逃什么不知道"]
},
{
  id:"wands-q", num:"王后", name:"权杖王后", en:"Queen of Wands", suit:"wands",
  key:["自信", "热情", "独立"], keyEn:["Confidence","Passion","Independence"],
  sym:["向日葵｜手持一朵向日葵。象征光明与欢乐。", "另一手的杖｜另一手握着权杖。象征力量。", "脚边黑猫｜脚边有一只黑猫。象征直觉。", "狮纹宝座｜宝座扶手上雕着狮子。象征掌控。", "正面端坐｜正面端坐。象征自信。"],
      symEn:["Sunflower｜Holds a sunflower. Symbolizes light and joy.","Wand in the other hand｜The other hand holds a wand. Symbolizes strength.","Black cat at her feet｜A black cat sits at her feet. Symbolizes intuition.","Lion-carved throne｜Lions are carved on the throne's arms. Symbolizes mastery.","Seated facing forward｜Seated facing forward. Symbolizes confidence."],
    up:"象征自信与热情，代表阳光、独立而坚定的力量。充满魅力与活力，能鼓舞他人，坚守自我。", upEn:"Symbolizes confidence and passion, representing a warm, independent and resolute force. Charismatic and vital, able to inspire others while holding to herself.",
  rev:"象征嫉妒或强势，热情失控。或表现为缺乏自信、情绪化。也可能指咄咄逼人、难以合作。", revEn:"Symbolizes jealousy or overbearing passion out of control. Or it may manifest as lack of confidence and emotionality. It may also indicate being aggressive, hard to cooperate with.",
  poem:["向日葵垂在手里 黑猫在脚边","她不笑 房间也亮","原来热 是种不必解释的东西"]
},
{
  id:"wands-k", num:"国王", name:"权杖国王", en:"King of Wands", suit:"wands",
  key:["领导", "远见", "魄力"], keyEn:["Leadership","Vision","Boldness"],
  sym:["侧身而坐｜身躯微侧而坐。象征随时行动。", "长杖｜手持长权杖。象征权力。", "袍上狮与蜥蜴｜衣袍饰有狮子与蜥蜴。象征火象性格。", "脚边蜥蜴｜脚边有一只蜥蜴。象征成熟。", "未着盔甲｜身着长袍不着甲。象征从容的权威。"],
      symEn:["Seated sideways｜Seated with the body slightly turned. Symbolizes readiness to act.","Long wand｜Holds a long wand. Symbolizes power.","Lion & salamander on the robe｜The robe bears lions and salamanders. Symbolizes a fiery nature.","Lizard at his feet｜A lizard sits at his feet. Symbolizes maturity.","No armor｜Wears a robe and no armor. Symbolizes composed authority."],
    up:"象征领导与远见，代表成熟而富有魄力的开创力量。有担当、有胆识，能带领众人开创新局。", upEn:"Symbolizes leadership and vision, representing a mature, bold creative force. Responsible and courageous, able to lead others to break new ground.",
  rev:"象征专断或好大喜功。或表现为优柔寡断、缺乏魄力。也可能指刚愎自用、难以听取意见。", revEn:"Symbolizes autocracy or vainglory. Or it may manifest as indecision and lack of boldness. It may also indicate stubbornness, unwilling to heed advice.",
  poem:["火蜥蜴咬着尾巴 绕着椅背","他一句话 整座城就动","他也累 只是不说","气势是撑给别人的"]
},

/* ============ 圣杯 · 水 14 ============ */
{
  id:"cups-1", num:"一", name:"圣杯一", en:"Ace of Cups", suit:"cups",
  key:["新感情", "喜悦", "感受"], keyEn:["New Feeling","Joy","Emotion"],
  sym:["云中之手｜云中伸出一只手托着圣杯。象征来自上天的馈赠。", "五道水流｜杯中有五道水流涌出。象征五种感官。", "白鸽衔饼｜白鸽衔着圣饼飞向杯中。象征灵魂的降临。", "池中睡莲｜池中有睡莲。象征深广的情感。"],
      symEn:["Hand from the clouds｜A hand reaches from a cloud to hold a cup. Symbolizes a gift from above.","Five streams of water｜Five streams of water pour from the cup. Symbolizes the five senses.","Dove bearing a wafer｜A white dove flies toward the cup bearing a wafer. Symbolizes the descent of spirit.","Water lilies in the pool｜Water lilies float in a pool. Symbolizes deep and broad feeling."],
    up:"象征新感情与喜悦，代表情感的开端与丰沛的感受力。敞开心扉、接纳爱的可能，一段滋养的时光。", upEn:"Symbolizes new feeling and joy, representing the beginning of emotion and abundant sensitivity. Opening the heart, accepting the possibility of love, a nourishing time.",
  rev:"象征情感的压抑或失落。或表现为感受受阻、内心枯竭。也可能指新的感情尚未成熟。", revEn:"Symbolizes suppressed or lost emotion. Or it may manifest as blocked feeling and inner drought. It may also indicate that a new feeling is not yet mature.",
  poem:["杯满到边沿 水往下落","鸽子衔着饼 停在杯口","我很久 没这么满过"]
},
{
  id:"cups-2", num:"二", name:"圣杯二", en:"Two of Cups", suit:"cups",
  key:["结合", "情谊", "合作"], keyEn:["Union","Connection","Partnership"],
  sym:["两杯相对｜两人相对各持一杯。象征平等的交换。", "中间双蛇杖｜两人之间有双蛇缠绕的杖。象征治疗与沟通。", "杖顶狮首｜杖顶有狮子头与翅膀。象征沟通与圣灵。", "半步之距｜两人相距不远。象征亲近。", "远处城镇｜远处有城镇。象征现实世界。"],
      symEn:["Two facing cups｜Two figures face each other, each holding a cup. Symbolizes equal exchange.","Caduceus between them｜A caduceus stands between them. Symbolizes healing and communication.","Lion's head atop｜A lion's head and wings crown the staff. Symbolizes communication and spirit.","A step apart｜The two stand close. Symbolizes intimacy.","Distant town｜A town lies in the distance. Symbolizes the everyday world."],
    up:"象征结合与情谊，代表平等而和谐的关系。互敬互爱、心意相通，情感或合作的结合。", upEn:"Symbolizes union and affection, representing an equal and harmonious relationship. Mutual respect and love, hearts in accord, a bond of feeling or cooperation.",
  rev:"象征关系失衡或分离。或表现为沟通不畅、信任动摇。也可能指不欢而散、各自为政。", revEn:"Symbolizes an imbalanced relationship or separation. Or it may manifest as poor communication and shaken trust. It may also indicate parting unhappily, each going their own way.",
  poem:["两只杯 举到同样高度","狮子的头 缠着蛇","我看着你 你也看着我"]
},
{
  id:"cups-3", num:"三", name:"圣杯三", en:"Three of Cups", suit:"cups",
  key:["欢庆", "友谊", "分享"], keyEn:["Celebration","Friendship","Sharing"],
  sym:["三杯相碰｜三人高举圣杯相碰。象征欢庆。", "围成的圈｜三人围成一圈。象征平等。", "脚下的果实｜地上有葡萄与南瓜。象征丰收。", "舞步｜三人起舞。象征喜悦。"],
      symEn:["Three cups raised｜Three figures raise their cups in a toast. Symbolizes celebration.","Formed circle｜The three form a circle. Symbolizes equality.","Fruit at their feet｜Grapes and pumpkins lie on the ground. Symbolizes harvest.","Dancing steps｜The three dance. Symbolizes joy."],
    up:"象征欢庆与友谊，代表共享的喜悦与情感的支持。与亲近之人共同庆祝，情感联结紧密。", upEn:"Symbolizes celebration and friendship, representing shared joy and emotional support. Celebrating with those close, bonds deeply tied.",
  rev:"象征过度放纵或友情的疏远。或表现为浮于表面的社交。也可能指乐极生悲、群体失和。", revEn:"Symbolizes over-indulgence or drifting friendship. Or it may manifest as superficial socializing. It may also indicate joy turning to sorrow, a group in discord.",
  poem:["三只杯 碰在一起","地上落满果子","那天我笑着 回家哭的"]
},
{
  id:"cups-4", num:"四", name:"圣杯四", en:"Four of Cups", suit:"cups",
  key:["不满", "倦怠", "内省"], keyEn:["Discontent","Apathy","Contemplation"],
  sym:["面前三杯｜面前摆着三只杯子。象征已有之物。", "云中第四杯｜云中伸出一只手递来第四杯。象征新的机会。", "抱臂而坐｜双臂抱胸而坐。象征拒绝。", "树下的位置｜坐在树下。象征倦怠。"],
      symEn:["Three cups before｜Three cups stand before him. Symbolizes what is already there.","Fourth cup from a cloud｜A hand reaches from a cloud offering a fourth cup. Symbolizes a new opportunity.","Arms crossed｜Sits with arms crossed. Symbolizes refusal.","Seated under a tree｜Sits under a tree. Symbolizes weariness."],
    up:"象征不满与倦怠，代表对现状的冷淡与不满足。机会就在眼前却视而不见，沉溺于内心的疏离。", upEn:"Symbolizes discontent and apathy, representing coolness toward and dissatisfaction with the present. Opportunity lies before one yet is ignored, lost in inner detachment.",
  rev:"象征走出倦怠、重新接纳。或表现为持续的不满与冷漠。也可能指错过的机会重新出现。", revEn:"Symbolizes emerging from apathy and accepting anew. Or it may manifest as persistent discontent and coldness. It may also indicate a missed opportunity reappearing.",
  poem:["三只杯在地上 一只递到面前","我抱着手 看着别处","不是没有 是我不想要"]
},
{
  id:"cups-5", num:"五", name:"圣杯五", en:"Five of Cups", suit:"cups",
  key:["悲伤", "失落", "遗憾"], keyEn:["Grief","Loss","Regret"],
  sym:["倒下的三杯｜三只杯子倾倒。象征失去。", "身后两只杯｜身后还有两只立着的杯子。象征未失去的部分。", "黑披风｜身披黑色披风。象征哀伤。", "远处的桥与堡｜河上有桥通往远方的房子。象征出路。"],
      symEn:["Three overturned cups｜Three cups are overturned. Symbolizes loss.","Two cups behind｜Two cups still stand behind. Symbolizes what is not lost.","Black cloak｜Wears a black cloak. Symbolizes grief.","Bridge & castle beyond｜A bridge crosses a river toward a house beyond. Symbolizes a way out."],
    up:"象征悲伤与失落，代表对失去的哀悼。为倒下的东西哀伤，却忽略了仍然留存的部分。", upEn:"Symbolizes grief and loss, representing mourning for what is lost. Lamenting what has fallen while overlooking what still remains.",
  rev:"象征走出悲伤、重拾希望。或表现为沉溺于悔恨、难以释怀。也可能指被忽略的转机浮现。", revEn:"Symbolizes moving out of grief and regaining hope. Or it may manifest as dwelling in regret, unable to let go. It may also indicate an overlooked turn emerging.",
  poem:["三只倒了 两只还立着","黑斗篷遮住脸","我哭的是那三只 不是这两只"]
},
{
  id:"cups-6", num:"六", name:"圣杯六", en:"Six of Cups", suit:"cups",
  key:["回忆", "怀旧", "纯真"], keyEn:["Memory","Nostalgia","Innocence"],
  sym:["递杯的动作｜男孩向女孩递出杯子。象征馈赠。", "六个杯｜六个杯中插着白花。象征回忆。", "庭院｜背景是庭院。象征安稳。", "鲜黄天色｜背景是鲜黄色。象征快乐。"],
      symEn:["Offering a cup｜A boy offers a cup to a girl. Symbolizes giving.","Six cups｜White flowers fill six cups. Symbolizes memory.","Courtyard｜A courtyard forms the background. Symbolizes security.","Bright yellow sky｜The background is bright yellow. Symbolizes happiness."],
    up:"象征回忆与怀旧，代表对过去的眷恋与纯真的情感。重温往昔的美好，或来自旧识的馈赠。", upEn:"Symbolizes memory and nostalgia, representing attachment to the past and innocent affection. Reliving past beauty, or a gift from an old acquaintance.",
  rev:"象征沉溺过去或走向未来。或表现为难以放下、活在回忆里。也可能指告别过去、重新出发。", revEn:"Symbolizes dwelling in the past or moving toward the future. Or it may manifest as being unable to let go, living in memory. It may also indicate bidding farewell to the past and starting anew.",
  poem:["白花递过来 院子里有光","那时候不懂什么叫失去","我偶尔 还想回去坐一会儿"]
},
{
  id:"cups-7", num:"七", name:"圣杯七", en:"Seven of Cups", suit:"cups",
  key:["幻想", "选择", "迷惑"], keyEn:["Fantasy","Choice","Confusion"],
  sym:["云上的幻象｜七只杯子浮于云中。象征幻想。", "城堡与珠宝｜杯中有城堡与珠宝。象征身份与财富。", "桂冠与龙｜杯中有桂冠与龙。象征名声与力量。", "蛇与人头｜杯中有蛇与人头。象征诱惑与阴暗。", "发光的杯｜中间一只杯子发光。象征最深的渴望。"],
      symEn:["Visions in the clouds｜Seven cups float in the clouds. Symbolizes fantasy.","Castle & jewels｜A castle and jewels in the cups. Symbolizes status and wealth.","Laurel & dragon｜A laurel and a dragon in the cups. Symbolizes fame and power.","Serpent & human head｜A serpent and a human head in the cups. Symbolizes temptation and shadow.","Glowing cup｜One cup in the middle glows. Symbolizes the deepest desire."],
    up:"象征幻想与选择，代表面对众多可能时的迷惑。愿望繁多而不切实际，需要辨明真实所需。", upEn:"Symbolizes fantasy and choice, representing confusion before many possibilities. Desires many and unrealistic, requiring one to discern what is truly needed.",
  rev:"象征从幻想中清醒、作出抉择。或表现为脱离现实、耽于空想。也可能指目标混乱、难以取舍。", revEn:"Symbolizes waking from fantasy and making a choice. Or it may manifest as detachment from reality, indulging in daydreams. It may also indicate muddled goals, hard to decide.",
  poem:["云里七只杯 每只都发光","伸手过去 摸到的都是雾","我想要的太多 所以什么都没要"]
},
{
  id:"cups-8", num:"八", name:"圣杯八", en:"Eight of Cups", suit:"cups",
  key:["舍弃", "追寻", "离开"], keyEn:["Letting Go","Search","Departure"],
  sym:["八只杯｜八只杯子排成两排，留有一处缺口。象征不满足。", "月夜｜背景是月夜。象征离开。", "背身而去｜人物背对杯子离去。象征舍弃。", "山与缺口｜远处有山与一道缝隙。象征狭窄的出路。"],
      symEn:["Eight cups｜Eight cups in two rows, one gap left. Symbolizes dissatisfaction.","Moonlit night｜A moonlit night forms the background. Symbolizes departure.","Turning away｜The figure turns away from the cups. Symbolizes letting go.","Mountain & gap｜A mountain and a narrow gap lie beyond. Symbolizes a narrow way out."],
    up:"象征舍弃与追寻，代表离开现状、寻求更深的满足。放下已有的，走向未知，去寻找缺失之物。", upEn:"Symbolizes letting go and seeking, representing leaving the present to seek deeper fulfillment. Setting down what one has, walking into the unknown to find what is missing.",
  rev:"象征犹豫不决或无法离开。或表现为留恋过去、不敢放手。也可能指半途而废、无功而返。", revEn:"Symbolizes indecision or inability to leave. Or it may manifest as clinging to the past, not daring to let go. It may also indicate giving up halfway and returning empty-handed.",
  poem:["八只杯 摆得很整齐","月亮有缺口 路是往下的","我走的时候 没有回头"]
},
{
  id:"cups-9", num:"九", name:"圣杯九", en:"Nine of Cups", suit:"cups",
  key:["满足", "享受", "如愿"], keyEn:["Contentment","Enjoyment","Wish Fulfilled"],
  sym:["抱臂后靠｜男子抱臂后靠而坐。象征满足。", "九只杯｜身后排着九只杯子。象征拥有的成果。", "抬起的下巴｜神情得意。象征成就感。", "红帽白衣｜头戴红帽身着白衣。象征体面。"],
      symEn:["Arms crossed, leaning back｜The man sits back with arms crossed. Symbolizes contentment.","Nine cups｜Nine cups stand behind. Symbolizes achievements owned.","Raised chin｜A pleased expression. Symbolizes a sense of accomplishment.","Red hat, white robe｜Wears a red hat and white robe. Symbolizes respectability."],
    up:"象征满足与享受，代表愿望达成、身心愉悦。安享成果，一段富足而自在的时光。", upEn:"Symbolizes contentment and enjoyment, representing a wish fulfilled and ease of body and mind. Enjoying the fruits, a time of abundance and ease.",
  rev:"象征满足背后的空虚或放纵。或表现为欲求不满、贪得无厌。也可能指表面的满足掩盖了缺憾。", revEn:"Symbolizes emptiness or indulgence behind contentment. Or it may manifest as insatiable desire and greed. It may also indicate surface satisfaction masking a regret.",
  poem:["九只杯 排成一堵墙","我抱手坐着 什么都够了","够 这个字 有点冷"]
},
{
  id:"cups-10", num:"十", name:"圣杯十", en:"Ten of Cups", suit:"cups",
  key:["圆满", "家庭", "和谐"], keyEn:["Fulfillment","Family","Harmony"],
  sym:["十杯成虹｜十只杯子排成一道彩虹。象征圆满。", "举手的两人｜一男一女举起手臂。象征共同的家。", "跳舞的孩子｜两个孩子起舞。象征纯真的喜悦。", "远处的房与河｜远处有房屋与河流。象征安稳的生活。"],
      symEn:["Ten cups in a rainbow｜Ten cups form a rainbow. Symbolizes fulfillment.","Two raising their arms｜A man and a woman raise their arms. Symbolizes a shared home.","Dancing children｜Two children dance. Symbolizes innocent joy.","House & river beyond｜A house and river lie beyond. Symbolizes a settled life."],
    up:"象征圆满与和谐，代表情感的巅峰与家庭的幸福。关系融洽、心愿达成，一片和睦的景象。", upEn:"Symbolizes fulfillment and harmony, representing the peak of emotion and family happiness. Relations in accord, wishes achieved, a scene of concord.",
  rev:"象征家庭失和或理想破灭。或表现为表面的和谐、内在的疏离。也可能指幸福尚欠完整。", revEn:"Symbolizes family discord or a broken ideal. Or it may manifest as surface harmony and inner detachment. It may also indicate happiness not yet complete.",
  poem:["十只杯 挂在云上","一家人举着手 背对我","这是我要的么 我不敢问"]
},
{
  id:"cups-p", num:"侍从", name:"圣杯侍从", en:"Page of Cups", suit:"cups",
  key:["想象", "敏感", "讯息"], keyEn:["Imagination","Sensitivity","Messages"],
  sym:["杯里的鱼｜杯中探出一条鱼。象征想象力。", "单手托杯｜单手托着杯子。象征尚未成熟。", "海与浪｜背景是海浪。象征情感。", "站姿轻｜站姿轻松，面带微笑。象征友善。"],
      symEn:["Fish in the cup｜A fish peeks from the cup. Symbolizes imagination.","Cup in one hand｜Holds the cup in one hand. Symbolizes not yet matured.","Sea & waves｜Sea waves form the background. Symbolizes emotion.","Light stance｜Relaxed stance, smiling. Symbolizes friendliness."],
    up:"象征想象与敏感，代表细腻的感受力与艺术气质。带来情感上的讯息，心怀温柔与梦想。", upEn:"Symbolizes imagination and sensitivity, representing delicate feeling and artistic temperament. Bringing emotional messages, gentle and dreamy at heart.",
  rev:"象征情绪化或逃避现实。或表现为过度敏感、缺乏安全感。也可能指讯息延迟、灵感受阻。", revEn:"Symbolizes emotionality or escaping reality. Or it may manifest as over-sensitivity and insecurity. It may also indicate delayed messages or blocked inspiration.",
  poem:["杯里跳出一条鱼","他愣住了 忘了说话","放下所有梦和烦恼 我还做不到"]
},
{
  id:"cups-n", num:"骑士", name:"圣杯骑士", en:"Knight of Cups", suit:"cups",
  key:["浪漫", "理想", "追求"], keyEn:["Romance","Idealism","Pursuit"],
  sym:["缓行的马｜白马缓步前行。象征从容。", "托杯的手｜平举着圣杯。象征献礼。", "红鱼纹衣｜衣上绣着红鱼。象征想象力与热忱。", "有翼的头盔｜头盔与鞋上有翅膀图案。象征想象力。"],
      symEn:["Slow-moving horse｜The white horse moves at a slow pace. Symbolizes composure.","Hand bearing the cup｜Bears the cup level before him. Symbolizes an offering.","Red-fish patterned robe｜The robe is embroidered with red fish. Symbolizes imagination and zeal.","Winged helmet｜Wings adorn the helmet and shoes. Symbolizes imagination."],
    up:"象征浪漫与理想，代表温柔而富有魅力的追求。带着理想与想象行动，追寻心灵上的契合。", upEn:"Symbolizes romance and idealism, representing a gentle, charming pursuit. Acting with ideals and imagination, seeking a meeting of souls.",
  rev:"象征不切实际或情感漂浮。或表现为逃避现实、缺乏行动。也可能指理想破灭、热情消退。", revEn:"Symbolizes impracticality or floating emotion. Or it may manifest as escaping reality and lacking action. It may also indicate a shattered ideal and fading passion.",
  poem:["白马走得很慢 杯端得很稳","他一路没说话","我要的是这个 还是一句好听的"]
},
{
  id:"cups-q", num:"王后", name:"圣杯王后", en:"Queen of Cups", suit:"cups",
  key:["共情", "直觉", "温柔"], keyEn:["Empathy","Intuition","Gentleness"],
  sym:["双手捧杯｜双手捧着杯子，低头注视。象征内省。", "有盖的杯｜杯子带盖。象征内敛。", "脚边海水｜宝座前是海面。象征情感的深沉。", "低垂的眼｜低垂着眼。象征共情。"],
      symEn:["Cup in both hands｜Holds the cup in both hands, gazing down. Symbolizes introspection.","Lidded cup｜The cup has a lid. Symbolizes reserve.","Sea at her feet｜The sea lies before the throne. Symbolizes the depth of feeling.","Lowered eyes｜Eyes lowered. Symbolizes empathy."],
    up:"象征共情与直觉，代表温柔而深邃的情感力量。善于体察人心、富有同理心，是情感的守护者。", upEn:"Symbolizes empathy and intuition, representing a gentle yet deep emotional power. Attuned to others, rich in compassion, a guardian of feeling.",
  rev:"象征情绪失控或过度敏感。或表现为情感封闭、冷漠疏离。也可能指沉溺于情绪、难以自拔。", revEn:"Symbolizes emotional loss of control or over-sensitivity. Or it may manifest as emotional closure and cold detachment. It may also indicate drowning in emotion, hard to escape.",
  poem:["她捧着杯 盖子没打开","水在脚边 一动不动","我能接住所有人 除了我自己"]
},
{
  id:"cups-k", num:"国王", name:"圣杯国王", en:"King of Cups", suit:"cups",
  key:["包容", "慈爱", "沉稳"], keyEn:["Compassion","Kindness","Calm"],
  sym:["浮在海上的座｜宝座浮于海面。象征驾驭情感。", "一杖一杯｜一手持杖一手持杯。象征权力与感受。", "项上鱼坠｜颈上挂着鱼形坠。象征属于水元素。", "袍上浪纹｜衣袍上满是水纹。象征情感的深厚。"],
      symEn:["Throne afloat on the sea｜The throne floats on the sea. Symbolizes mastery of emotion.","Wand & cup｜Holds a wand in one hand, a cup in the other. Symbolizes power and feeling.","Fish pendant｜A fish pendant hangs at the neck. Symbolizes belonging to water.","Wave-patterned robe｜The robe is covered in wave patterns. Symbolizes the depth of feeling."],
    up:"象征包容与慈爱，代表成熟而沉稳的情感。驾驭情绪而不被其淹没，宽厚、体贴、值得信赖。", upEn:"Symbolizes tolerance and kindness, representing mature, composed emotion. Mastering feeling without being overwhelmed, generous, considerate and trustworthy.",
  rev:"象征情感的压抑或操控。或表现为冷漠、逃避情感。也可能指情绪化、喜怒无常。", revEn:"Symbolizes suppressed or manipulative emotion. Or it may manifest as coldness and avoidance of feeling. It may also indicate moodiness and fickleness.",
  poem:["王座浮在海上 一点没晃","杯里的水 一滴没洒","我把所有浪 都关在里面"]
},

/* ============ 宝剑 · 风 14 ============ */
{
  id:"swords-1", num:"一", name:"宝剑一", en:"Ace of Swords", suit:"swords",
  key:["清明", "决断", "新挑战"], keyEn:["Clarity","Decision","New Challenge"],
  sym:["云中之手｜云中伸出一只手握住宝剑。象征来自上天的力量。", "剑挑皇冠｜剑尖挑着一顶王冠，两侧垂下桂叶。象征真理高于权力。", "剑身直立｜剑身笔直向上。象征公正。", "远山与云天｜远处有尖山，天空灰白。象征清明。"],
      symEn:["Hand from the clouds｜A hand reaches from a cloud to grasp a sword. Symbolizes strength from above.","Sword lifting a crown｜The sword tip lifts a crown, laurel leaves hanging down. Symbolizes truth above power.","Upright blade｜The blade points straight up. Symbolizes fairness.","Distant peaks & clouds｜Peaked mountains in the distance, a pale grey sky. Symbolizes clarity."],
    up:"象征清明与决断，代表理智的锋芒与清晰的认知。破除迷雾、直指真相，一个清醒的新开端。", upEn:"Symbolizes clarity and decision, representing the edge of reason and clear cognition. Dispelling fog, pointing straight at truth, a lucid new beginning.",
  rev:"象征判断混乱或误用理智。或表现为迟疑不决、真相不明。也可能指决断带来伤害。", revEn:"Symbolizes confused judgment or misused reason. Or it may manifest as hesitation and an unclear truth. It may also indicate a decision that brings harm.",
  poem:["云裂开一道口 手把剑握住","剑穿过王冠 也穿过桂冠","远处的山头 一棵树都没有","有些念头 一旦清楚就回不去了"]
},
{
  id:"swords-2", num:"二", name:"宝剑二", en:"Two of Swords", suit:"swords",
  key:["僵持", "回避", "平衡"], keyEn:["Stalemate","Avoidance","Balance"],
  sym:["蒙着眼｜女子双眼蒙布。象征回避真相。", "两剑交叉｜双手各持一剑，胸前交叉。象征对峙与平衡。", "身后的水｜身后是礁石与海水。象征被回避的情绪。", "一弯新月｜天上有一弯新月。象征夜间的不明。"],
      symEn:["Blindfolded｜The woman's eyes are blindfolded. Symbolizes avoiding the truth.","Two crossed swords｜Holds a sword in each hand, crossed at the chest. Symbolizes stalemate and balance.","Water behind｜Rocks and sea lie behind. Symbolizes avoided emotion.","Crescent moon｜A crescent moon hangs in the sky. Symbolizes the obscurity of night."],
    up:"象征僵持与回避，代表面对抉择时的闭目不见。以暂时的平衡回避决定，维持表面的平静。", upEn:"Symbolizes stalemate and avoidance, representing shutting one's eyes before a choice. Postponing the decision through temporary balance, keeping a surface calm.",
  rev:"象征僵局打破、必须抉择。或表现为更深的逃避与自我欺骗。也可能指信息浮现、真相逼近。", revEn:"Symbolizes the deadlock breaking and a decision becoming necessary. Or it may manifest as deeper avoidance and self-deception. It may also indicate information surfacing, truth drawing near.",
  poem:["两把剑 交叉在胸前","眼罩没摘 月亮在背后","不选 是我最后的体面"]
},
{
  id:"swords-3", num:"三", name:"宝剑三", en:"Three of Swords", suit:"swords",
  key:["悲伤", "失落", "痛楚"], keyEn:["Sorrow","Loss","Pain"],
  sym:["三剑穿心｜三把剑穿过一颗心。象征明确而直接的伤害。", "灰色的天｜天空阴沉，云雨密布。象征悲伤。", "红的心｜画面中央一颗红心。象征情感的核心。", "没有手｜画面中没有人。象征伤痛的无从归咎。"],
      symEn:["Three swords through a heart｜Three swords pierce a heart. Symbolizes clear, direct hurt.","Grey sky｜A gloomy sky thick with cloud and rain. Symbolizes sorrow.","Red heart｜A red heart at the center. Symbolizes the core of feeling.","No one present｜No one is present. Symbolizes hurt with no one to blame."],
    up:"象征明确而直接的伤害，指向心痛、分离与悲伤。伤痛来自真实的失去，无法回避，需要经历与接纳。", upEn:"Symbolizes clear, direct hurt, pointing to heartache, separation and sorrow. The pain comes from real loss, unavoidable, requiring experience and acceptance.",
  rev:"象征悲伤被压抑或延迟消化，情绪未获释放。或表现为麻木、回避。也可能指伤痛正在愈合、走出低谷。", revEn:"Symbolizes suppressed or delayed grief, emotion unreleased. Or it may manifest as numbness and avoidance. It may also indicate the wound healing, emerging from the low point.",
  poem:["三把剑 穿过同一颗心","背后下雨 前面也下雨","疼就疼吧 我不打算解释"]
},
{
  id:"swords-4", num:"四", name:"宝剑四", en:"Four of Swords", suit:"swords",
  key:["休息", "沉思", "恢复"], keyEn:["Rest","Contemplation","Recovery"],
  sym:["躺着的姿势｜双手合于胸前平躺。象征休息。", "墙上三剑｜墙上挂着三把剑。象征暂置的问题。", "枕边一剑｜身旁放着一把剑。象征保留的警觉。", "彩色窗｜上方有彩绘玻璃窗。象征希望之光。"],
      symEn:["Reclining pose｜Lies still, hands folded at the chest. Symbolizes rest.","Three swords on the wall｜Three swords hang on the wall. Symbolizes set-aside problems.","One sword at rest｜One sword rests beside him. Symbolizes kept alertness.","Stained-glass window｜A stained-glass window glows above. Symbolizes light of hope."],
    up:"象征休息与沉思，代表暂时退避以恢复。停歇、静养，为下一阶段积蓄力量。", upEn:"Symbolizes rest and contemplation, representing temporary withdrawal to recover. Pausing and resting, gathering strength for the next phase.",
  rev:"象征无法休息或强制休养。或表现为精力耗尽、迟迟无法恢复。也可能指该静却静不下来。", revEn:"Symbolizes inability to rest or forced recuperation. Or it may manifest as depleted energy, slow to recover. It may also indicate being unable to be still when stillness is needed.",
  poem:["三把剑挂在墙上","一把躺在手边 手一直没松","我很久 没这么安静过"]
},
{
  id:"swords-5", num:"五", name:"宝剑五", en:"Five of Swords", suit:"swords",
  key:["冲突", "无谓的胜利", "对立"], keyEn:["Conflict","Hollow Victory","Opposition"],
  sym:["两剑在手｜一人持两剑，神情得意。象征表面的胜利。", "走远的两人｜两人垂头离去。象征失败者。", "地上的两剑｜地上散落两把剑。象征代价。", "乱云｜天空布满灰云。象征紧张。"],
      symEn:["Two swords in hand｜One figure holds two swords, looking pleased. Symbolizes a hollow victory.","Two departing figures｜Two figures leave with heads bowed. Symbolizes the defeated.","Two swords on the ground｜Two swords lie scattered on the ground. Symbolizes the cost.","Turbulent clouds｜Grey clouds fill the sky. Symbolizes tension."],
    up:"象征冲突与无谓的胜利，代表损人而不利己的争执。表面得胜，实则失去更多。", upEn:"Symbolizes conflict and a hollow victory, representing a quarrel that harms others without benefiting oneself. Winning on the surface while losing more in truth.",
  rev:"象征冲突的化解或旧怨重提。或表现为愿意和解、放下胜负。也可能指悔恨与自省。", revEn:"Symbolizes the resolution of conflict or old grievances resurfacing. Or it may manifest as willingness to reconcile and lay down the win-lose. It may also indicate remorse and self-examination.",
  poem:["五把剑 散在地上","他抱走三把 剩下两把躺在泥里","赢了以后 我数了数 只剩我"]
},
{
  id:"swords-6", num:"六", name:"宝剑六", en:"Six of Swords", suit:"swords",
  key:["过渡", "疗愈", "离开"], keyEn:["Transition","Healing","Departure"],
  sym:["船头的六剑｜船上插着六把剑。象征带着伤痛前行。", "撑船的人｜船夫撑船。象征渡引。", "一浊一清｜近处水波，远处平静。象征从动荡到平静。", "低头的母子｜披着披风的人低头而坐。象征疗伤。"],
      symEn:["Six swords at the prow｜Six swords stand in the boat. Symbolizes moving on with hurt.","Boatman｜A boatman poles the boat. Symbolizes passage.","Turbid near, calm far｜Rippled water near, calm beyond. Symbolizes from turmoil to calm.","Hooded mother & child｜A cloaked figure sits with head bowed. Symbolizes healing."],
    up:"象征过渡与疗愈，代表离开困境、走向平静。带着伤痛前行，朝向更安稳的彼岸。", upEn:"Symbolizes transition and healing, representing leaving difficulty and moving toward calm. Carrying the hurt forward, toward a safer shore.",
  rev:"象征过渡受阻或难以离开。或表现为旧伤复发、情绪反复。也可能指无法放下过去。", revEn:"Symbolizes a blocked transition or difficulty leaving. Or it may manifest as old wounds reopening and emotions recurring. It may also indicate being unable to let go of the past.",
  poem:["船开走了 剑还插在船头","水很平 天很灰","我不是去更好的地方 是去安静的地方"]
},
{
  id:"swords-7", num:"七", name:"宝剑七", en:"Seven of Swords", suit:"swords",
  key:["策略", "隐瞒", "孤行"], keyEn:["Strategy","Secrecy","Going Alone"],
  sym:["怀里的五剑｜怀里抱着五把剑。象征所得。", "回头看｜回头张望。象征不安。", "营地的两剑｜营地留下两把剑。象征未取之物。", "脚尖着地｜踮脚潜行。象征隐秘。"],
      symEn:["Five swords in the arms｜Carries five swords in the arms. Symbolizes what is gained.","Looking back｜Looks back over the shoulder. Symbolizes unease.","Two swords left behind｜Two swords are left at the camp. Symbolizes what is left behind.","On tiptoe｜Sneaks on tiptoe. Symbolizes stealth."],
    up:"象征策略与隐瞒，代表以计谋达成目的、独自行动。暗中进行，可能涉及不诚实。", upEn:"Symbolizes strategy and concealment, representing achieving an end by craft and acting alone. Done in secret, possibly involving dishonesty.",
  rev:"象征计谋败露或改过自新。或表现为自我欺骗、犹豫不决。也可能指摆脱隐瞒、坦白从宽。", revEn:"Symbolizes a scheme exposed or a turn toward honesty. Or it may manifest as self-deception and hesitation. It may also indicate casting off concealment and confessing.",
  poem:["抱着五把剑 偷偷走","回头看了一眼 没人追","我骗过了所有人 除了夜里"]
},
{
  id:"swords-8", num:"八", name:"宝剑八", en:"Eight of Swords", suit:"swords",
  key:["束缚", "受限", "无力"], keyEn:["Restriction","Limitation","Powerlessness"],
  sym:["蒙眼与松绑｜双眼蒙布，身上缠绳但松散。象征自我束缚。", "八剑成栅｜八把剑插在两侧。象征围困。", "脚下的水洼｜脚下是泥泞的水洼。象征困境。", "远处的城堡｜远处有城堡。象征看似遥远的出路。"],
      symEn:["Blindfolded, loosely bound｜Blindfolded, loosely bound with rope. Symbolizes self-imposed bondage.","Eight swords as a fence｜Eight swords are planted on both sides. Symbolizes being hemmed in.","Muddy pool below｜A muddy pool lies underfoot. Symbolizes a predicament.","Distant castle｜A castle stands in the distance. Symbolizes a seemingly distant way out."],
    up:"象征束缚与受限，代表自我设限、动弹不得。看似被困，实则束缚多来自内心。", upEn:"Symbolizes bondage and restriction, representing self-imposed limits and immobility. Seemingly trapped, yet the bonds come mostly from within.",
  rev:"象征挣脱束缚、重获自由。或表现为更深的无力与恐惧。也可能指逐渐看清处境、寻求出路。", revEn:"Symbolizes breaking free and regaining freedom. Or it may manifest as deeper powerlessness and fear. It may also indicate gradually seeing the situation clearly and seeking a way out.",
  poem:["八把剑插在脚边 城堡在崖上","眼睛上的布 是自己缠的","地上全是泥 走一步滑一步","困住我的人 是我"]
},
{
  id:"swords-9", num:"九", name:"宝剑九", en:"Nine of Swords", suit:"swords",
  key:["焦虑", "梦魇", "痛苦"], keyEn:["Anxiety","Nightmares","Distress"],
  sym:["捂脸的手｜坐起双手捂脸。象征痛苦。", "墙上的九剑｜墙上横排着九把剑。象征内心的焦虑。", "被褥的花纹｜被褥上有玫瑰与星座图案。象征安慰。", "全黑的背景｜背景全黑。象征深夜的恐惧。"],
      symEn:["Hands over the face｜Sits up, hands over the face. Symbolizes anguish.","Nine swords on the wall｜Nine swords hang in a row on the wall. Symbolizes inner anxiety.","Patterned bedcover｜The bedcover bears roses and constellations. Symbolizes comfort.","Black background｜The background is black. Symbolizes the fear of deep night."],
    up:"象征焦虑与痛苦，代表深陷恐惧、难以入眠。痛苦多来自内心，在深夜里被放大。", upEn:"Symbolizes anxiety and distress, representing being deep in fear, unable to sleep. The pain comes mostly from within, magnified in the night.",
  rev:"象征痛苦加剧或开始缓解。或表现为无法摆脱的梦魇、陷入绝望。也可能指求助、寻求出口。", revEn:"Symbolizes pain intensifying or beginning to ease. Or it may manifest as inescapable nightmares and despair. It may also indicate seeking help, searching for an exit.",
  poem:["九把剑 挂在床头","我坐着 不敢躺下","杀死我的不是那件事 是我想到的第九种可能"]
},
{
  id:"swords-10", num:"十", name:"宝剑十", en:"Ten of Swords", suit:"swords",
  key:["终结", "低谷", "释放"], keyEn:["Ending","Rock Bottom","Release"],
  sym:["十剑插背｜十把剑插在背上。象征彻底的失败。", "头朝下｜面朝下趴着。象征终局。", "天边的黄｜地平线透出金光。象征黎明将至。", "摊开的手｜手指摊开。象征放下。"],
      symEn:["Ten swords in the back｜Ten swords pierce the back. Symbolizes utter defeat.","Face down｜Lies face down. Symbolizes the end.","Gold at the horizon｜Golden light breaks at the horizon. Symbolizes approaching dawn.","Open hand｜Fingers lie open. Symbolizes letting go."],
    up:"象征终结与低谷，代表彻底的结束与无可挽回的失败。跌至谷底，却也意味着再无更坏。", upEn:"Symbolizes an ending and rock bottom, representing a complete close and irretrievable failure. Having fallen to the bottom, which also means nothing worse remains.",
  rev:"象征谷底后的回升、痛苦过去。或表现为沉溺于失败、难以翻篇。也可能指最坏的时刻尚未结束。", revEn:"Symbolizes rising after rock bottom, the pain passing. Or it may manifest as dwelling in failure, unable to turn the page. It may also indicate the worst is not yet over.",
  poem:["十把剑 插在背上","远处天亮了 一点点","到底了 也就是说 不会再更坏"]
},
{
  id:"swords-p", num:"侍从", name:"宝剑侍从", en:"Page of Swords", suit:"swords",
  key:["观察", "警觉", "讯息"], keyEn:["Observation","Vigilance","Messages"],
  sym:["举剑的姿态｜双手高举宝剑。象征思想的锋芒。", "回头看｜回头张望。象征警觉。", "风｜衣发随风飘扬。象征思维活跃。", "云与鸟｜天上有云与飞鸟。象征讯息。"],
      symEn:["Sword raised high｜Raises a sword high in both hands. Symbolizes the edge of thought.","Looking back｜Looks back. Symbolizes alertness.","Wind｜Clothes and hair stream in the wind. Symbolizes an active mind.","Clouds & birds｜Clouds and birds cross the sky. Symbolizes messages."],
    up:"象征观察与警觉，代表敏锐的洞察与求知。带来思想上的讯息，保持警惕、不断探索。", upEn:"Symbolizes observation and vigilance, representing keen insight and a thirst for knowledge. Bringing messages of the mind, staying alert, always exploring.",
  rev:"象征多疑或轻率。或表现为言语伤人、搬弄是非。也可能指讯息被误读、计划生变。", revEn:"Symbolizes suspicion or recklessness. Or it may manifest as hurtful words and gossip. It may also indicate misread messages and shifting plans.",
  poem:["剑举得很高 眼睛不停转","风吹乱了头发","我什么都想知道 什么都不信"]
},
{
  id:"swords-n", num:"骑士", name:"宝剑骑士", en:"Knight of Swords", suit:"swords",
  key:["果决", "进取", "冲劲"], keyEn:["Decisiveness","Ambition","Drive"],
  sym:["冲锋的姿势｜举剑前冲。象征果决。", "四蹄腾空｜马四蹄腾空。象征迅疾。", "歪斜的树｜背景的树被风吹斜。象征风暴。", "敞着的头盔｜头盔面甲敞开。象征无畏。"],
      symEn:["Charging pose｜Charges forward, sword raised. Symbolizes decisiveness.","Horse in full gallop｜The horse gallops, all four hooves off the ground. Symbolizes speed.","Wind-bent trees｜Trees in the background bend in the wind. Symbolizes a storm.","Open visor｜The helmet's visor is open. Symbolizes fearlessness."],
    up:"象征果决与进取，代表迅捷的行动与明确的意图。直奔目标、毫不迟疑，却也容易过激。", upEn:"Symbolizes decisiveness and enterprise, representing swift action and clear intent. Heading straight for the goal without hesitation, yet prone to excess.",
  rev:"象征鲁莽或缺乏方向。或表现为冲动行事、树敌过多。也可能指行动受阻、进退失据。", revEn:"Symbolizes recklessness or lack of direction. Or it may manifest as impulsive action and too many enemies. It may also indicate blocked action, at a loss whether to advance or retreat.",
  poem:["剑指向天 马不停蹄","风把云吹散 也把人吹散","我冲过去 才发现对面没有人"]
},
{
  id:"swords-q", num:"王后", name:"宝剑王后", en:"Queen of Swords", suit:"swords",
  key:["理性", "独立", "清晰"], keyEn:["Rationality","Independence","Clarity"],
  sym:["直立的剑｜右手高举直立的剑。象征清明。", "伸出的左手｜左手掌心向外伸出。象征开放。", "侧脸｜侧脸面向一方。象征冷静。", "座上的蝶｜宝座上刻着蝴蝶。象征风元素。"],
      symEn:["Upright sword｜Raises an upright sword in the right hand. Symbolizes clarity.","Outstretched left hand｜The left hand extends palm outward. Symbolizes openness.","Profile｜Turns in profile. Symbolizes composure.","Butterfly on the throne｜A butterfly is carved on the throne. Symbolizes the air element."],
    up:"象征理性与独立，代表清醒的洞察与不受情绪左右的判断。冷静、公正、思路清晰。", upEn:"Symbolizes rationality and independence, representing clear insight and judgment unmoved by emotion. Calm, fair and clear-headed.",
  rev:"象征冷漠或偏见，理性走向刻薄。或表现为情绪化、失去判断。也可能指被误解、孤立。", revEn:"Symbolizes coldness or prejudice, reason turning harsh. Or it may manifest as emotionality and lost judgment. It may also indicate being misunderstood and isolated.",
  poem:["剑立着 手伸出去","她笑得很淡 眼里没有雾","我不是天生清醒 是哭完才学会的"]
},
{
  id:"swords-k", num:"国王", name:"宝剑国王", en:"King of Swords", suit:"swords",
  key:["理智", "权威", "判断"], keyEn:["Intellect","Authority","Judgment"],
  sym:["正坐，剑略斜｜正坐，剑身略斜。象征公正而不失弹性。", "直视｜目光直视前方。象征判断。", "袍上的云与蝶｜衣袍绣着云与蝶。象征智慧。", "背后的两只鸟｜天空有鸟飞过。象征思想的传播。"],
      symEn:["Seated, sword slightly tilted｜Sits upright, sword slightly tilted. Symbolizes fairness without rigidity.","Direct gaze｜Gazes straight ahead. Symbolizes judgment.","Clouds & butterflies on the robe｜The robe bears clouds and butterflies. Symbolizes wisdom.","Two birds behind｜Birds cross the sky. Symbolizes the spread of thought."],
    up:"象征理智与权威，代表以逻辑与原则作出公正判断。成熟、冷静、值得信赖的决策者。", upEn:"Symbolizes intellect and authority, representing fair judgment through logic and principle. A mature, calm and trustworthy decision-maker.",
  rev:"象征冷酷或独断。或表现为判断失当、滥用权力。也可能指过于理性、缺乏人情。", revEn:"Symbolizes coldness or autocracy. Or it may manifest as poor judgment and abuse of power. It may also indicate excessive rationality and a lack of warmth.",
  poem:["剑竖在正中 一丝不歪","他说话很慢 每个字都算过","我怕的不是他 是他眼里的我"]
},

/* ============ 星币 · 土 14 ============ */
{
  id:"pent-1", num:"一", name:"星币一", en:"Ace of Pentacles", suit:"pentacles",
  key:["富足", "机遇", "务实"], keyEn:["Prosperity","Opportunity","Practicality"],
  sym:["云中之手｜云中伸出一只手托着星币。象征来自上天的馈赠。", "花园与拱门｜绿色拱门通向花园。象征入口。", "白花小径｜小径旁开满白花。象征纯净。", "币上的星｜币上刻着五芒星。象征物质的价值。"],
      symEn:["Hand from the clouds｜A hand reaches from a cloud to hold a coin. Symbolizes a gift from above.","Garden & arch｜A green arch opens to a garden. Symbolizes an entrance.","White-flowered path｜White flowers bloom along the path. Symbolizes purity.","Star on the coin｜A pentagram is engraved on the coin. Symbolizes material worth."],
    up:"象征富足与机遇，代表物质层面的新开始。稳固、实在的根基，一个带来实际收益的机会。", upEn:"Symbolizes prosperity and opportunity, representing a new beginning on the material plane. A solid, tangible foundation, an opportunity that brings real gain.",
  rev:"象征机遇被错失或根基不稳。或表现为物质上的拖延、缺乏安全感。也可能指机会虽在但把握不住。", revEn:"Symbolizes a missed opportunity or unstable foundation. Or it may manifest as material delay and insecurity. It may also indicate an opportunity present yet hard to grasp.",
  poem:["一只手从云里伸出来","金币很沉 花园在下面","这次 我想要点真的"]
},
{
  id:"pent-2", num:"二", name:"星币二", en:"Two of Pentacles", suit:"pentacles",
  key:["平衡", "弹性", "权衡"], keyEn:["Balance","Flexibility","Juggling"],
  sym:["两枚币｜手中各持一枚星币。象征权衡。", "八字轨迹｜两枚币由丝带连成横 8 形。象征循环与平衡。", "背后的船｜背景有船在浪上。象征外界的变动。", "单脚立｜单脚站立，姿态灵活。象征弹性。"],
      symEn:["Two coins｜Holds a coin in each hand. Symbolizes weighing.","Figure-eight ribbon｜A ribbon links the two coins in a figure eight. Symbolizes cycle and balance.","Ship behind｜A ship rides the waves behind. Symbolizes external change.","Standing on one foot｜Stands on one foot, posture supple. Symbolizes flexibility."],
    up:"象征平衡与弹性，代表在变动中维持节奏。同时处理多项事务，需要灵活与协调。", upEn:"Symbolizes balance and flexibility, representing keeping rhythm amid change. Handling several matters at once, requiring agility and coordination.",
  rev:"象征失衡或手忙脚乱。或表现为难以兼顾、顾此失彼。也可能指失去平衡、陷入混乱。", revEn:"Symbolizes imbalance or being overwhelmed. Or it may manifest as difficulty juggling, losing one thing while tending another. It may also indicate losing balance and falling into chaos.",
  poem:["两枚币 抛起来又接住","船在浪上 起起落落","我不是贪心 我只是都不敢放下"]
},
{
  id:"pent-3", num:"三", name:"星币三", en:"Three of Pentacles", suit:"pentacles",
  key:["合作", "技艺", "建造"], keyEn:["Cooperation","Skill","Building"],
  sym:["摊开的图纸｜一人手持图纸。象征计划。", "脚手架｜工匠站在脚手架上雕刻。象征建造。", "三个人｜三人共同工作。象征协作。", "未完工的拱门｜拱门尚未完工。象征进行中的事业。"],
      symEn:["Open plan｜One figure holds a plan. Symbolizes planning.","Scaffolding｜A craftsman carves on scaffolding. Symbolizes building.","Three figures｜Three figures work together. Symbolizes collaboration.","Unfinished arch｜The arch is unfinished. Symbolizes work in progress."],
    up:"象征合作与技艺，代表专业能力的运用与协同作业。各司其职、共同建造，成果扎实可见。", upEn:"Symbolizes cooperation and skill, representing the exercise of expertise and joint work. Each doing their part, building together, the result solid and visible.",
  rev:"象征合作不畅或技艺不足。或表现为缺乏协作、各行其是。也可能指工作质量被忽视。", revEn:"Symbolizes poor cooperation or insufficient skill. Or it may manifest as lack of coordination, each going their own way. It may also indicate overlooked workmanship.",
  poem:["石匠抬头 图纸摊在手上","一个人立不起一座教堂","我只是想 有人看见我在做什么"]
},
{
  id:"pent-4", num:"四", name:"星币四", en:"Four of Pentacles", suit:"pentacles",
  key:["占有", "稳固", "守成"], keyEn:["Possession","Security","Conservatism"],
  sym:["胸前的币｜双臂环抱一枚星币。象征占有。", "头顶的币｜头顶有一枚星币。象征地位的守护。", "脚下的两枚｜脚下踩着两枚星币。象征牢牢掌控。", "背后的城｜背景是城市。象征身后的财富。"],
      symEn:["Coin at the chest｜Arms clasp a coin at the chest. Symbolizes possession.","Coin above the head｜A coin sits above the head. Symbolizes guarding one's standing.","Two coins underfoot｜Two coins underfoot. Symbolizes a firm grip.","City behind｜A city forms the background. Symbolizes wealth behind."],
    up:"象征占有与稳固，代表对资源的牢牢掌控。执着于守住已有之物，追求安定与安全。", upEn:"Symbolizes possession and security, representing firm control over resources. Clinging to what one has, seeking stability and safety.",
  rev:"象征过度守成或失去掌控。或表现为吝啬、不愿付出。也可能指放下执念、松手分享。", revEn:"Symbolizes excessive conservatism or loss of control. Or it may manifest as stinginess and unwillingness to give. It may also indicate letting go of attachment and sharing.",
  poem:["一枚抱在怀里 两枚踩在脚下","还有一枚 顶在头上","我数了三遍 还是不敢睡"]
},
{
  id:"pent-5", num:"五", name:"星币五", en:"Five of Pentacles", suit:"pentacles",
  key:["匮乏", "困顿", "孤立"], keyEn:["Lack","Hardship","Isolation"],
  sym:["雪地｜两人走在雪地中。象征困境。", "教堂的彩窗｜旁边有教堂彩窗。象征近在咫尺的援助。", "拄拐的人｜两人拄拐而行。象征困顿。", "裹紧的披风｜身裹披风。象征贫乏。"],
      symEn:["Snowy ground｜Two figures walk in the snow. Symbolizes hardship.","Church window｜A church window glows nearby. Symbolizes help within reach.","Figures on crutches｜The two walk on crutches. Symbolizes distress.","Wrapped cloaks｜Wrapped in cloaks. Symbolizes poverty."],
    up:"象征匮乏与困顿，代表物质或精神上的贫乏。身处艰难、孤立无援，却也近在援助之旁而不自知。", upEn:"Symbolizes lack and hardship, representing poverty of body or spirit. In difficulty and isolated, yet standing near help without knowing it.",
  rev:"象征走出困境、重获支撑。或表现为更深的困顿、拒绝帮助。也可能指难关将过、曙光初现。", revEn:"Symbolizes emerging from difficulty and regaining support. Or it may manifest as deeper hardship and refusal of help. It may also indicate the hard time passing, dawn appearing.",
  poem:["雪很大 窗里有光","我们低着头 从门前走过","最难的不是没有 是不肯敲门"]
},
{
  id:"pent-6", num:"六", name:"星币六", en:"Six of Pentacles", suit:"pentacles",
  key:["施与受", "慷慨", "平衡"], keyEn:["Giving & Receiving","Generosity","Balance"],
  sym:["手中的天平｜一手持天平。象征公平。", "跪着的两人｜两人跪地接受施舍。象征受助者。", "施与的手｜另一手在施舍。象征给予。", "空中的六币｜六枚星币排列空中。象征流动的财富。"],
      symEn:["Scales in hand｜One hand holds scales. Symbolizes fairness.","Two kneeling figures｜Two figures kneel to receive alms. Symbolizes the helped.","Giving hand｜The other hand gives. Symbolizes giving.","Six coins in the air｜Six coins are arranged in the air. Symbolizes flowing wealth."],
    up:"象征施与受，代表资源的流动与公平的分配。给予与接受、扶持与感恩之间的平衡。", upEn:"Symbolizes giving and receiving, representing the flow of resources and fair distribution. The balance between giving and accepting, support and gratitude.",
  rev:"象征失衡的施受或不公。或表现为吝于付出、施舍带条件。也可能指受制于人、依赖施舍。", revEn:"Symbolizes imbalanced give-and-take or injustice. Or it may manifest as grudging generosity and conditional charity. It may also indicate being beholden to others, dependent on handouts.",
  poem:["天平在左手 钱在右手","跪着的两个人 抬头看同一只手","给 是容易的","难的是 我凭什么站在这里"]
},
{
  id:"pent-7", num:"七", name:"星币七", en:"Seven of Pentacles", suit:"pentacles",
  key:["评估", "耐心", "耕耘"], keyEn:["Assessment","Patience","Cultivation"],
  sym:["拄着的锄｜拄着锄头停歇。象征暂停。", "藤上的七枚｜藤上结着七枚星币。象征未收的成果。", "凝视｜凝视着藤上的星币。象征评估。", "茂密的叶｜藤叶茂盛。象征成长。"],
      symEn:["Resting on a hoe｜Rests on a hoe. Symbolizes a pause.","Seven coins on the vine｜Seven coins hang on the vine. Symbolizes unharvested results.","Gazing｜Gazes at the coins on the vine. Symbolizes assessment.","Lush leaves｜The vine leaves are lush. Symbolizes growth."],
    up:"象征评估与耐心，代表耕耘后的审视。成果初现，需要评估投入与回报，决定继续或调整。", upEn:"Symbolizes assessment and patience, representing review after cultivation. Results beginning to show, requiring an evaluation of input and return, deciding to continue or adjust.",
  rev:"象征投入无果或急于求成。或表现为对成果失望、缺乏耐心。也可能指劳而无获、白费心力。", revEn:"Symbolizes fruitless effort or rushing for results. Or it may manifest as disappointment in the outcome and impatience. It may also indicate toil without harvest, wasted effort.",
  poem:["锄头拄着 藤爬了一人高","我数了数果子 又数了数日子","它长得比我以为的慢"]
},
{
  id:"pent-8", num:"八", name:"星币八", en:"Eight of Pentacles", suit:"pentacles",
  key:["勤勉", "精进", "专注"], keyEn:["Diligence","Refinement","Focus"],
  sym:["低头凿币｜专注地雕凿星币。象征勤勉。", "墙上的成品｜墙上挂着六枚成品。象征成果。", "矮凳｜坐在矮凳上。象征踏实。", "远处的城｜远处有城镇。象征工作与社会的连接。"],
      symEn:["Carving coins｜Carves a coin with focus. Symbolizes diligence.","Finished coins on the wall｜Six finished coins hang on the wall. Symbolizes results.","Low stool｜Sits on a low stool. Symbolizes groundedness.","Distant town｜A town lies in the distance. Symbolizes work's link to society."],
    up:"象征勤勉与精进，代表专注的投入与技能的磨练。踏实努力、精益求精，积累扎实的成果。", upEn:"Symbolizes diligence and refinement, representing focused effort and the honing of skill. Steady work, striving for excellence, accumulating solid results.",
  rev:"象征懈怠或急功近利。或表现为缺乏耐心、半途而废。也可能指重复劳动、缺乏成长。", revEn:"Symbolizes slackness or seeking quick gains. Or it may manifest as impatience and giving up halfway. It may also indicate repetitive labor without growth.",
  poem:["一枚币 敲一整天","刻好六枚 第七枚还在手里","我在打磨它 它也在打磨我"]
},
{
  id:"pent-9", num:"九", name:"星币九", en:"Nine of Pentacles", suit:"pentacles",
  key:["独立", "自律", "成就"], keyEn:["Independence","Discipline","Achievement"],
  sym:["手背上的鸟｜戴着手套的手上停着一只鸟。象征驯服。", "葡萄与九币｜身旁葡萄藤与九枚星币。象征丰收。", "独立的姿态｜独自立于园中。象征独立。", "华丽的长袍｜身着华丽长袍。象征富足。"],
      symEn:["Bird on the hand｜A bird perches on a gloved hand. Symbolizes taming.","Grapes & nine coins｜Grapevines and nine coins nearby. Symbolizes harvest.","Standing alone｜Stands alone in the garden. Symbolizes independence.","Sumptuous robe｜Wears a sumptuous robe. Symbolizes affluence."],
    up:"象征独立与自律，代表凭借自身努力获得的成就。自给自足、从容优雅，享受成果而不依赖他人。", upEn:"Symbolizes independence and self-discipline, representing achievement won through one's own effort. Self-sufficient, poised and graceful, enjoying the fruits without relying on others.",
  rev:"象征过度的自我要求或孤立。或表现为挥霍成果、缺乏自律。也可能指成就感失落、难以满足。", revEn:"Symbolizes excessive self-demand or isolation. Or it may manifest as squandering the fruits and lacking discipline. It may also indicate lost fulfillment, hard to satisfy.",
  poem:["葡萄垂到肩上 鹰在手腕","院子里只有我 和一地光","这些是我自己种的 我知道它们多贵"]
},
{
  id:"pent-10", num:"十", name:"星币十", en:"Ten of Pentacles", suit:"pentacles",
  key:["传承", "富足", "家族"], keyEn:["Legacy","Wealth","Family"],
  sym:["拱门｜一家人立于拱门之下。象征门第。", "老人｜老人坐于一旁，狗相伴。象征传承。", "排列的十币｜十枚星币按生命之树排列。象征秩序。", "身旁的孩子｜孩子依偎在旁。象征后代。"],
      symEn:["Arch｜A family stands beneath an arch. Symbolizes lineage.","Old man｜An old man sits nearby, a dog at his side. Symbolizes inheritance.","Ten coins in order｜Ten coins are arranged like the Tree of Life. Symbolizes order.","Child at his side｜A child nestles close. Symbolizes posterity."],
    up:"象征传承与富足，代表长期积累的成果与家族的稳固。物质充裕、根基深厚，惠及后代。", upEn:"Symbolizes legacy and wealth, representing long-accumulated results and family stability. Material abundance, deep roots, benefiting later generations.",
  rev:"象征家业不稳或传承断裂。或表现为物质负担、家族纷争。也可能指财务问题、根基动摇。", revEn:"Symbolizes an unstable estate or a broken lineage. Or it may manifest as material burden and family strife. It may also indicate financial trouble and shaken foundations.",
  poem:["十枚币 排成一棵树","老人 孩子 两条狗","长歌有和 独行有灯"]
},
{
  id:"pent-p", num:"侍从", name:"星币侍从", en:"Page of Pentacles", suit:"pentacles",
  key:["学习", "务实", "讯息"], keyEn:["Learning","Practicality","Messages"],
  sym:["双手托币｜双手托着星币注视。象征学习。", "站姿稳｜站姿稳健。象征踏实。", "远处的田｜远处有耕作的田地。象征现实。", "绿野与山｜背景是田野与山。象征成长。"],
      symEn:["Coin in both hands｜Holds a coin in both hands, studying it. Symbolizes learning.","Steady stance｜Steady stance. Symbolizes groundedness.","Distant fields｜Tilled fields lie in the distance. Symbolizes reality.","Fields & mountains｜Fields and mountains form the background. Symbolizes growth."],
    up:"象征学习与务实，代表脚踏实地地积累。带来现实层面的讯息，专注、可靠、勤奋。", upEn:"Symbolizes learning and practicality, representing down-to-earth accumulation. Bringing messages on the material plane, focused, dependable and diligent.",
  rev:"象征怠惰或脱离实际。或表现为缺乏专注、半途而废。也可能指机会流失、进展缓慢。", revEn:"Symbolizes idleness or being out of touch with reality. Or it may manifest as lack of focus and giving up halfway. It may also indicate lost opportunity and slow progress.",
  poem:["捧着一枚币 看得很久","阳光落在上面 有点晃眼","我什么都不懂 但我肯学"]
},
{
  id:"pent-n", num:"骑士", name:"星币骑士", en:"Knight of Pentacles", suit:"pentacles",
  key:["踏实", "责任", "勤恳"], keyEn:["Dependability","Responsibility","Diligence"],
  sym:["静立的黑马｜黑马静立不动。象征稳重。", "托币的手｜手托星币端详。象征谨慎。", "厚重的甲｜身着厚重铠甲。象征可靠。", "耕过的田｜背景是耕过的田地。象征勤恳。"],
      symEn:["Still black horse｜The black horse stands motionless. Symbolizes steadiness.","Hand bearing a coin｜Holds a coin up to study it. Symbolizes prudence.","Heavy armor｜Wears heavy armor. Symbolizes reliability.","Ploughed field｜A ploughed field forms the background. Symbolizes diligence."],
    up:"象征踏实与责任，代表稳重而可靠的推进。勤恳务实、坚持不懈，一步一个脚印。", upEn:"Symbolizes dependability and responsibility, representing steady, reliable progress. Diligent and pragmatic, persevering step by step.",
  rev:"象征停滞或过度保守。或表现为墨守成规、不愿改变。也可能指懒散、拖延。", revEn:"Symbolizes stagnation or excessive conservatism. Or it may manifest as clinging to routine and resisting change. It may also indicate laziness and delay.",
  poem:["马站着 他也坐着","不快 但每一步都算数","我等过很多人 只有他到了"]
},
{
  id:"pent-q", num:"王后", name:"星币王后", en:"Queen of Pentacles", suit:"pentacles",
  key:["务实", "滋养", "安稳"], keyEn:["Practicality","Nurturing","Security"],
  sym:["膝上的币｜膝上放着星币，双手扶着。象征守护。", "金色王冠｜头戴金冠，四周藤蔓开花。象征尊贵。", "脚边的兔｜脚边有一只兔子。象征丰饶。", "四周的花园｜身处花园之中。象征滋养。"],
      symEn:["Coin on the lap｜A coin rests on her lap, hands resting upon it. Symbolizes guardianship.","Golden crown｜Wears a gold crown, vines blossoming around. Symbolizes nobility.","Rabbit at her feet｜A rabbit sits at her feet. Symbolizes fertility.","Garden all around｜Amid a garden. Symbolizes nurturing."],
    up:"象征务实与滋养，代表安稳而富足的生活。善于经营、照顾周全，营造舒适与丰饶。", upEn:"Symbolizes practicality and nurturing, representing a secure and prosperous life. Skilled in managing and thorough in care, creating comfort and abundance.",
  rev:"象征忽视自我或过度操劳。或表现为物质至上、缺乏温度。也可能指家庭失和、照顾失衡。", revEn:"Symbolizes neglecting oneself or overworking. Or it may manifest as materialism without warmth. It may also indicate family discord and imbalanced care.",
  poem:["币抱在怀里 兔子在脚边","她身后满是藤","我把所有人的日子安顿好了 除了我的"]
},
{
  id:"pent-k", num:"国王", name:"星币国王", en:"King of Pentacles", suit:"pentacles",
  key:["成就", "稳健", "富足"], keyEn:["Achievement","Stability","Wealth"],
  sym:["托币的手｜手中托着星币。象征财富。", "葡萄藤袍｜衣袍上满是葡萄藤。象征丰收。", "座上的牛首｜宝座上刻着牛头。象征产业。", "身后的城堡｜身后有城堡。象征稳固的成就。"],
      symEn:["Hand bearing a coin｜Holds a coin in the hand. Symbolizes wealth.","Vine-patterned robe｜The robe is covered in grapevines. Symbolizes harvest.","Ox-head on the throne｜An ox-head is carved on the throne. Symbolizes industry.","Castle behind｜A castle stands behind. Symbolizes solid achievement."],
    up:"象征成就与稳健，代表成熟而务实的经营。善于积累、值得信赖，成就稳固而丰厚。", upEn:"Symbolizes achievement and stability, representing mature, pragmatic management. Skilled in accumulation and trustworthy, the achievement solid and abundant.",
  rev:"象征固执或贪婪。或表现为经营失当、守旧不前。也可能指重利轻义、缺乏远见。", revEn:"Symbolizes stubbornness or greed. Or it may manifest as mismanagement and resistance to progress. It may also indicate valuing profit over principle and lacking vision.",
  poem:["葡萄爬满袍子 城堡在背后","他什么都有 什么都不缺","我只想知道 他晚上睡得好不好"]
}

/* END */
];
