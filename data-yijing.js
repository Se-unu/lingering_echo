/* 月山 · 六十四卦数据
   lower/upper 为下卦、上卦（乾兑离震巽坎艮坤），六爻自下而上由 JS 计算
   text 卦辞 / textRead 卦辞今译 / yao 六爻原文 / yaoRead 六爻今译
   read 早期读法、poem 早期草稿：均不参与渲染，正式意象见 notes.js 的 hex-01~64
   说明：不作预测之用。 */

window.YIJING = [

{ n:1, name:"乾", en:"Qian · Heaven", full:"乾为天", lower:"乾", upper:"乾", key:["刚健","创始","自强"], keyEn:["Strength","Creativity","Perseverance"],
  text:"元亨利贞。", textEn:"A great beginning, a clear way through, gain in holding firm.",
  textRead:"事物创始而亨通，和谐有利，贞正而坚固。",
  yao:[
    "潜龙勿用。",
    "见龙在田，利见大人。",
    "君子终日乾乾，夕惕若，厉无咎。",
    "或跃在渊，无咎。",
    "飞龙在天，利见大人。",
    "亢龙有悔。"
  ], yaoEn:["The dragon lies hidden; do not act.","The dragon appears in the field; gain in meeting the great man.","The noble man works without pause by day, and by night is still alert. Danger, but no fault.","Now leaping, now staying in the depth; no fault.","The dragon flies in the sky; gain in meeting the great man.","The dragon flies too high; there will be regret."],
  yaoRead:["龙潜伏在水下，暂时不宜施展作为。", "龙出现在田野上，宜于会见有德有位的大人。", "君子整日勤勉不懈，到了夜晚仍怀忧惕；虽有危险，也不会有过失。", "或者跃起，或者退处在渊，都不会有过失。", "龙飞翔在天空，宜于会见有德有位的大人。", "龙飞得过高，将有悔恨。"],
  read:"六爻皆阳，生生不息。此时该动、该出头，但同样是阳，位置不同，动作也不同。",
  poem:["六条线 全是阳","龙在渊里 也在天上","什么时候该动 我问的是这个"], },

{ n:2, name:"坤", en:"Kun · Earth", full:"坤为地", lower:"坤", upper:"坤", key:["承载","柔顺","厚德"], keyEn:["Receptivity","Devotion","Nurturing"],
  text:"元亨，利牝马之贞。君子有攸往，先迷后得主，利。西南得朋，东北丧朋。安贞吉。", textEn:"A great beginning, a clear way through; gain in the firmness of a mare. When the noble man sets out, leading loses him, following finds him a master — this is the gain. In the southwest he finds friends, in the northeast he loses them. Rest in firmness and it is good.",
  textRead:"创始而亨通，宜于像母马那样柔顺守正。君子有所前往，抢先则迷失，随后则得其主，有利。往西南得到朋友，往东北失去朋友。安于守正则吉。",
  yao:[
    "履霜，坚冰至。",
    "直方大，不习无不利。",
    "含章可贞。或从王事，无成有终。",
    "括囊，无咎无誉。",
    "黄裳，元吉。",
    "龙战于野，其血玄黄。"
  ], yaoEn:["Treading on frost: hard ice is coming.","Straight, square, large; without practice, nothing is against it.","Brightness held in, firmness kept. Should one serve the king's affairs, claim no achievement and there will be an end well made.","A sack tied shut: no fault, no praise.","A yellow lower robe: greatly good.","Dragons fight in the open; their blood runs dark and yellow."],
  yaoRead:["踩到薄霜，坚冰就要到了。", "正直、端方、宽大，不必刻意修习，也没有什么不利。", "含藏美质而守正。或者辅助君王之事，不居其成，而能有善终。", "扎紧袋口，既无过失，也无称誉。", "黄色的下裳，大为吉祥。", "龙在旷野上交战，流血青黄相杂。"],
  read:"六爻皆阴，承载。不争先，把事接下来、把地犁好，就是此刻最大的力量。",
  poem:["六条线 全断着","地不说话 什么都长出来","我一直以为 弱是没本事"], },

{ n:3, name:"屯", en:"Zhun · Beginning with Hardship", full:"水雷屯", lower:"震", upper:"坎", key:["初生","艰难","扎根"], keyEn:["Beginning","Struggle","Rooting"],
  text:"元亨利贞。勿用有攸往，利建侯。", textEn:"A great beginning, a clear way through, gain in holding firm. Do not set out; gain in setting up helpers.",
  textRead:"创始、亨通、和谐有利、贞正坚固。不宜有所前往，宜于建立诸侯。",
  yao:[
    "磐桓，利居贞，利建侯。",
    "屯如邅如，乘马班如。匪寇婚媾，女子贞不字，十年乃字。",
    "即鹿无虞，惟入于林中。君子几不如舍，往吝。",
    "乘马班如，求婚媾。往吉，无不利。",
    "屯其膏，小贞吉，大贞凶。",
    "乘马班如，泣血涟如。"
  ], yaoEn:["Held back at the gate; gain in staying firm, gain in setting up helpers.","Hard going, turning in circles, the horse paces and will not leave. Not a raider but a suitor. The woman holds firm and does not pledge; in ten years she pledges.","Chasing deer with no guide, one only loses the way in the woods. The noble man reads the moment and lets it go; to press on brings shame.","The horse paces and will not leave; seek the union. Going is good, nothing is against it.","Grace kept back and not shared: small firmness is good, great firmness is ill.","The horse paces and will not leave; tears of blood fall without end."],
  yaoRead:["徘徊难进，宜于守正而居，宜于建立诸侯。", "艰难迂回，骑马盘旋不进。来者不是寇贼，是来求婚的。女子守正不嫁，十年之后才出嫁。", "追逐鹿而没有虞人引导，只会陷入林中。君子见机，不如舍弃；勉强前往，必有憾惜。", "骑马盘旋，前去求婚。前往则吉，无所不利。", "囤积恩泽而不施予。小事守正则吉，大事守正则凶。", "骑马盘旋不进，泣血涟涟。"],
  read:"草刚出土，上面压着石头。别急着长大，先扎住根。开头难，是常态不是例外。",
  poem:["雷在地下 雨在天上","芽顶着一块石头","我不是不想长 是还不到时候"] },

{ n:4, name:"蒙", en:"Meng · Youthful Folly", full:"山水蒙", lower:"坎", upper:"艮", key:["蒙昧","求教","启蒙"], keyEn:["Inexperience","Seeking","Learning"],
  text:"亨。匪我求童蒙，童蒙求我。初筮告，再三渎，渎则不告。利贞。", textEn:"A way through. It is not I who seek the young fool; the young fool seeks me. At the first casting I answer; twice and thrice is a trespass, and a trespass is not answered. Gain in holding firm.",
  textRead:"亨通。不是我求教于蒙昧的童子，而是童子来求教于我。初次占筮就告诉他，再三占问便是亵渎，亵渎就不再告诉他。宜于守正。",
  yao:[
    "发蒙，利用刑人，用说桎梏，以往吝。",
    "包蒙吉，纳妇吉，子克家。",
    "勿用取女，见金夫，不有躬，无攸利。",
    "困蒙，吝。",
    "童蒙，吉。",
    "击蒙，不利为寇，利御寇。"
  ], yaoEn:["Opening the dark: gain in discipline, in loosing the fetters. To go on this way brings shame.","Bearing with the dark is good; taking a wife is good; the son can carry the house.","Do not take this woman: she sees a man of means and loses herself. Nothing is gained.","Darkness pent up: shame.","The dark of a child: good.","Striking the dark awake: no gain in raiding, gain in warding off raiders."],
  yaoRead:["启发蒙昧，宜于用刑罚立威，使人脱去桎梏；若一味如此下去，则有憾惜。", "包容蒙昧的人则吉，娶妻则吉，儿子能承当家事。", "不宜娶这样的女子，她见到有钱的男子便不能自守，没有什么好处。", "困在蒙昧之中，有憾惜。", "像童子那样蒙昧而肯求教，吉祥。", "敲击蒙昧的人使他醒悟：不宜像寇贼那样施暴，宜于防御寇贼。"],
  read:"不懂就是不懂，问出来才有解。老师不会主动来找你，得你自己开口。",
  poem:["山下有水 雾没散","孩子站在门口 没敢问","我装懂的那些年 全白过了"] },

{ n:5, name:"需", en:"Xu · Waiting", full:"水天需", lower:"乾", upper:"坎", key:["等待","蓄势","有信"], keyEn:["Patience","Preparation","Trust"],
  text:"有孚，光亨，贞吉。利涉大川。", textEn:"With trust within, a bright way through; firmness is good. Gain in crossing the great river.",
  textRead:"有诚信，光明亨通，守正则吉。宜于渡过大河。",
  yao:[
    "需于郊，利用恒，无咎。",
    "需于沙，小有言，终吉。",
    "需于泥，致寇至。",
    "需于血，出自穴。",
    "需于酒食，贞吉。",
    "入于穴，有不速之客三人来，敬之终吉。"
  ], yaoEn:["Waiting in the open country: gain in keeping to the constant; no fault.","Waiting on the sand: a little talk against you; in the end, good.","Waiting in the mud: it draws the raiders near.","Waiting in blood: come out of the pit.","Waiting with meat and drink: firmness is good.","Fallen into the pit; three guests come uninvited. Meet them with respect, and the end is good."],
  yaoRead:["在郊野等待，宜于保持恒常，没有过失。", "在沙地上等待，稍有言语之争，最终吉祥。", "在泥泞中等待，招致寇贼到来。", "在血泊中等待，从陷穴中脱出。", "在酒食中等待，守正则吉。", "落入陷穴，有三位不请自来的客人；敬待他们，最终吉祥。"],
  read:"水在天上，还没下。有信，就不慌。该等的等，该渡的渡，别把等当成不动。",
  poem:["云在天上 雨还没落","我把鞋摆好 坐着","等 也是要做的事"] },

{ n:6, name:"讼", en:"Song · Conflict", full:"天水讼", lower:"坎", upper:"乾", key:["争讼","退让","止争"], keyEn:["Dispute","Retreat","Ceasing Strife"],
  text:"有孚窒惕，中吉，终凶。利见大人，不利涉大川。", textEn:"Truth blocked, keep wary: stop midway and it is good, press to the end and it is ill. Gain in meeting the great man; no gain in crossing the great river.",
  textRead:"有诚信而窒塞，心存戒惕；中途而止则吉，争到底则凶。宜于会见大人，不宜渡过大河。",
  yao:[
    "不永所事，小有言，终吉。",
    "不克讼，归而逋，其邑人三百户，无眚。",
    "食旧德，贞厉，终吉。或从王事，无成。",
    "不克讼，复即命，渝安贞，吉。",
    "讼，元吉。",
    "或锡之鞶带，终朝三褫之。"
  ], yaoEn:["Do not draw the quarrel out: a little talk against you; in the end, good.","Losing the case, go home and keep out of sight. For the three hundred households of his town, no harm.","Live on the old merit; firm, though in danger; in the end, good. Should one serve the king's affairs, claim no achievement.","Losing the case, turn back to what is right; change, rest in firmness: good.","The quarrel judged: greatly good.","A broad belt may be granted — stripped away three times before the morning is out."],
  yaoRead:["不把争讼的事拖长，稍有言语之争，最终吉祥。", "争讼不胜，回来躲避；他的封邑三百户人家，没有灾祸。", "安享旧有的德业，守正而有危险，最终吉祥。或者辅助君王之事，不居其成。", "争讼不胜，回心转意，归于正理，改变而安于守正，吉祥。", "争讼而得其平，大为吉祥。", "或许被赐予大带，但一个早上就被剥夺三次。"],
  read:"争到底没有赢家。中途停下来谈，比赢一场更划算。这口气，代价你算过没有。",
  poem:["天往上 水往下","两个人往反方向走","赢了这场 我会失去什么"] },

{ n:7, name:"师", en:"Shi · The Army", full:"地水师", lower:"坎", upper:"坤", key:["用众","纪律","统率"], keyEn:["Discipline","Leadership","Mobilization"],
  text:"贞，丈人吉，无咎。", textEn:"Firmness; with a seasoned man at the head, good, no fault.",
  textRead:"守正，由老成持重的人统率则吉，没有过失。",
  yao:[
    "师出以律，否臧凶。",
    "在师中，吉无咎，王三锡命。",
    "师或舆尸，凶。",
    "师左次，无咎。",
    "田有禽，利执言，无咎。长子帅师，弟子舆尸，贞凶。",
    "大君有命，开国承家，小人勿用。"
  ], yaoEn:["The army sets out under rule; without rule, whatever the outcome, ill.","Within the army, at its centre: good, no fault; the king grants honour three times.","The army may come home with the dead on a cart: ill.","The army camps to the rear: no fault.","Birds and beasts spoil the field; gain in naming the offence and taking it up; no fault. Let the elder son lead: good. Let the younger lead and the dead come home on a cart: firmness, but ill.","The great ruler issues orders: fiefs are opened, houses are given. Do not use the small man."],
  yaoRead:["出兵要有纪律；纪律不良，无论胜负都凶。", "统兵而居军中，吉祥无过失，君王三次颁命嘉奖。", "军队或许要以车载尸而归，凶。", "军队退驻于左方，没有过失。", "田中有禽兽为害，宜于声明其罪而讨之，没有过失。由长子统率军队则可，由无能的弟子统率，就要以车载尸而归；守此必凶。", "君王颁下诏命，封功臣为诸侯、为大夫；小人不可任用。"],
  read:"规矩先立，人心才齐。领人的人，得先让人服，不是先让人怕。",
  poem:["地在上 水在下","兵要有人带 才叫兵","我不怕人多 我怕自己不够正"] },

{ n:8, name:"比", en:"Bi · Holding Together", full:"水地比", lower:"坤", upper:"坎", key:["亲附","依靠","择主"], keyEn:["Union","Reliance","Choosing"],
  text:"吉。原筮元永贞，无咎。不宁方来，后夫凶。", textEn:"Good. Cast again: great, lasting, firm — no fault. The restless lands come over; the one who comes last is ill.",
  textRead:"吉祥。再三占筮，具备善长、恒久、贞正之德，没有过失。不安宁的方国也来亲附，迟来的人则有凶。",
  yao:[
    "有孚比之，无咎。有孚盈缶，终来有它，吉。",
    "比之自内，贞吉。",
    "比之匪人。",
    "外比之，贞吉。",
    "显比，王用三驱，失前禽。邑人不诫，吉。",
    "比之无首，凶。"
  ], yaoEn:["Draw near with trust: no fault. Trust filled to the brim like a jar; in the end something else arrives: good.","Drawing near from within: firmness is good.","Drawing near to the wrong man.","Drawing near from without: firmness is good.","Drawing near in the open: the king hunts from three sides and lets the game ahead go free. The people of the town need no warning: good.","Drawing near with no head to it: ill."],
  yaoRead:["以诚信相亲附，没有过失。诚信充盈如酒满缶，终将有意外的好事，吉祥。", "从内心亲附于人，守正则吉。", "亲附于不当亲附的人。", "在外亲附于人，守正则吉。", "光明正大地亲附。君王田猎只驱三面，放走前面的禽兽；邑中之人不必戒备，吉祥。", "亲附而无所为首，凶。"],
  read:"找一个能靠的地方，也做别人能靠的地方。晚了，位置就没了。",
  poem:["水在地上 流成一片","靠近 是有时限的","我总在最后一天 才想靠过去"] },

{ n:9, name:"小畜", en:"Xiao Xu · Taming Power of the Small", full:"风天小畜", lower:"乾", upper:"巽", key:["蓄积","未雨","小成"], keyEn:["Accumulation","Restraint","Small Gain"],
  text:"亨。密云不雨，自我西郊。", textEn:"A way through. Dense cloud, no rain, drifting from my western fields.",
  textRead:"亨通。浓云密布而不降雨，云气从我西边的郊野飘来。",
  yao:[
    "复自道，何其咎，吉。",
    "牵复，吉。",
    "舆说辐，夫妻反目。",
    "有孚，血去惕出，无咎。",
    "有孚挛如，富以其邻。",
    "既雨既处，尚德载。妇贞厉，月几望，君子征凶。"
  ], yaoEn:["Returning by one's own road: what fault could there be? Good.","Drawn back with others: good.","The cart loses a spoke; man and wife look at each other askance.","With trust within, hurt departs and fear lets go: no fault.","Trust that binds: wealth shared with the neighbour.","The rain has fallen and stopped; virtue is loaded high. A woman's firmness brings danger; at the near-full moon, the noble man's march is ill."],
  yaoRead:["循着自己的正道返回，哪里会有过失，吉祥。", "被牵引着一同返回，吉祥。", "车轮脱落了辐条，夫妻反目失和。", "心怀诚信，伤害远离、忧惧解脱，没有过失。", "心怀诚信而紧密相连，与邻人一同富足。", "雨已落下，也已停歇，这是尊尚德行、积载深厚的结果。妇人若固执自守则有危险；月亮将圆之时，君子若有所前往则凶。"],
  read:"云聚得很厚，雨还没下。攒着，还没到时候。小步蓄积，别急着下一场大雨。",
  poem:["云压得很低 就是不下","西边还有一点光","攒着的日子 最难挨"] },

{ n:10, name:"履", en:"Lü · Treading", full:"天泽履", lower:"兑", upper:"乾", key:["谨慎","践履","守礼"], keyEn:["Caution","Conduct","Propriety"],
  text:"履虎尾，不咥人，亨。", textEn:"Treading on the tiger's tail: it does not bite. A way through.",
  textRead:"踩到老虎的尾巴，老虎却不咬人，亨通。",
  yao:[
    "素履，往无咎。",
    "履道坦坦，幽人贞吉。",
    "眇能视，跛能履，履虎尾，咥人，凶。武人为于大君。",
    "履虎尾，愬愬终吉。",
    "夬履，贞厉。",
    "视履考祥，其旋元吉。"
  ], yaoEn:["Treading plain: going on, no fault.","The road is level and wide; the quiet man, firm, is good.","One-eyed yet thinking he sees, lame yet thinking he walks: tread the tiger's tail and it bites. Ill. The soldier plays at being ruler.","Treading on the tiger's tail, wary at every step: in the end, good.","Treading with decision: firm, but in danger.","Look back over the road and read its signs; come round full circle and it is greatly good."],
  yaoRead:["以质朴本色行事，前往没有过失。", "行走在平坦的大道上，恬淡自守的人守正则吉祥。", "眼睛偏盲却自以为看得清，脚跛却自以为走得稳；这样去踩虎尾，被虎咬伤，凶险。如同武士硬要充当君主。", "踩到虎尾，戒惧谨畏，最终吉祥。", "刚决果断地前行，守正也有危险。", "回顾所行之路，考察其中的征兆；能反复省察周全，大为吉祥。"],
  read:"踩在虎尾上。位置险，但礼数周全就能过。小心，不等于退。",
  poem:["踩在虎尾上 脚不敢重","它回头看了我一眼","我怕了很久 它没咬"] },

{ n:11, name:"泰", en:"Tai · Peace", full:"地天泰", lower:"乾", upper:"坤", key:["通泰","交合","极盛"], keyEn:["Harmony","Communion","Prosperity"],
  text:"小往大来，吉亨。", textEn:"The small departs, the great arrives: good, a way through.",
  textRead:"小的去而大的来，吉祥亨通。",
  yao:[
    "拔茅茹，以其汇，征吉。",
    "包荒，用冯河，不遐遗，朋亡，得尚于中行。",
    "无平不陂，无往不复。艰贞无咎。勿恤其孚，于食有福。",
    "翩翩，不富以其邻，不戒以孚。",
    "帝乙归妹，以祉元吉。",
    "城复于隍，勿用师。自邑告命，贞吝。"
  ], yaoEn:["Pulling up couch grass, the roots come with it: going out is good.","Bear with the waste ground, cross the river on foot, leave no one far off, take no party: thus one keeps to the middle road.","No ground stays level, nothing goes without return. Firmness in hardship, no fault. Do not fret that your trust goes unseen; in your daily bread there is blessing.","Light and easy, not rich on its own but sharing with the neighbour, trusted without being asked.","The ruler gives his daughter in marriage: blessing, greatly good.","The wall falls back into the moat; do not march. Orders go out from the town only: firm, but shame."],
  yaoRead:["拔起茅草，根系相连，同类相牵而出；前往吉祥。", "能包容荒秽，敢于徒步涉过大河，不遗弃远方的人，不结私党；这样才合于中正之道。", "没有只平不斜的地，没有只去不返的事。在艰难中守正则没有过失。不必忧虑诚信不被信，在食禄上自有福分。", "往来轻捷，不以财货自居富厚而与邻人共有，不必告诫而彼此以诚相待。", "帝乙嫁出少女，因此得福，大为吉祥。", "城墙倾覆到城壕之中，不可兴师。只从本邑发布政令，守正也有憾惜。"],
  read:"天地交，上下通气，是最顺的时候。顺的时候更要看住自己——否，已经从这里开始了。",
  poem:["地在上 天在下 才叫交","什么都通了 我反而怕","上次笑得最响 是塌之前"] },

{ n:12, name:"否", en:"Pi · Standstill", full:"天地否", lower:"坤", upper:"乾", key:["闭塞","不通","守己"], keyEn:["Obstruction","Stagnation","Self-preservation"],
  text:"否之匪人，不利君子贞，大往小来。", textEn:"Closed, and no way for men; no gain for the noble man in holding firm. The great departs, the small arrives.",
  textRead:"闭塞不通，不是人道通行之时；不利于君子守正，大的去而小的来。",
  yao:[
    "拔茅茹，以其汇，贞吉亨。",
    "包承，小人吉，大人否亨。",
    "包羞。",
    "有命无咎，畴离祉。",
    "休否，大人吉。其亡其亡，系于苞桑。",
    "倾否，先否后喜。"
  ], yaoEn:["Pulling up couch grass, the roots come with it: firmness is good and carries through.","Bearing and flattering: good for the small man, a closing for the great man — yet he carries through.","Bearing what is shameful.","With the mandate, no fault; companions share the blessing.","The closing eased: the great man is good. It may fall, it may fall — tied to a clump of mulberry, and it holds.","The closing overturned: first shut, then glad."],
  yaoRead:["拔起茅草，根系相连，同类相牵；守正则吉祥亨通。", "一味包容承顺，小人由此得吉，大人却须自守闭塞才能亨通。", "所包藏的都是羞耻。", "顺承天命就没有过失，同类都依附而获得福祉。", "止息闭塞之局，大人吉祥。常怀「将要灭亡、将要灭亡」的忧惧，就像系在丛生的桑树上那样牢固。", "倾覆闭塞之局，先有闭塞，后有喜悦。"],
  read:"天在上，地在下，各走各的。话说不进去，事推不动。此时不是硬闯，是守住自己那点东西。",
  poem:["天越走越高 地越沉越低","中间空着 谁也不下来","我不喊了 先把自己收好"] },

{ n:13, name:"同人", en:"Tong Ren · Fellowship", full:"天火同人", lower:"离", upper:"乾", key:["同道","开放","结盟"], keyEn:["Community","Openness","Alliance"],
  text:"同人于野，亨。利涉大川，利君子贞。", textEn:"Gathering men in the open: a way through. Gain in crossing the great river, gain for the noble man in holding firm.",
  textRead:"在旷野与人和同，亨通。宜于渡过大河，宜于君子守正。",
  yao:[
    "同人于门，无咎。",
    "同人于宗，吝。",
    "伏戎于莽，升其高陵，三岁不兴。",
    "乘其墉，弗克攻，吉。",
    "同人先号咷而后笑，大师克相遇。",
    "同人于郊，无悔。"
  ], yaoEn:["Gathering at the gate: no fault.","Gathering within the clan: shame.","Weapons hid in the brush, climbing the high mound to look: three years and nothing moves.","Up on his wall, yet unable to strike: good.","Gathering men weep first and laugh after; the host breaks through and they meet.","Gathering in the far fields: no regret."],
  yaoRead:["在门外与人和同，没有过失。", "只在宗族之内与人和同，有憾惜。", "把兵众埋伏在草莽之中，登上高丘瞭望，三年不敢发动。", "登上他的城墙，却不能进攻，吉祥。", "与人和同的人先痛哭而后欢笑，大军攻克阻隔，终于相会。", "在郊外与人和同，没有悔恨。"],
  read:"别只在圈子里找同类，走到旷野上去。同心的人，往往不在近处。",
  poem:["火在天底下 亮得很开","走出来的人 才看得见彼此","我找了很久 原来不在身边"] },

{ n:14, name:"大有", en:"Da You · Possession in Great Measure", full:"火天大有", lower:"乾", upper:"离", key:["丰有","光明","分享"], keyEn:["Abundance","Clarity","Sharing"],
  text:"元亨。", textEn:"A great beginning; a way through.",
  textRead:"大为亨通。",
  yao:[
    "无交害，匪咎，艰则无咎。",
    "大车以载，有攸往，无咎。",
    "公用亨于天子，小人弗克。",
    "匪其彭，无咎。",
    "厥孚交如，威如，吉。",
    "自天祐之，吉无不利。"
  ], yaoEn:["No harm in the dealings; no fault. Keep the sense of hardship and no fault.","The great cart loads up; there is somewhere to go: no fault.","The lord offers it to the ruler; the small man cannot.","Not swelled with his own plenty: no fault.","His trust meets others, and it carries weight: good.","Heaven helps him: good, nothing is against it."],
  yaoRead:["不涉入有害之事，就没有过失；常存艰难之心，就没有过失。", "用大车装载，有所前往，没有过失。", "公侯以所得献享于天子，小人做不到。", "不炫耀盛大，就没有过失。", "以诚信与人交往，又有威严，吉祥。", "从上天得到佑助，吉祥而无所不利。"],
  read:"有得多，就要会给。火在天上，照见的不只是你的田。",
  poem:["太阳挂在正上方","什么都被照亮 也包括亏欠","有的越多 手要越松"] },

{ n:15, name:"谦", en:"Qian · Modesty", full:"地山谦", lower:"艮", upper:"坤", key:["谦下","有余","终吉"], keyEn:["Humility","Balance","Completion"],
  text:"亨，君子有终。", textEn:"A way through; the noble man ends well.",
  textRead:"亨通，君子能有善终。",
  yao:[
    "谦谦君子，用涉大川，吉。",
    "鸣谦，贞吉。",
    "劳谦，君子有终，吉。",
    "无不利，撝谦。",
    "不富以其邻，利用侵伐，无不利。",
    "鸣谦，利用行师，征邑国。"
  ], yaoEn:["Humble and again humble: the noble man crosses the great river by it. Good.","Humility that is heard: firmness is good.","Humility that labours: the noble man ends well. Good.","Nothing is against him: humility put to use.","Not rich on its own but sharing with the neighbour: gain in taking up arms; nothing is against it.","Humility that is heard: gain in moving troops, in setting one's own town right."],
  yaoRead:["谦而又谦的君子，凭此渡过大河，吉祥。", "谦德著于声名，守正则吉祥。", "劳苦而谦逊，君子能有善终，吉祥。", "无所不利，在于发扬谦德。", "不以财货自居富厚而与邻人共有，宜于兴兵讨伐，无所不利。", "谦德著于声名，宜于出兵，征讨本邑之邦。"],
  read:"山藏在地下。最有分量的人，站得最低。谦不是姿态，是有余。",
  poem:["一座山 埋在地里","它什么都不说 却最高","我以前把低 当成了输"] },

{ n:16, name:"豫", en:"Yu · Enthusiasm", full:"雷地豫", lower:"坤", upper:"震", key:["顺动","欢愉","预备"], keyEn:["Joy","Harmony","Preparedness"],
  text:"利建侯行师。", textEn:"Gain in setting up helpers, in moving troops.",
  textRead:"宜于封建诸侯、出兵行师。",
  yao:[
    "鸣豫，凶。",
    "介于石，不终日，贞吉。",
    "盱豫，悔。迟有悔。",
    "由豫，大有得。勿疑，朋盍簪。",
    "贞疾，恒不死。",
    "冥豫，成有渝，无咎。"
  ], yaoEn:["Crowing over one's ease: ill.","Firm as a stone, and not waiting out the day: firmness is good.","Eyes on the ease, hoping for it: regret. Delay brings regret too.","Ease that comes from him: greatly gained. Doubt nothing; friends gather as hair to the pin.","Firm, but ailing: long-lasting, not fatal.","Ease gone dark: if what is done can be changed, no fault."],
  yaoRead:["自鸣得意于逸乐，凶险。", "操守坚如磐石，不等一天过完就已察知几微，守正则吉祥。", "张目仰视以求逸乐，会有悔恨；迟疑也会有悔恨。", "逸乐由此而生，大有所得。不要猜疑，朋友会像发聚于簪那样会合。", "守正而有疾患，长久不至于死亡。", "昏冥于逸乐，事成之后若能变改，就没有过失。"],
  read:"雷出地奋。顺人心而动，才叫豫。一个人高兴不叫豫，一群人跟着才叫。",
  poem:["雷从地里起来","地跟着动了动","我高兴的时候 身边有没有人"] },

{ n:17, name:"随", en:"Sui · Following", full:"泽雷随", lower:"震", upper:"兑", key:["随时","跟从","择所随"], keyEn:["Following","Adaptation","Choice"],
  text:"元亨利贞，无咎。", textEn:"A great beginning, a clear way through, gain in holding firm; no fault.",
  textRead:"大为亨通，宜于守正，没有过失。",
  yao:[
    "官有渝，贞吉。出门交有功。",
    "系小子，失丈夫。",
    "系丈夫，失小子。随有求得，利居贞。",
    "随有获，贞凶。有孚在道，以明，何咎。",
    "孚于嘉，吉。",
    "拘系之，乃从维之。王用亨于西山。"
  ], yaoEn:["The office changes; firmness is good. Going out to meet others brings achievement.","Holding to the small man, one loses the great man.","Holding to the great man, one loses the small man. Following, one seeks and finds; gain in staying firm.","Following, one gains; firmness, but ill. With trust in the way and clear sight, what fault could there be?","Trust placed in what is good: good.","Bound fast, then tied with cords. The king makes offering on the western hill."],
  yaoRead:["所主之事有所变改，守正则吉。走出门去与人交往，会有功绩。", "系恋于年少的人，就会失去年长的人。", "系从于年长的人，就舍弃年少的人。随从而有所求便有所得，宜于安居守正。", "随从而有所收获，守此则凶。若心怀诚信、合于正道，因而光明磊落，又有什么过失。", "把诚信系于美善，吉祥。", "拘系住他，又从而捆缚住他。君王因此在西山献享神灵。"],
  read:"跟着走，但要知道自己在跟什么。随时不是随便。",
  poem:["雷藏在泽下","跟着谁走 比走多快重要","我随了很多年 才问这一句"] },

{ n:18, name:"蛊", en:"Gu · Repairing the Decayed", full:"山风蛊", lower:"巽", upper:"艮", key:["积弊","整饬","承前"], keyEn:["Correction","Reform","Inheritance"],
  text:"元亨，利涉大川。先甲三日，后甲三日。", textEn:"A great beginning, a way through; gain in crossing the great river. Three days before the first, three days after.",
  textRead:"大为亨通，宜于渡过大河。在甲日之前三日，在甲日之后三日。",
  yao:[
    "干父之蛊，有子，考无咎，厉终吉。",
    "干母之蛊，不可贞。",
    "干父之蛊，小有悔，无大咎。",
    "裕父之蛊，往见吝。",
    "干父之蛊，用誉。",
    "不事王侯，高尚其事。"
  ], yaoEn:["Setting right the decay of the father: there is a son, the father is without fault. Danger, but in the end good.","Setting right the decay of the mother: one must not hold firm.","Setting right the decay of the father: a little regret, no great fault.","Widening the father's decay: going on brings shame.","Setting right the decay of the father: praise comes of it.","Not serving kings or lords; one lifts one's own work high."],
  yaoRead:["匡正父辈留下的弊事，有这样的儿子，先父便没有过失；虽有危险，最终吉祥。", "匡正母辈留下的弊事，不可固执强硬。", "匡正父辈的弊事，稍有悔恨，没有大的过失。", "宽纵父辈的弊事，如此下去会有憾惜。", "匡正父辈的弊事，因而得到称誉。", "不奉事王侯，把自己的志节看得高洁。"],
  read:"器皿里生了虫。积弊要治，治之前先想清楚：这是谁留下的，又要留给谁。",
  poem:["风被山挡住 闷在里头","器皿翻过来 底下全是虫","该我收拾的 我认"] },

{ n:19, name:"临", en:"Lin · Approach", full:"地泽临", lower:"兑", upper:"坤", key:["临下","亲近","八月有凶"], keyEn:["Approach","Closeness","Caution"],
  text:"元亨利贞。至于八月有凶。", textEn:"A great beginning, a clear way through, gain in holding firm. By the eighth month there will be ill.",
  textRead:"大为亨通，宜于守正。到了八月将有凶险。",
  yao:[
    "咸临，贞吉。",
    "咸临，吉无不利。",
    "甘临，无攸利。既忧之，无咎。",
    "至临，无咎。",
    "知临，大君之宜，吉。",
    "敦临，吉无咎。"
  ], yaoEn:["Approaching with feeling: firmness is good.","Approaching with feeling: good, nothing is against it.","Sweet-talking approach: nothing is gained. Once the worry is taken to heart, no fault.","Approaching in person: no fault.","Approaching with understanding: fit for a great ruler. Good.","Approaching with generosity: good, no fault."],
  yaoRead:["以感通之心临下，守正则吉。", "以感通之心临下，吉祥而无所不利。", "以甜言媚语临下，没有什么好处。既已知忧惧，就没有过失。", "亲身到临，没有过失。", "以明智临下，宜于大君，吉祥。", "以敦厚临下，吉祥没有过失。"],
  read:"居高临下，靠近了。但别把靠近当成拥有——八月有凶，说的是盛极之后的凉。",
  poem:["地在上 泽在下","我俯身看了看 很近","靠得太近 就看不见了"] },

{ n:20, name:"观", en:"Guan · Contemplation", full:"风地观", lower:"坤", upper:"巽", key:["观察","示范","静看"], keyEn:["Observation","Example","Reflection"],
  text:"盥而不荐，有孚颙若。", textEn:"The hands are washed, the offering not yet made: trust within, and a face turned upward.",
  textRead:"洗手洁敬而未献祭品之时，心怀诚信，庄严肃穆。",
  yao:[
    "童观，小人无咎，君子吝。",
    "窥观，利女贞。",
    "观我生，进退。",
    "观国之光，利用宾于王。",
    "观我生，君子无咎。",
    "观其生，君子无咎。"
  ], yaoEn:["A child's view: no fault in a small man, shame in a noble one.","A view through the crack: gain in a woman's firmness.","Looking at one's own life: to go forward or back.","Looking at the light of the land: gain in being a guest of the king.","Looking at one's own life: the noble man is without fault.","Looking at his own life: the noble man is without fault."],
  yaoRead:["像幼童那样观看，小人没有过失，君子则有憾惜。", "从门缝里窥看，宜于女子守正。", "省察自己的行止，以定进退。", "观看国家的光辉，宜于作君王的宾客。", "省察自己的行止，君子没有过失。", "省察自己的作为，君子没有过失。"],
  read:"看，比做更重要。先看清，再动手。你被看着的时候，也是在教人。",
  poem:["风从地上过 什么都看得见","我洗了手 还没献上","看懂了 再动"] },

{ n:21, name:"噬嗑", en:"Shi He · Biting Through", full:"火雷噬嗑", lower:"震", upper:"离", key:["咬合","去阻","明断"], keyEn:["Resolution","Removing Obstacles","Clarity"],
  text:"亨。利用狱。", textEn:"A way through. Gain in the use of prison and judgement.",
  textRead:"亨通。宜于施用刑罚断狱。",
  yao:[
    "屦校灭趾，无咎。",
    "噬肤灭鼻，无咎。",
    "噬腊肉，遇毒。小吝，无咎。",
    "噬干胏，得金矢。利艰贞，吉。",
    "噬干肉，得黄金。贞厉，无咎。",
    "何校灭耳，凶。"
  ], yaoEn:["The footboard cuts off the toes: no fault.","Biting soft flesh till the nose is buried: no fault.","Biting dried meat, one meets poison. Small shame, no fault.","Biting meat on the bone, one finds a metal arrow. Gain in hard firmness. Good.","Biting dried meat, one finds yellow gold. Firm, though in danger: no fault.","The cangue loads the neck and cuts off the ears: ill."],
  yaoRead:["脚上戴着刑具，遮没了脚趾，没有过失。", "咬柔嫩的皮肉，深至没鼻，没有过失。", "咬干硬的腊肉，遇到毒味。稍有憾惜，没有过失。", "咬带骨的干肉，得到金属箭头。宜于在艰难中守正，吉祥。", "咬干肉，得到黄金。守正而有危险，没有过失。", "肩荷刑具，遮没了耳朵，凶险。"],
  read:"上下之间有东西卡着，咬断它。该用硬的时候，别用软的。",
  poem:["雷在下 火在上","嘴里含着一根刺","咬下去 才通"] },

{ n:22, name:"贲", en:"Bi · Grace", full:"山火贲", lower:"离", upper:"艮", key:["文饰","修饰","质为本"], keyEn:["Adornment","Form","Essence"],
  text:"亨。小利有攸往。", textEn:"A way through. Small gain in setting out.",
  textRead:"亨通。稍宜于有所前往。",
  yao:[
    "贲其趾，舍车而徒。",
    "贲其须。",
    "贲如濡如，永贞吉。",
    "贲如皤如，白马翰如。匪寇婚媾。",
    "贲于丘园，束帛戋戋。吝，终吉。",
    "白贲，无咎。"
  ], yaoEn:["Grace on the feet: leaving the carriage, one walks.","Grace on the beard.","Graceful and glossy: lasting firmness is good.","Grace gone white, a white horse high-stepping. No raider, a suitor.","Grace in the hills and gardens, a roll of silk small and thin. Shame, but in the end good.","Grace that is plain white: no fault."],
  yaoRead:["文饰自己的脚趾，舍弃车子而徒步行走。", "文饰自己的胡须。", "文饰得光泽润泽，长久守正则吉。", "文饰得素白，白马疾驰而来。来的不是寇贼，是来求婚的。", "文饰于山丘园圃，一束丝帛微薄细小。虽有憾惜，最终吉祥。", "以素白为饰，没有过失。"],
  read:"装饰是必要的，但不能盖住里面的东西。好看，是最浅的一层功德。",
  poem:["山下有火 照得好看","里面是什么 看不清了","我打扮了很久 忘了给谁看"] },

{ n:23, name:"剥", en:"Bo · Splitting Apart", full:"山地剥", lower:"坤", upper:"艮", key:["剥落","守残","不宜往"], keyEn:["Decline","Preservation","Retreat"],
  text:"不利有攸往。", textEn:"No gain in setting out.",
  textRead:"不宜有所前往。",
  yao:[
    "剥床以足，蔑贞凶。",
    "剥床以辨，蔑贞凶。",
    "剥之，无咎。",
    "剥床以肤，凶。",
    "贯鱼，以宫人宠，无不利。",
    "硕果不食，君子得舆，小人剥庐。"
  ], yaoEn:["The bed is stripped at its feet; firmness put aside, ill.","The bed is stripped to its frame; firmness put aside, ill.","Stripping it away: no fault.","The bed is stripped to the skin: ill.","A string of fish; the women of the palace find favour. Nothing is against it.","A great fruit left uneaten: the noble man gets a carriage, the small man's hut is stripped bare."],
  yaoRead:["剥蚀床体，从床脚开始；剥灭正道，凶险。", "剥蚀床体，已到床脚与床身的相接处；剥灭正道，凶险。", "剥蚀它，没有过失。", "剥蚀床体，已到人卧的床面，凶险。", "像串鱼那样依次而进，率领宫人承受恩宠，无所不利。", "硕大的果实不被吃掉；君子因此得到车乘，小人却连屋舍也被剥毁。"],
  read:"一层层在掉。此时不宜有所往，守着剩下的。剥到最上面那一爻，就该复了。",
  poem:["山压在地上 一层层掉","只剩最上面那一点","我不救了 我先留着"] },

{ n:24, name:"复", en:"Fu · Return", full:"地雷复", lower:"震", upper:"坤", key:["回归","一阳来复","转机"], keyEn:["Return","Renewal","Turning Point"],
  text:"亨。出入无疾，朋来无咎。反复其道，七日来复。利有攸往。", textEn:"A way through. Going out and in without hurt, friends come, no fault. Turning back along its own road, in seven days it returns. Gain in setting out.",
  textRead:"亨通。出入没有疾患，朋友前来没有过失。往返循环有其常道，七日而回复。宜于有所前往。",
  yao:[
    "不远复，无祗悔，元吉。",
    "休复，吉。",
    "频复，厉无咎。",
    "中行独复。",
    "敦复，无悔。",
    "迷复，凶，有灾眚。用行师，终有大败，以其国君凶，至于十年不克征。"
  ], yaoEn:["Returning before going far: no great regret. Greatly good.","A quiet return: good.","Returning again and again: danger, no fault.","Walking the middle way, one returns alone.","A generous return: no regret.","Returning lost: ill, disaster follows. To march an army ends in a great defeat, and the ruler of the land is brought to ill; for ten years there is no winning a campaign."],
  yaoRead:["走出不远就返回，没有大的悔恨，大为吉祥。", "安然返回，吉祥。", "屡次返回，有危险，但没有过失。", "行走在众人之中，独自返回。", "敦厚笃实地返回，没有悔恨。", "迷失而不知返回，凶险，有灾祸。此时出兵，终将大败，连累国君遭凶，以至十年之久不能出征。"],
  read:"最暗的时候，转机已经到了。走回来，不远。七日来复，是规律。",
  poem:["雷回到地底下","一阳生在第六层之下","最冷那天 刚好是开始"] },

{ n:25, name:"无妄", en:"Wu Wang · Innocence", full:"天雷无妄", lower:"震", upper:"乾", key:["不妄","本真","意外"], keyEn:["Authenticity","Simplicity","Unexpected"],
  text:"元亨利贞。其匪正有眚，不利有攸往。", textEn:"A great beginning, a clear way through, gain in holding firm. What is not right brings disaster; no gain in setting out.",
  textRead:"大为亨通，宜于守正。若不守正就有灾祸，不宜有所前往。",
  yao:[
    "无妄，往吉。",
    "不耕获，不菑畬，则利有攸往。",
    "无妄之灾。或系之牛，行人之得，邑人之灾。",
    "可贞，无咎。",
    "无妄之疾，勿药有喜。",
    "无妄，行有眚，无攸利。"
  ], yaoEn:["Without falsehood, going is good.","Not ploughing for the harvest, not clearing for the field: thus gain in setting out.","An innocent disaster. A cow is tethered; the passer-by takes it, the town bears the loss.","One may hold firm: no fault.","An innocent illness: no medicine, and there is joy.","Without falsehood, yet action brings disaster; nothing is gained."],
  yaoRead:["不妄为，前往吉祥。", "不在耕种时就想着收获，不在开荒时就想着熟田，这样就宜于有所前往。", "意外的灾祸。有人把牛系在那里，过路人牵走了，邑中之人却因此受罚。", "可以守正，没有过失。", "意外的疾病，不必用药，自会痊愈。", "不妄为，此时若有所行动就有灾祸，没有什么好处。"],
  read:"别算计，别侥幸。老老实实，反而无事。无妄之灾也会有，但那不是你的错。",
  poem:["雷在天底下走","没有一步是算好的","我不想赢了 我只想真"] },

{ n:26, name:"大畜", en:"Da Xu · Taming Power of the Great", full:"山天大畜", lower:"乾", upper:"艮", key:["蓄养","厚积","止健"], keyEn:["Nourishing","Accumulation","Restraint"],
  text:"利贞。不家食吉，利涉大川。", textEn:"Gain in holding firm. Not eating at home is good; gain in crossing the great river.",
  textRead:"宜于守正。不使贤人在家自食则吉，宜于渡过大河。",
  yao:[
    "有厉，利已。",
    "舆说輹。",
    "良马逐，利艰贞。曰闲舆卫，利有攸往。",
    "童牛之牿，元吉。",
    "豮豕之牙，吉。",
    "何天之衢，亨。"
  ], yaoEn:["There is danger; gain in stopping.","The wagon sheds its axle-bands.","Good horses gallop; gain in hard firmness. Day by day train cart and guard; gain in setting out.","The headboard on a young bull: greatly good.","The tusks of a gelded boar: good.","Shouldering the road of heaven: a way through."],
  yaoRead:["有危险，宜于停止。", "车子脱掉了车轴上的伏兔。", "良马奔驰追逐，宜于在艰难中守正。要熟习驾车与防卫之术，宜于有所前往。", "给小牛加上护角的横木，大为吉祥。", "阉过的公猪，其牙已不足为害，吉祥。", "承荷着上天通达的大道，亨通。"],
  read:"藏得住，才用得出。先把自己养厚，别急着出手。",
  poem:["山把天挡住了","不是不让走 是让你攒","我急着出发 走了三年空路"] },

{ n:27, name:"颐", en:"Yi · Nourishment", full:"山雷颐", lower:"震", upper:"艮", key:["颐养","口实","自求"], keyEn:["Nourishment","Sustenance","Self-reliance"],
  text:"贞吉。观颐，自求口实。", textEn:"Firmness is good. Watch what nourishes; seek one's own food.",
  textRead:"守正则吉。观察养生之道，在于自谋口中的食物。",
  yao:[
    "舍尔灵龟，观我朵颐，凶。",
    "颠颐，拂经，于丘颐，征凶。",
    "拂颐，贞凶。十年勿用，无攸利。",
    "颠颐，吉。虎视眈眈，其欲逐逐，无咎。",
    "拂经，居贞吉，不可涉大川。",
    "由颐，厉吉，利涉大川。"
  ], yaoEn:["Casting off your sacred turtle, watching my jaws drop: ill.","Nourished upside down, against the rule; begging on the mound: setting out is ill.","Against what nourishes: firmness, but ill. Ten years of no use; nothing is gained.","Nourished upside down, yet good: a tiger's steady gaze, desire pressing on. No fault.","Against the rule; staying firm is good, but one must not cross the great river.","From him comes the nourishment: danger, but good; gain in crossing the great river."],
  yaoRead:["舍弃你如同灵龟一般的自养之能，却来看我垂腮大嚼，凶险。", "向下来求养，违背常理；又向高处求养，前往则凶。", "违背养生之道，守此则凶。十年不可施行，没有什么好处。", "向下来求养，吉祥。像虎那样凝目下视，欲求接连不断，没有过失。", "违背常理，安居守正则吉，不可渡过大河。", "天下由他而得养，虽有危险而吉祥，宜于渡过大河。"],
  read:"看一个人吃什么、说什么，就知道他养的是什么。养人先养口，养口先养心。",
  poem:["山下有雷 嘴张开","进什么 出什么","我喂给自己的 是什么"] },

{ n:28, name:"大过", en:"Da Guo · Excess of the Great", full:"泽风大过", lower:"巽", upper:"兑", key:["过重","非常","栋桡"], keyEn:["Excess","Crisis","Transcendence"],
  text:"栋桡。利有攸往，亨。", textEn:"The ridgepole sags. Gain in setting out; a way through.",
  textRead:"栋梁弯曲。宜于有所前往，亨通。",
  yao:[
    "藉用白茅，无咎。",
    "枯杨生稊，老夫得其女妻，无不利。",
    "栋桡，凶。",
    "栋隆，吉。有它吝。",
    "枯杨生华，老妇得其士夫，无咎无誉。",
    "过涉灭顶，凶，无咎。"
  ], yaoEn:["Laying white rushes underneath: no fault.","A dry willow sprouts; an old man takes a young wife. Nothing is against it.","The ridgepole sags: ill.","The ridgepole rises: good. Anything else, shame.","The dry willow flowers; an old woman takes a young husband. No fault, no praise.","Wading too far, the head goes under: ill, but no fault."],
  yaoRead:["用白茅作垫，没有过失。", "枯杨生出新芽，老夫娶得少妻，无所不利。", "栋梁弯曲，凶险。", "栋梁隆起坚固，吉祥。若另有他求，则有憾惜。", "枯杨开出花朵，老妇嫁得少夫，没有过失，也没有称誉。", "涉水过深，淹没头顶，凶险；但为义而为，不算过失。"],
  read:"栋梁弯了。非常之时，用非常之举。撑不住就换根梁，别等它砸下来。",
  poem:["泽淹没树 栋梁弯了","房子还在 但撑不住","我不修了 我换"] },

{ n:29, name:"坎", en:"Kan · Water", full:"坎为水", lower:"坎", upper:"坎", key:["重险","习坎","心亨"], keyEn:["Danger","Practice","Inner Clarity"],
  text:"习坎，有孚，维心亨，行有尚。", textEn:"Pit on pit. With trust within, the heart alone finds a way through; what is done is worth honour.",
  textRead:"重重险陷，心怀诚信，唯有内心亨通，行事才可崇尚。",
  yao:[
    "习坎，入于坎窞，凶。",
    "坎有险，求小得。",
    "来之坎坎，险且枕，入于坎窞，勿用。",
    "樽酒簋贰，用缶，纳约自牖，终无咎。",
    "坎不盈，祗既平，无咎。",
    "系用徽纆，寘于丛棘，三岁不得，凶。"
  ], yaoEn:["Pit on pit, down into the pit's hollow: ill.","The pit has its danger; seek and gain a little.","Coming and going, pit on pit; danger for a pillow, down into the hollow. Do not act.","A jug of wine, two bowls of grain, in earthen pots; let in by the window with simple pledges. In the end, no fault.","The pit is not filled, only levelled: no fault.","Bound with cords, set among thorn hedges, three years and not freed: ill."],
  yaoRead:["重险之中，又落入陷坑深处，凶险。", "陷险之中有危险，只求小的所得。", "来去都是险坑，危险而又支枕难安，落入陷坑深处，不可施展。", "一樽酒、两簋饭，用瓦缶盛着，从窗口进献简约之物，最终没有过失。", "险坑未满，适已平齐，没有过失。", "用绳索捆绑，囚置于荆棘丛中，三年不得脱身，凶险。"],
  read:"水一重重，险连着险。心里那条线不断，路就走得下去。",
  poem:["坑连着坑 水一层层","踩着走 才叫习","我怕的不是险 是停"] },

{ n:30, name:"离", en:"Li · Fire", full:"离为火", lower:"离", upper:"离", key:["附丽","光明","柔中"], keyEn:["Attachment","Radiance","Flexibility"],
  text:"利贞，亨。畜牝牛吉。", textEn:"Gain in holding firm; a way through. Keeping a cow is good.",
  textRead:"宜于守正，亨通。畜养母牛吉祥。",
  yao:[
    "履错然，敬之无咎。",
    "黄离，元吉。",
    "日昃之离，不鼓缶而歌，则大耋之嗟，凶。",
    "突如其来如，焚如，死如，弃如。",
    "出涕沱若，戚嗟若，吉。",
    "王用出征，有嘉折首，获匪其丑，无咎。"
  ], yaoEn:["Steps crossing in disorder: take care, and no fault.","Yellow light: greatly good.","Light at the sun's decline: if one does not drum the pot and sing, then come the sighs of great age. Ill.","Sudden it comes, it burns, it dies, it is cast away.","Tears falling in streams, grief and sighing: good.","The king sends out a campaign: praise, heads are taken; the captives are not the common folk. No fault."],
  yaoRead:["步履交错杂乱，敬慎行事就没有过失。", "黄色的光明，大为吉祥。", "夕阳西斜的光明，若不击缶而歌，就会有暮年老人的悲叹，凶险。", "突然而来，如火焚烧，如死灭，如被弃置。", "涕泪滂沱，忧伤叹息，吉祥。", "君王因此出征，有嘉美之功，斩获首恶，俘获的不是其同类党羽，没有过失。"],
  read:"火要依附东西才亮。没有柴的火，只是一下子。亮得久，靠的是养。",
  poem:["火要附着 才不灭","两根亮线 中间断着","我亮过一阵 就没了"] },

{ n:31, name:"咸", en:"Xian · Influence", full:"泽山咸", lower:"艮", upper:"兑", key:["感应","无心","少男少女"], keyEn:["Attraction","Openness","Union"],
  text:"亨，利贞。取女吉。", textEn:"A way through; gain in holding firm. Taking a wife is good.",
  textRead:"亨通，宜于守正。娶妻吉祥。",
  yao:[
    "咸其拇。",
    "咸其腓，凶。居吉。",
    "咸其股，执其随，往吝。",
    "贞吉悔亡。憧憧往来，朋从尔思。",
    "咸其脢，无悔。",
    "咸其辅颊舌。"
  ], yaoEn:["Moved at the big toe.","Moved at the calf: ill. Staying is good.","Moved at the thigh, holding to what it follows: going brings shame.","Firmness is good, regret fades. Restless coming and going; friends follow your thought.","Moved at the back of the neck: no regret.","Moved at the jaw, the cheeks and the tongue."],
  yaoRead:["感应到脚的大趾。", "感应到小腿，凶险。安居不动则吉。", "感应到大腿，一味随人而动，前往则有憾惜。", "守正则吉，悔恨消失。心意不定地往来，只有志同道合者顺从你的心思。", "感应到背脊肉，没有悔恨。", "感应到牙床、脸颊与舌头。"],
  read:"无心之感才真。刻意去感，就假了。心里空一点，才装得下别人。",
  poem:["山在下 泽在上","没人说话 都懂了","我准备好的那些话 全没用上"] },

{ n:32, name:"恒", en:"Heng · Duration", full:"雷风恒", lower:"巽", upper:"震", key:["恒久","守常","不改方向"], keyEn:["Constancy","Persistence","Steadfastness"],
  text:"亨，无咎，利贞。利有攸往。", textEn:"A way through, no fault; gain in holding firm; gain in setting out.",
  textRead:"亨通，没有过失，宜于守正。宜于有所前往。",
  yao:[
    "浚恒，贞凶，无攸利。",
    "悔亡。",
    "不恒其德，或承之羞，贞吝。",
    "田无禽。",
    "恒其德，贞。妇人吉，夫子凶。",
    "振恒，凶。"
  ], yaoEn:["Digging too deep for constancy: firmness, but ill; nothing is gained.","Regret fades.","Not constant in one's character, one comes in for shame: firmness, but shame.","Hunting in the field: no game.","Constant in one's character, firm. For a woman, good; for a man, ill.","Restless in constancy: ill."],
  yaoRead:["深求恒久之道，守此则凶，没有什么好处。", "悔恨消失。", "不能恒守其德，或会招致羞辱，守此则有憾惜。", "田猎而一无所获。", "恒守其德，守正不变。妇人吉祥，男子则凶。", "躁动而求恒久，凶险。"],
  read:"不是不变，是不改方向。日子长，靠的就是这个。",
  poem:["雷与风 一直在动","动了很久 还是这一对","我换过很多次 才知道什么叫不换"] }

,
{ n:33, name:"遁", en:"Dun · Retreat", full:"天山遁", lower:"艮", upper:"乾", key:["退避","隐身","守正"], keyEn:["Withdrawal","Concealment","Integrity"],
  text:"亨，小利贞。", textEn:"A way through; small gain in holding firm.",
  textRead:"亨通，稍宜于守正。",
  yao:[
    "遁尾，厉。勿用有攸往。",
    "执之用黄牛之革，莫之胜说。",
    "系遁，有疾厉。畜臣妾吉。",
    "好遁，君子吉，小人否。",
    "嘉遁，贞吉。",
    "肥遁，无不利。"
  ], yaoEn:["Retreating at the tail: danger. Do not set out.","Held with the hide of a yellow cow: nothing can pull it loose.","Retreating tied down: illness and danger. Keeping servants is good.","Retreating gladly: good for the noble man, not for the small man.","A fine retreat: firmness is good.","A well-fed retreat: nothing is against it."],
  yaoRead:["退避落在末尾，有危险。不宜有所前往。", "用黄牛皮制成的革绳捆住它，没有人能够解脱。", "有所系恋而不能退避，有疾患之危。畜养臣仆侍妾则吉。", "喜好而能退避，君子吉祥，小人做不到。", "嘉美地退避，守正则吉。", "宽绰从容地退避，无所不利。"],
  read:"退不是败。该走的时候走，才留得住。退得早，叫远见；退得晚，叫逃。",
  poem:["天很高 山在后面","往后退 反而看得清","我总是不肯先走"] },

{ n:34, name:"大壮", en:"Da Zhuang · Power of the Great", full:"雷天大壮", lower:"乾", upper:"震", key:["壮盛","用力以正","戒躁"], keyEn:["Strength","Righteous Force","Caution"],
  text:"利贞。", textEn:"Gain in holding firm.",
  textRead:"宜于守正。",
  yao:[
    "壮于趾，征凶，有孚。",
    "贞吉。",
    "小人用壮，君子用罔，贞厉。羝羊触藩，羸其角。",
    "贞吉悔亡。藩决不羸，壮于大舆之輹。",
    "丧羊于易，无悔。",
    "羝羊触藩，不能退，不能遂，无攸利。艰则吉。"
  ], yaoEn:["Strength in the toes: setting out is ill, for all one trusts in it.","Firmness is good.","The small man uses force, the noble man does not; firmness, but danger. A ram butts the hedge and tangles its horns.","Firmness is good, regret fades. The hedge breaks open and does not tangle; strength in the axle-bands of a great wagon.","Losing the sheep at the boundary: no regret.","The ram butts the hedge, cannot draw back, cannot push through: nothing is gained. Hardship, and then good."],
  yaoRead:["强盛只在脚趾上，前往则凶，这是必然的。", "守正则吉。", "小人仗恃强力，君子却不如此，守此则有危险。公羊抵撞篱笆，角被缠住。", "守正则吉，悔恨消失。篱笆被冲开而角不被缠住，强盛如同大车的伏兔。", "在平易之地失去了羊，没有悔恨。", "公羊抵撞篱笆，不能退，也不能进，没有什么好处。能处艰难则吉。"],
  read:"力大。但利贞——用力要正，不然伤的是自己。壮的时候最容易走错。",
  poem:["雷在天上 声音很大","力气够了 方向呢","我怕的不是弱 是有劲没处使"] },

{ n:35, name:"晋", en:"Jin · Progress", full:"火地晋", lower:"坤", upper:"离", key:["上进","被看见","承光"], keyEn:["Advancement","Recognition","Radiance"],
  text:"康侯用锡马蕃庶，昼日三接。", textEn:"The honoured lord is given many horses, thrice received in one day.",
  textRead:"安邦的诸侯受赐车马众多，一日之内三次受到接见。",
  yao:[
    "晋如摧如，贞吉。罔孚，裕无咎。",
    "晋如愁如，贞吉。受兹介福，于其王母。",
    "众允，悔亡。",
    "晋如鼫鼠，贞厉。",
    "悔亡，失得勿恤。往吉，无不利。",
    "晋其角，维用伐邑。厉吉无咎，贞吝。"
  ], yaoEn:["Advancing, yet held back: firmness is good. Where trust is lacking, be generous and no fault.","Advancing, yet grieving: firmness is good. Great blessing comes from the king's mother.","The many assent: regret fades.","Advancing like a field rat: firmness, but danger.","Regret fades; do not fret over loss or gain. Going is good; nothing is against it.","Advancing by the horns, fit only for punishing one's own town. Danger, good, no fault; firmness, but shame."],
  yaoRead:["进而又受阻退，守正则吉。未获信任，宽裕自处则没有过失。", "进而心怀忧愁，守正则吉。将从王母那里承受这大福。", "为众人所信服，悔恨消失。", "像鼫鼠那样贪进而多欲，守此有危险。", "悔恨消失，不必忧念得失。前往吉祥，无所不利。", "进到角尖般的极处，只可用于攻伐自己的城邑。虽有危险而吉祥，没有过失；守此则有憾惜。"],
  read:"日出地上，往上走。接得住光，才叫晋。光来了，人也要站得住。",
  poem:["太阳从地里出来","一层层往上照","被看见的时候 我准备好了吗"] },

{ n:36, name:"明夷", en:"Ming Yi · Dimming of the Light", full:"地火明夷", lower:"离", upper:"坤", key:["藏明","受伤","内守"], keyEn:["Concealment","Injury","Inner Guard"],
  text:"利艰贞。", textEn:"Gain in firmness through hardship.",
  textRead:"宜于在艰难中守正。",
  yao:[
    "明夷于飞，垂其翼。君子于行，三日不食。有攸往，主人有言。",
    "明夷，夷于左股，用拯马壮，吉。",
    "明夷于南狩，得其大首，不可疾贞。",
    "入于左腹，获明夷之心，于出门庭。",
    "箕子之明夷，利贞。",
    "不明晦，初登于天，后入于地。"
  ], yaoEn:["The light bird flies with drooping wings. The noble man travels three days without food. Setting out, the host has words to say.","Light wounded in the left thigh; rescue with a strong horse: good.","Light hunted in the south, the great head is taken; firmness must not be hurried.","Entering the left belly, one takes the heart of the darkening, and steps out of the gate.","The darkening of Ji Zi: gain in holding firm.","Not light but dark: first raised to heaven, then sunk into earth."],
  yaoRead:["光明受损，如鸟飞行而垂下翅膀。君子在路途上，三日不食。有所前往，主人会有责难之言。", "光明受损，伤在左腿；用强壮的马来拯救，吉祥。", "光明受损之时，向南方巡狩，擒获首恶；不可操之过急而求速成。", "进入左腹深处，察知受损者的心意，于是走出门庭。", "像箕子那样处光明受损之世，宜于守正。", "不明而昏暗，起初升到天上，后来坠入地下。"],
  read:"光被压在地下。此时藏明于内，别急着亮。能忍住不亮的，才保得住那点火。",
  poem:["火埋在地下面","亮着 但没人看见","我先把它收好"] },

{ n:37, name:"家人", en:"Jia Ren · The Family", full:"风火家人", lower:"离", upper:"巽", key:["家道","内正","言有物"], keyEn:["Family","Inner Order","Sincerity"],
  text:"利女贞。", textEn:"Gain in a woman's firmness.",
  textRead:"宜于女子守正。",
  yao:[
    "闲有家，悔亡。",
    "无攸遂，在中馈，贞吉。",
    "家人嗃嗃，悔厉吉。妇子嘻嘻，终吝。",
    "富家，大吉。",
    "王假有家，勿恤，吉。",
    "有孚威如，终吉。"
  ], yaoEn:["Fences within the house: regret fades.","Nothing carried off on her own; at the inner hearth: firmness is good.","A household scolding: regret, danger, but good. Women and children giggling: in the end, shame.","The house enriched: greatly good.","The king comes to the house; have no care: good.","Trust within and dignity without: in the end, good."],
  yaoRead:["治家先立规矩防范，悔恨消失。", "无所专断，主持家中饮食之事，守正则吉。", "家人之间严厉急苛，虽有悔恨危险而终吉。妇人孩子嬉笑无节，最终有憾惜。", "使家道富足，大为吉祥。", "君王以至诚感格家人，不必忧虑，吉祥。", "心怀诚信而有威严，最终吉祥。"],
  read:"先正自己，再正家。屋里的话，别说到门外。家不是讲理的地方，是讲次序的地方。",
  poem:["火在屋里 风也在屋里","门关着 话就留在里面","外面那套 我带回家里了"] },

{ n:38, name:"睽", en:"Kui · Opposition", full:"火泽睽", lower:"兑", upper:"离", key:["乖离","异向","小事吉"], keyEn:["Divergence","Difference","Small Gains"],
  text:"小事吉。", textEn:"Small matters are good.",
  textRead:"小事吉祥。",
  yao:[
    "悔亡。丧马勿逐，自复。见恶人，无咎。",
    "遇主于巷，无咎。",
    "见舆曳，其牛掣，其人天且劓。无初有终。",
    "睽孤，遇元夫，交孚，厉无咎。",
    "悔亡。厥宗噬肤，往何咎。",
    "睽孤，见豕负涂，载鬼一车。先张之弧，后说之弧。匪寇婚媾，往遇雨则吉。"
  ], yaoEn:["Regret fades. Lose a horse and do not chase it: it comes back of itself. Meet a bad man: no fault.","Meeting one's lord in a lane: no fault.","The cart dragged back, the ox held fast, the man branded and maimed. No beginning, but an end.","Apart and alone, one meets a good man; trust on both sides. Danger, no fault.","Regret fades. Kinsmen bite soft flesh; going, what fault could there be?","Apart and alone, one sees a pig smeared with mud, a cartload of ghosts. First the bow is drawn, then set aside. No raider, a suitor. Going into rain is good."],
  yaoRead:["悔恨消失。丢了马不必去追，它自己会回来。见到恶人，没有过失。", "在巷中遇见主人，没有过失。", "看见车子被拖住，牛被牵掣，赶车人受了髡额截鼻之刑。起初不顺，终有结果。", "乖离而孤立，遇到善人，彼此以诚信相交，虽有危险而没有过失。", "悔恨消失。同宗之人如咬柔肉般亲近，前往有什么过失。", "乖离而孤立，看见猪背满泥，又见一车载着鬼。先张弓要射，后来放下弓箭。来的不是寇贼，是来求婚的；前往遇到降雨则吉。"],
  read:"两个人看的方向不同，火往上、水往下。小事可以合，大事先别急。",
  poem:["火往上 泽往下","同一间屋子 两个方向","我们没错 只是不同"] },

{ n:39, name:"蹇", en:"Jian · Obstruction", full:"水山蹇", lower:"艮", upper:"坎", key:["艰难","绕行","反身"], keyEn:["Difficulty","Detour","Self-reflection"],
  text:"利西南，不利东北。利见大人，贞吉。", textEn:"Gain in the southwest, no gain in the northeast. Gain in meeting the great man; firmness is good.",
  textRead:"宜于往西南，不宜往东北。宜于会见大人，守正则吉。",
  yao:[
    "往蹇来誉。",
    "王臣蹇蹇，匪躬之故。",
    "往蹇来反。",
    "往蹇来连。",
    "大蹇朋来。",
    "往蹇来硕，吉。利见大人。"
  ], yaoEn:["Going brings obstruction, coming back brings praise.","The king's servant is obstructed and again obstructed; not for his own sake.","Going brings obstruction, coming back returns.","Going brings obstruction, coming back joins others.","Great obstruction, friends come.","Going brings obstruction, coming back brings abundance: good. Gain in meeting the great man."],
  yaoRead:["前往则艰难，回来则得称誉。", "君王的臣子在艰难中竭力，不是为了自身。", "前往则艰难，回来则返还本位。", "前往则艰难，回来则与众人相连。", "在大艰难中，朋友前来相助。", "前往则艰难，回来则有大成就，吉祥。宜于会见大人。"],
  read:"路难走。往西南去，别往东北硬顶。绕，是智慧不是怯。",
  poem:["山在前 水在上","腿迈不动","我硬顶的那几年 一步没进"] },

{ n:40, name:"解", en:"Xie · Deliverance", full:"雷水解", lower:"坎", upper:"震", key:["解开","释然","不久留"], keyEn:["Release","Relief","Not Lingering"],
  text:"利西南。无所往，其来复吉。有攸往，夙吉。", textEn:"Gain in the southwest. If nothing is to be set out, coming back is good. If something is, early is good.",
  textRead:"宜于往西南。若无所前往，回到原处则吉。若有所前往，及早行动则吉。",
  yao:[
    "无咎。",
    "田获三狐，得黄矢，贞吉。",
    "负且乘，致寇至，贞吝。",
    "解而拇，朋至斯孚。",
    "君子维有解，吉。有孚于小人。",
    "公用射隼于高墉之上，获之，无不利。"
  ], yaoEn:["No fault.","Hunting, three foxes are taken, a yellow arrow found: firmness is good.","Loaded on the back yet riding: raiders are called down. Firmness, but shame.","Loosed at the big toe; friends come and trust is there.","The noble man is loosed: good. Trust is shown even to the small man.","The lord shoots a hawk on the high wall and takes it: nothing is against it."],
  yaoRead:["没有过失。", "田猎获得三只狐狸，得到黄色的箭，守正则吉。", "背着东西又乘车，招致寇贼到来，守此则有憾惜。", "解脱你的脚拇指，朋友来到才会以诚相信。", "君子唯有解脱系累，才吉祥。以诚信感化小人。", "公侯在高墙上射猎鹰隼，一举射获，无所不利。"],
  read:"雷雨作，难解开了。解开之后别在原地停留，该往回走。",
  poem:["雷响了 雨落了","绳子松了 手还在抖","解开了 我却不敢走"] },

{ n:41, name:"损", en:"Sun · Decrease", full:"山泽损", lower:"兑", upper:"艮", key:["减损","舍与得","诚"], keyEn:["Reduction","Giving","Sincerity"],
  text:"有孚，元吉，无咎，可贞，利有攸往。曷之用？二簋可用享。", textEn:"With trust within: greatly good, no fault, one may hold firm, gain in setting out. What is it for? Two bowls of grain are enough for the offering.",
  textRead:"心怀诚信，大为吉祥，没有过失，可以守正，宜于有所前往。用什么献享呢？两簋薄食也可以献享。",
  yao:[
    "已事遄往，无咎。酌损之。",
    "利贞，征凶。弗损益之。",
    "三人行则损一人，一人行则得其友。",
    "损其疾，使遄有喜，无咎。",
    "或益之十朋之龟，弗克违，元吉。",
    "弗损益之，无咎，贞吉。利有攸往，得臣无家。"
  ], yaoEn:["The work done, go quickly: no fault. Weigh what to give up.","Gain in holding firm; setting out is ill. Not taking away, one adds to it.","Three walking together lose one; one walking alone finds a companion.","Take away his illness; let it be quick, and there is joy. No fault.","Someone adds a turtle worth ten strings of coins; it cannot be refused. Greatly good.","Not taking away, one adds: no fault, firmness is good. Gain in setting out; one gains a servant without a house."],
  yaoRead:["事毕就迅速前往，没有过失。但要斟酌减损自己。", "宜于守正，前往则凶。不减损自己，正是为了增益它。", "三人同行就会减损一人，一人独行就会得到伴侣。", "减损他的疾患，使之迅速痊愈而有喜，没有过失。", "有人赠他价值十朋的大龟，无法辞谢，大为吉祥。", "不减损自己而增益他人，没有过失，守正则吉。宜于有所前往，得到不限于一家的臣民。"],
  read:"减下的是虚的，补上的是实的。舍，才得。损到底，就是益的开始。",
  poem:["山下有泽 挖掉一点","少了 反而实了","我舍不掉的那些 都是壳"] },

{ n:42, name:"益", en:"Yi · Increase", full:"风雷益", lower:"震", upper:"巽", key:["增益","施予","乘势"], keyEn:["Increase","Giving","Momentum"],
  text:"利有攸往，利涉大川。", textEn:"Gain in setting out; gain in crossing the great river.",
  textRead:"宜于有所前往，宜于渡过大河。",
  yao:[
    "利用为大作，元吉，无咎。",
    "或益之十朋之龟，弗克违，永贞吉。王用享于帝，吉。",
    "益之用凶事，无咎。有孚中行，告公用圭。",
    "中行告公从，利用为依迁国。",
    "有孚惠心，勿问元吉。有孚惠我德。",
    "莫益之，或击之。立心勿恒，凶。"
  ], yaoEn:["Gain in great works: greatly good, no fault.","Someone adds a turtle worth ten strings; it cannot be refused. Lasting firmness is good. The king makes offering to the high god: good.","Increase through misfortune: no fault. With trust, walk the middle; announce to the lord with the jade tablet.","Walking the middle, one announces to the lord and is followed; gain in moving the seat of the land.","A trusted and kindly heart: ask nothing, it is greatly good. Trust returns kindness to my own virtue.","None add to him, some strike him. A heart not kept constant: ill."],
  yaoRead:["宜于兴办大事，大为吉祥，没有过失。", "有人赠他价值十朋的大龟，无法辞谢，长久守正则吉。君王因此献享上帝，吉祥。", "在凶险之事上施予增益，没有过失。心怀诚信、行合中道，执圭禀告公侯。", "行合中道，禀告公侯而得听从，宜于依托大国迁都徙国。", "心怀诚信而施惠于人，不必占问，大为吉祥。人也将以诚信回报我的恩德。", "没有人增益他，反而有人攻击他。存心不能恒久，凶险。"],
  read:"风雷相助。往上加的时候，记得分给别人。益上而不益下，会翻。",
  poem:["风在雷上 一起动","多的那份 该给谁","我拿得越多 越想给一点"] },

{ n:43, name:"夬", en:"Guai · Breakthrough", full:"泽天夬", lower:"乾", upper:"兑", key:["决断","去邪","光明正大"], keyEn:["Resolution","Uprooting Evil","Openness"],
  text:"扬于王庭，孚号有厉。告自邑，不利即戎。利有攸往。", textEn:"Proclaimed in the king's court, cried out in truth, and danger. Proclaim it from one's own town; no gain in taking up arms. Gain in setting out.",
  textRead:"在王庭上宣示其罪，以诚心呼号而有危险。从本邑发布告令，不宜立即兴兵。宜于有所前往。",
  yao:[
    "壮于前趾，往不胜为咎。",
    "惕号，莫夜有戎，勿恤。",
    "壮于頄，有凶。君子夬夬独行，遇雨若濡，有愠，无咎。",
    "臀无肤，其行次且。牵羊悔亡，闻言不信。",
    "苋陆夬夬，中行无咎。",
    "无号，终有凶。"
  ], yaoEn:["Strength in the front toes: going without winning brings fault.","Cry out in alarm: arms in the night, but have no care.","Strength in the cheekbones: ill. The noble man breaks through alone, meets rain and is soaked, is angered — no fault.","No skin on the seat, walking stumbles. Lead the sheep and regret fades; the words spoken are not believed.","Purslane pulled up by the roots; walking the middle, no fault.","No cry left: in the end, ill."],
  yaoRead:["强盛只在脚趾前端，前往而不能取胜，就是过失。", "戒惕呼号，即使夜间有兵来袭，也不必忧虑。", "强盛显于颧骨，有凶险。君子刚决果断地独行，遇雨而被淋湿，心中不快，但没有过失。", "臀部没有皮肉，行走艰难。牵着羊则悔恨消失，但听了这话却不相信。", "像苋陆那样柔脆而刚决，行合中道则没有过失。", "不必呼号，最终有凶险。"],
  read:"五阳决一阴，该断就断。但要光明正大地断，别暗着来。",
  poem:["五个阳 顶着一个阴","话要当着人说","我暗里做的 都留了痕"] },

{ n:44, name:"姤", en:"Gou · Coming to Meet", full:"天风姤", lower:"巽", upper:"乾", key:["相遇","防微","不取"], keyEn:["Encounter","Caution","Non-possession"],
  text:"女壮，勿用取女。", textEn:"The woman is strong; do not take this woman.",
  textRead:"女子过于强盛，不宜娶这样的女子。",
  yao:[
    "系于金柅，贞吉。有攸往，见凶。羸豕孚蹢躅。",
    "包有鱼，无咎，不利宾。",
    "臀无肤，其行次且，厉，无大咎。",
    "包无鱼，起凶。",
    "以杞包瓜，含章，有陨自天。",
    "姤其角，吝，无咎。"
  ], yaoEn:["Tied to a bronze brake: firmness is good. Setting out brings ill. A lean pig trusts and stamps about.","Fish in the wrapping: no fault, but no gain for the guest.","No skin on the seat, walking stumbles: danger, no great fault.","No fish in the wrapping: ill rises.","A melon wrapped in willow leaves, brightness held in; something falls from heaven.","Meeting at the horns: shame, no fault."],
  yaoRead:["系在金属制动木上，守正则吉。有所前往，就会遇到凶险。像瘦弱的猪那样躁动徘徊。", "厨中有鱼，没有过失，但不宜用来待客。", "臀部没有皮肉，行走艰难，有危险，但没有大的过失。", "厨中没有鱼，由此招致凶险。", "用杞柳包住瓜，内含文采，自有从天而降的好事。", "相遇于角尖般的极处，有憾惜，但没有过失。"],
  read:"一个阴悄悄进来。不是所有相遇都该留下。小缝不补，后面就管不住。",
  poem:["风从底下进来 一条阴","门没关 它就站住了","我心软的一次 用了三年还"] },

{ n:45, name:"萃", en:"Cui · Gathering Together", full:"泽地萃", lower:"坤", upper:"兑", key:["聚集","立中心","备患"], keyEn:["Gathering","Center","Preparedness"],
  text:"亨。王假有庙，利见大人，亨，利贞。用大牲吉，利有攸往。", textEn:"A way through. The king comes to the temple; gain in meeting the great man, a way through, gain in holding firm. Great offerings are good; gain in setting out.",
  textRead:"亨通。君王至诚到宗庙祭祀，宜于会见大人，亨通，宜于守正。用大牲献祭则吉，宜于有所前往。",
  yao:[
    "有孚不终，乃乱乃萃。若号，一握为笑。勿恤，往无咎。",
    "引吉，无咎。孚乃利用禴。",
    "萃如嗟如，无攸利。往无咎，小吝。",
    "大吉，无咎。",
    "萃有位，无咎。匪孚，元永贞，悔亡。",
    "赍咨涕洟，无咎。"
  ], yaoEn:["Trust that does not last: disorder and gathering. Cry out, and a handful turns to laughter. Have no care; going is no fault.","Drawn on, good, no fault. With trust, even a small offering serves.","Gathered yet sighing: nothing is gained. Going is no fault, small shame.","Greatly good, no fault.","Gathered in his place: no fault. Where trust is lacking, be great and lasting in firmness: regret fades.","Sighing and weeping, tears and snivel: no fault."],
  yaoRead:["心怀诚信却不能坚持到底，于是混乱而又聚合。若呼号求助，一握手间便转为欢笑。不必忧虑，前往没有过失。", "被引荐则吉，没有过失。有诚信，即使用薄祭也合宜。", "聚合之时叹息，没有什么好处。前往没有过失，稍有憾惜。", "大为吉祥，没有过失。", "聚合而居于其位，没有过失。若未被信服，能长久守正，悔恨消失。", "叹息流泪，没有过失。"],
  read:"人聚在一起，要有个中心。没有庙，聚起来也是一盘散沙。",
  poem:["泽聚在地上 水都往这流","人多 但看谁","我怕的不是散 是聚错了"] },

{ n:46, name:"升", en:"Sheng · Pushing Upward", full:"地风升", lower:"巽", upper:"坤", key:["上升","柔进","积小"], keyEn:["Ascending","Gentle Progress","Accumulation"],
  text:"元亨。用见大人，勿恤。南征吉。", textEn:"A great beginning, a way through. Fit to meet the great man; have no care. Marching south is good.",
  textRead:"大为亨通。宜于会见大人，不必忧虑。向南方出征则吉。",
  yao:[
    "允升，大吉。",
    "孚乃利用禴，无咎。",
    "升虚邑。",
    "王用亨于岐山，吉，无咎。",
    "贞吉，升阶。",
    "冥升，利于不息之贞。"
  ], yaoEn:["Trusted and rising: greatly good.","With trust, even a small offering serves: no fault.","Rising into an empty town.","The king makes offering on Mount Qi: good, no fault.","Firmness is good; one climbs the steps.","Rising in the dark: gain in firmness that never rests."],
  yaoRead:["为众人所信从而上升，大为吉祥。", "有诚信，即使用薄祭也合宜，没有过失。", "上升如进入无人防守的空邑。", "君王因此在岐山献享神灵，吉祥，没有过失。", "守正则吉，如登阶而上。", "昏昧而一味上升，宜于不停息地守正。"],
  read:"地中生木，一点点往上长。柔顺而升，不用力。一年长一寸，也是长。",
  poem:["树从地里长出来","没人听见它长","我急了很多年 它一直在长"] },

{ n:47, name:"困", en:"Kun · Oppression", full:"泽水困", lower:"坎", upper:"兑", key:["困顿","守信","致命遂志"], keyEn:["Hardship","Faith","Resolution"],
  text:"亨。贞，大人吉，无咎。有言不信。", textEn:"A way through. Firmness: for the great man, good, no fault. Words spoken are not believed.",
  textRead:"亨通。守正，大人吉祥，没有过失。此时有话也难以取信于人。",
  yao:[
    "臀困于株木，入于幽谷，三岁不觌。",
    "困于酒食，朱绂方来，利用亨祀。征凶，无咎。",
    "困于石，据于蒺藜。入于其宫，不见其妻，凶。",
    "来徐徐，困于金车。吝，有终。",
    "劓刖，困于赤绂。乃徐有说，利用祭祀。",
    "困于葛藟，于臲卼。曰动悔有悔，征吉。"
  ], yaoEn:["The seat stuck against a bare tree, one enters the dark valley; three years and no one is seen.","Pressed by wine and food, the red sash just arriving; gain in offering sacrifice. Setting out is ill, no fault.","Pressed against stone, resting on thorns. Entering his own house, he does not see his wife: ill.","Coming slowly, pressed by a bronze wagon. Shame, but there is an end.","Maimed and mutilated, pressed by the red sash; slowly there is release. Gain in sacrifice.","Pressed by vines, on unsteady ground. Say: to move is regret, and there is regret; yet setting out is good."],
  yaoRead:["臀部困坐在树桩上，进入幽深山谷，三年不见天日。", "困于酒食之中，朱红的祭服将到，宜于献享祭祀。前往则凶，但没有过失。", "被困于巨石之下，凭据的是蒺藜。回到自己家中，却见不到妻子，凶险。", "缓缓而来，被金车所困。有憾惜，但终有结果。", "受截鼻断足之刑，被困于赤绂之中。于是渐渐得以解脱，宜于祭祀。", "被困于葛藤之中，处境动摇不安。心想一动就悔，既已悔悟，前往则吉。"],
  read:"泽里没水，说不通，走不动。困境里唯一能守的是信——守住它，困就不是绝境。",
  poem:["泽干了 水漏完了","话说不出去 脚也动不了","我只剩一样 就是我说的算不算数"] },

{ n:48, name:"井", en:"Jing · The Well", full:"水风井", lower:"巽", upper:"坎", key:["养而不穷","深挖","不改"], keyEn:["Nourishment","Depth","Constancy"],
  text:"改邑不改井，无丧无得，往来井井。汔至亦未繘井，羸其瓶，凶。", textEn:"The town may move, the well does not; nothing lost, nothing gained, coming and going, the well is a well. Almost there and the rope does not reach; the jug is broken: ill.",
  textRead:"城邑可以迁改，水井不能迁改；井水不减少也不增多，来往之人都从井中取水。水将到井口而汲绳尚未出井，水瓶被打破，凶险。",
  yao:[
    "井泥不食，旧井无禽。",
    "井谷射鲋，瓮敝漏。",
    "井渫不食，为我心恻。可用汲，王明并受其福。",
    "井甃，无咎。",
    "井冽，寒泉食。",
    "井收勿幕，有孚元吉。"
  ], yaoEn:["A muddy well, not drunk from; an old well, no game comes.","The well's hollow shoots at minnows; the jar is cracked and leaks.","The well is cleaned and no one drinks; it grieves my heart. It may be drawn from: if the king is clear-sighted, all share the blessing.","The well is lined with stone: no fault.","The well is clear; cold spring water is drunk.","The well is drawn from and not covered; with trust, greatly good."],
  yaoRead:["井中泥泞，水不可饮；废弃的旧井连禽鸟也不来。", "井底之水只够用来射小鱼，汲水的瓮又破又漏。", "井已淘净却无人来饮，令我心中恻然。可以汲用了，君王若明察，上下同受其福。", "修砌井壁，没有过失。", "井水清冽，甘寒的泉水可供饮用。", "汲水已毕不要加盖，心怀诚信，大为吉祥。"],
  read:"地方会变，井不会。把自己挖深，比换地方有用。井要常修，不修就浊。",
  poem:["村子搬了 井还在","绳子短了 打不到水","我换过很多地方 井没换"] },

{ n:49, name:"革", en:"Ge · Revolution", full:"泽火革", lower:"离", upper:"兑", key:["变革","待信","去故"], keyEn:["Transformation","Timing","Renewal"],
  text:"巳日乃孚。元亨利贞，悔亡。", textEn:"On the day it is done, trust comes. A great beginning, a way through, gain in holding firm; regret fades.",
  textRead:"到巳日才能取信于人。大为亨通，宜于守正，悔恨消失。",
  yao:[
    "巩用黄牛之革。",
    "巳日乃革之，征吉，无咎。",
    "征凶，贞厉。革言三就，有孚。",
    "悔亡。有孚改命，吉。",
    "大人虎变，未占有孚。",
    "君子豹变，小人革面。征凶，居贞吉。"
  ], yaoEn:["Bound with the hide of a yellow cow.","On the day it is done, change it; setting out is good, no fault.","Setting out is ill; firmness, but danger. The word of change, three times brought, and there is trust.","Regret fades. With trust the mandate is changed: good.","The great man changes like a tiger; before any casting, trust.","The noble man changes like a leopard, the small man changes his face. Setting out is ill; staying firm is good."],
  yaoRead:["用黄牛皮制成的革绳捆紧它。", "到巳日才变革它，前往吉祥，没有过失。", "前往则凶，守此有危险。变革之议再三商定而成，才有诚信。", "悔恨消失。心怀诚信而改易天命，吉祥。", "大人如虎纹般变革，不必占问就已取信于人。", "君子如豹纹般变革，小人也改换面目。前往则凶，安居守正则吉。"],
  read:"改变要等到人心信了。急了，革不成；信了，天地都跟着变。",
  poem:["火在泽下 水要开","时候不到 硬改就是乱","我等那一天 等了很久"] },

{ n:50, name:"鼎", en:"Ding · The Cauldron", full:"火风鼎", lower:"巽", upper:"离", key:["鼎新","养贤","三足"], keyEn:["Renewal","Nourishment","Stability"],
  text:"元吉，亨。", textEn:"Greatly good, a way through.",
  textRead:"大为吉祥，亨通。",
  yao:[
    "鼎颠趾，利出否。得妾以其子，无咎。",
    "鼎有实，我仇有疾，不我能即，吉。",
    "鼎耳革，其行塞，雉膏不食。方雨亏悔，终吉。",
    "鼎折足，覆公餗，其形渥，凶。",
    "鼎黄耳金铉，利贞。",
    "鼎玉铉，大吉，无不利。"
  ], yaoEn:["The cauldron tipped on its feet: gain in pouring out the stale. Taking a concubine for the sake of a son: no fault.","The cauldron is full; my rival is ailing and cannot come near me: good.","The cauldron's handle is altered, its moving blocked, the pheasant fat not eaten. Rain comes, regret lessens: in the end, good.","The cauldron breaks a leg, the lord's dish is spilt, his person drenched: ill.","The cauldron with yellow ears and a bronze bar: gain in holding firm.","The cauldron with a jade bar: greatly good, nothing is against it."],
  yaoRead:["鼎足颠倒向上，宜于倒出其中的秽物。娶妾而因此得子，没有过失。", "鼎中盛满实物，我的匹敌者有疾，不能接近我，吉祥。", "鼎耳变改，无法提举移动，美味的雉膏无人食用。及至降雨，悔恨消减，最终吉祥。", "鼎足折断，倾覆了公侯的美食，鼎身沾满污渍，凶险。", "鼎有黄色的耳、金属的提杠，宜于守正。", "鼎配玉制的提杠，大为吉祥，无所不利。"],
  read:"把旧的煮成新的。三足而立，缺一不稳。换锅，比换菜重要。",
  poem:["火在风上 锅开了","旧的放进去 新的出来","我换了很多菜 锅还是漏的"] },

{ n:51, name:"震", en:"Zhen · Thunder", full:"震为雷", lower:"震", upper:"震", key:["震动","惊惧","后笑"], keyEn:["Shock","Awakening","After-fear Joy"],
  text:"亨。震来虩虩，笑言哑哑。震惊百里，不丧匕鬯。", textEn:"A way through. Thunder comes, terror; then laughter and talk. It startles a hundred li, yet cup and wine are not dropped.",
  textRead:"亨通。雷震来时人人恐惧，过后又谈笑自如。雷声惊动百里，主祭者却不失落手中的匕与鬯酒。",
  yao:[
    "震来虩虩，后笑言哑哑，吉。",
    "震来厉，亿丧贝，跻于九陵。勿逐，七日得。",
    "震苏苏，震行无眚。",
    "震遂泥。",
    "震往来厉，亿无丧，有事。",
    "震索索，视矍矍，征凶。震不于其躬，于其邻，无咎。婚媾有言。"
  ], yaoEn:["Thunder comes, terror; after, laughter and talk: good.","Thunder comes with danger; goods lost in plenty, one climbs the nine hills. Do not chase them: in seven days they are found.","Thunder leaves one shaken; moving with the thunder, no disaster.","Thunder sunk in mud.","Thunder coming and going with danger; nothing is lost, there is work to do.","Thunder leaves one shivering, the eyes darting: setting out is ill. It strikes not oneself but the neighbour: no fault. The marriage brings words."],
  yaoRead:["雷震来时恐惧戒惕，过后谈笑自如，吉祥。", "雷震来而有危险，丧失大量财货，登上高丘避难。不必去追寻，七日之后自会失而复得。", "雷震而惊惧不安，因震惧而慎行则没有灾祸。", "雷震而陷入泥中。", "雷震往来皆有危险，却没有什么丧失，仍可从事其事。", "雷震而两腿发软，目光惊惶四顾，前往则凶。雷震不落在自身而落在邻人身上，没有过失；但婚媾之事会有闲话。"],
  read:"惊一下，然后笑。怕过之后还站得住，才叫震。雷是提醒，不是惩罚。",
  poem:["雷一个接一个","先抖 才敢笑","吓我的那一下 把我叫醒了"] },

{ n:52, name:"艮", en:"Gen · Mountain", full:"艮为山", lower:"艮", upper:"艮", key:["止","定","不获其身"], keyEn:["Stillness","Restraint","Detachment"],
  text:"艮其背，不获其身。行其庭，不见其人。无咎。", textEn:"Still at the back, one does not find the body. Walking the courtyard, one does not see the man. No fault.",
  textRead:"止于他的背后，看不见他的自身。行走在他的庭院中，也看不见他的人。没有过失。",
  yao:[
    "艮其趾，无咎，利永贞。",
    "艮其腓，不拯其随，其心不快。",
    "艮其限，列其夤，厉熏心。",
    "艮其身，无咎。",
    "艮其辅，言有序，悔亡。",
    "敦艮，吉。"
  ], yaoEn:["Still at the toes: no fault; gain in lasting firmness.","Still at the calf, one cannot save what follows; the heart is not glad.","Still at the waist, the flesh split apart: danger burns the heart.","Still in the body: no fault.","Still at the jaw, words in order: regret fades.","Generous stillness: good."],
  yaoRead:["止于脚趾，没有过失，宜于长久守正。", "止于小腿，不能拯救所随从的人，心中不快。", "止于腰部，撕裂了脊背的夹脊肉，危险如烟火熏心。", "止于自身，没有过失。", "止于牙床，说话有条理，悔恨消失。", "敦厚地静止，吉祥。"],
  read:"该停就停。止在自己该在的位置，不见自己，反而见全。",
  poem:["两座山 都不动","背对着 谁也不看谁","我停下来 才看见路"] },

{ n:53, name:"渐", en:"Jian · Development", full:"风山渐", lower:"艮", upper:"巽", key:["渐进","有序","女归吉"], keyEn:["Gradual Progress","Order","Steadiness"],
  text:"女归吉，利贞。", textEn:"The woman's marriage is good; gain in holding firm.",
  textRead:"女子出嫁吉祥，宜于守正。",
  yao:[
    "鸿渐于干，小子厉，有言，无咎。",
    "鸿渐于磐，饮食衎衎，吉。",
    "鸿渐于陆，夫征不复，妇孕不育，凶。利御寇。",
    "鸿渐于木，或得其桷，无咎。",
    "鸿渐于陵，妇三岁不孕，终莫之胜，吉。",
    "鸿渐于陆，其羽可用为仪，吉。"
  ], yaoEn:["The goose nears the bank; the young one is in danger, there are words, no fault.","The goose nears the rock; eating and drinking at ease: good.","The goose nears the dry land; the man goes and does not return, the woman conceives and does not raise it: ill. Gain in warding off raiders.","The goose nears the tree; perhaps it finds a flat branch: no fault.","The goose nears the hill; the woman is three years without child, yet in the end nothing overcomes it: good.","The goose nears the height; its feathers may serve for the dance: good."],
  yaoRead:["鸿雁渐进到水边，年少者有危险，会有责难之言，但没有过失。", "鸿雁渐进到磐石上，饮食和乐，吉祥。", "鸿雁渐进到高平之地，丈夫出征不归，妇人怀孕不能生育，凶险。宜于抵御寇贼。", "鸿雁渐进到树上，或能找到平展的枝干栖息，没有过失。", "鸿雁渐进到山陵，妇人三年不孕，但终究没有什么能阻挡她，吉祥。", "鸿雁渐进到高平之地，它的羽毛可用作礼仪之饰，吉祥。"],
  read:"鸿雁一步步来，落在该落的枝上。快不得，跳不得。慢，是这件事的规矩。",
  poem:["雁一只只落 落在枝上","树没动 它自己来","我催过的 都散得快"] },

{ n:54, name:"归妹", en:"Gui Mei · The Marrying Maiden", full:"雷泽归妹", lower:"兑", upper:"震", key:["不正","急就","戒进"], keyEn:["Impropriety","Haste","Caution"],
  text:"征凶，无攸利。", textEn:"Setting out is ill; nothing is gained.",
  textRead:"前往则凶，没有什么好处。",
  yao:[
    "归妹以娣，跛能履，征吉。",
    "眇能视，利幽人之贞。",
    "归妹以须，反归以娣。",
    "归妹愆期，迟归有时。",
    "帝乙归妹，其君之袂，不如其娣之袂良。月几望，吉。",
    "女承筐无实，士刲羊无血，无攸利。"
  ], yaoEn:["The maiden marries as a younger sister; lame, yet she can walk. Setting out is good.","One-eyed, yet can see: gain in a recluse's firmness.","The maiden waits to marry; she goes back as a younger sister.","The maiden's marriage is delayed; the late marriage has its time.","Emperor Yi marries off his daughter; the bride's sleeve is not so fine as the younger sister's. The moon near full: good.","The woman holds a basket with nothing in it; the man cuts the sheep and no blood comes. Nothing is gained."],
  yaoRead:["嫁女而以妹妹陪嫁为媵，如跛足仍能行走，前往则吉。", "偏盲仍能看见，宜于幽静自守的人守正。", "嫁女而有所等待，反而以陪嫁的媵妾身份出嫁。", "嫁女错过了婚期，迟嫁自有其时。", "帝乙嫁出少女，正室的衣袖还不如陪嫁之媵的华美。月亮将圆之时，吉祥。", "女子捧的筐中没有实物，男子宰羊却不见血，没有什么好处。"],
  read:"位不正，急着进门，多半委屈。此时不宜动，先看清楚自己站在哪。",
  poem:["雷在上 泽在下","急着进的那扇门","进去以后 才知道是侧门"] },

{ n:55, name:"丰", en:"Feng · Abundance", full:"雷火丰", lower:"离", upper:"震", key:["丰盛","极明","日中则昃"], keyEn:["Fullness","Brilliance","Decline After Peak"],
  text:"亨，王假之。勿忧，宜日中。", textEn:"A way through; the king comes to it. Have no care; let it be at midday.",
  textRead:"亨通，君王能至此丰大之境。不必忧虑，宜于如日中天之时。",
  yao:[
    "遇其配主，虽旬无咎，往有尚。",
    "丰其蔀，日中见斗。往得疑疾，有孚发若，吉。",
    "丰其沛，日中见沬。折其右肱，无咎。",
    "丰其蔀，日中见斗。遇其夷主，吉。",
    "来章，有庆誉，吉。",
    "丰其屋，蔀其家，窥其户，阒其无人，三岁不觌，凶。"
  ], yaoEn:["Meeting one's match, even a full ten days is no fault; going is worthy.","The awning is wide, at midday the Dipper is seen. Going brings doubt and sickness; let trust open the way: good.","The screen is wide, at midday faint stars are seen. The right arm is broken: no fault.","The awning is wide, at midday the Dipper is seen. Meeting one's equal lord: good.","Brightness comes; blessing and praise: good.","The house is grand, the family walled off; peering in at the door, all is still and no one there; three years and no one is seen: ill."],
  yaoRead:["遇到与自己相配的主人，虽势均相匹也没有过失，前往会受推崇。", "遮蔽得太过，正午竟能看见北斗。前往会招致猜疑之患；以诚信感发，则吉祥。", "遮蔽得更甚，正午竟能看见微小的星辰。折断了右臂，没有过失。", "遮蔽得太过，正午竟能看见北斗。遇到与自己相等的主人，吉祥。", "招来有文采之士，有喜庆与称誉，吉祥。", "屋宇高大，却遮蔽了家室；窥看他的门户，寂静无人，三年不见人影，凶险。"],
  read:"日到中天。最亮的时候，要想到日会斜。盛时不做亏心事，衰时才不慌。",
  poem:["太阳正顶 影子最短","亮得让人不敢看","我知道 它一会儿就斜"] },

{ n:56, name:"旅", en:"Lü · The Wanderer", full:"火山旅", lower:"艮", upper:"离", key:["行旅","客居","柔顺"], keyEn:["Travel","Sojourning","Adaptability"],
  text:"小亨，旅贞吉。", textEn:"Small way through; the wanderer's firmness is good.",
  textRead:"稍得亨通，行旅之人守正则吉。",
  yao:[
    "旅琐琐，斯其所取灾。",
    "旅即次，怀其资，得童仆贞。",
    "旅焚其次，丧其童仆，贞厉。",
    "旅于处，得其资斧，我心不快。",
    "射雉，一矢亡，终以誉命。",
    "鸟焚其巢，旅人先笑后号咷。丧牛于易，凶。"
  ], yaoEn:["The wanderer frets over trifles; this is how he brings disaster on himself.","The wanderer takes lodging, keeps his goods, and gains a faithful servant.","The wanderer's lodging burns, he loses his servant: firmness, but danger.","The wanderer finds a place, gains goods and an axe, yet his heart is not glad.","Shooting a pheasant, one arrow is lost, and in the end praise and rank.","The bird's nest burns; the wanderer laughs first and wails after. A cow lost at the boundary: ill."],
  yaoRead:["行旅之人猥琐卑贱，这是自取灾祸。", "行旅之人住进旅舍，怀藏资财，得到忠贞的童仆。", "行旅之人的住处被烧，失去了童仆，守此有危险。", "行旅之人有了安身处，得到资财与斧具，但我心中不快。", "射猎野鸡，虽失一箭，最终得到称誉与爵命。", "鸟巢被焚，行旅之人先笑后哭。在平易之地失去了牛，凶险。"],
  read:"身在客地，小亨。别把异乡当家乡，也别在别人的地盘上逞强。",
  poem:["山上有火 走得很快","行李很轻 心也轻","我一直往前走 没地方算家"] },

{ n:57, name:"巽", en:"Xun · Wind", full:"巽为风", lower:"巽", upper:"巽", key:["入","顺","申命"], keyEn:["Penetration","Compliance","Persuasion"],
  text:"小亨，利有攸往，利见大人。", textEn:"Small way through; gain in setting out; gain in meeting the great man.",
  textRead:"稍得亨通，宜于有所前往，宜于会见大人。",
  yao:[
    "进退，利武人之贞。",
    "巽在床下，用史巫纷若，吉无咎。",
    "频巽，吝。",
    "悔亡，田获三品。",
    "贞吉悔亡，无不利。无初有终。先庚三日，后庚三日，吉。",
    "巽在床下，丧其资斧，贞凶。"
  ], yaoEn:["Hesitating forward and back: gain in a soldier's firmness.","Gentle beneath the bed; with priests and shamans in number: good, no fault.","Gentleness repeated: shame.","Regret fades; the hunt brings three kinds of game.","Firmness is good, regret fades, nothing is against it. No beginning, but an end. Three days before the change, three days after: good.","Gentle beneath the bed, one loses goods and axe: firmness, but ill."],
  yaoRead:["进退犹疑，宜于像武人那样守正。", "谦顺得伏在床下，像祝史巫祝那样纷纷祷告，吉祥没有过失。", "屡屡卑顺，有憾惜。", "悔恨消失，田猎获得三类猎物。", "守正则吉，悔恨消失，无所不利。起初不顺，终有结果。在庚日之前三日，在庚日之后三日，吉祥。", "卑顺得伏在床下，失去了资财与斧具，守此则凶。"],
  read:"风顺着缝隙进。命令要像风，一遍遍吹进去。硬推不如渗透。",
  poem:["风一层层 往里钻","门没开 它已经进来了","我硬推的 全推不动"] },

{ n:58, name:"兑", en:"Dui · Lake", full:"兑为泽", lower:"兑", upper:"兑", key:["悦","言","以正相悦"], keyEn:["Joy","Communication","Harmony"],
  text:"亨，利贞。", textEn:"A way through; gain in holding firm.",
  textRead:"亨通，宜于守正。",
  yao:[
    "和兑，吉。",
    "孚兑，吉，悔亡。",
    "来兑，凶。",
    "商兑未宁，介疾有喜。",
    "孚于剥，有厉。",
    "引兑。"
  ], yaoEn:["Joy that is at peace: good.","Joy that is true: good, regret fades.","Joy that comes seeking: ill.","Joy weighed and not settled; the illness is kept apart and there is joy.","Trust placed in what strips away: danger.","Joy drawn out."],
  yaoRead:["和悦而喜悦，吉祥。", "以诚信而喜悦，吉祥，悔恨消失。", "前来求取喜悦，凶险。", "斟酌喜悦之事而心神不宁，能守节操、远离疾患则有喜。", "诚信于剥落正道之人，有危险。", "引诱他人相悦。"],
  read:"说得好听，也要说得正。悦人以正才长久，悦人以巧，散得也快。",
  poem:["两片泽 对着笑","好话谁都会说","我说的那句 是真的吗"] },

{ n:59, name:"涣", en:"Huan · Dispersion", full:"风水涣", lower:"坎", upper:"巽", key:["涣散","再聚","立庙"], keyEn:["Dissolution","Regathering","Foundation"],
  text:"亨。王假有庙，利涉大川，利贞。", textEn:"A way through. The king comes to the temple; gain in crossing the great river, gain in holding firm.",
  textRead:"亨通。君王至诚到宗庙祭祀，宜于渡过大河，宜于守正。",
  yao:[
    "用拯马壮，吉。",
    "涣奔其机，悔亡。",
    "涣其躬，无悔。",
    "涣其群，元吉。涣有丘，匪夷所思。",
    "涣汗其大号，涣王居，无咎。",
    "涣其血，去逖出，无咎。"
  ], yaoEn:["Rescue with a strong horse: good.","Dispersing, one runs to what holds him up: regret fades.","Dispersing oneself: no regret.","Dispersing the crowd: greatly good. Dispersing to a hill — beyond what the ordinary mind conceives.","Dispersing like sweat, the great cry goes out; dispersing the king's dwelling: no fault.","Dispersing its blood, one goes far out: no fault."],
  yaoRead:["用强壮的马来拯救，吉祥。", "离散之时奔向可凭依之处，悔恨消失。", "散去自身的私念，没有悔恨。", "散去朋党，大为吉祥。离散之中聚合如丘，这不是常人所能想到的。", "发布如汗出不返的重大号令，散去君王积储以济众，没有过失。", "散去伤害，远离忧惧而出，没有过失。"],
  read:"风在水上，吹散。散了要重新聚，先立个中心。散不一定是坏事，散开才流得远。",
  poem:["风吹过水面 散了","一条条 各自流","散的时候 我还抓着"] },

{ n:60, name:"节", en:"Jie · Limitation", full:"水泽节", lower:"兑", upper:"坎", key:["节制","有度","苦节不可贞"], keyEn:["Restraint","Measure","Moderation"],
  text:"亨。苦节不可贞。", textEn:"A way through. Bitter limitation must not be held to.",
  textRead:"亨通。过于苦涩的节制不可固守。",
  yao:[
    "不出户庭，无咎。",
    "不出门庭，凶。",
    "不节若，则嗟若，无咎。",
    "安节，亨。",
    "甘节，吉。往有尚。",
    "苦节，贞凶，悔亡。"
  ], yaoEn:["Not stepping out of the courtyard: no fault.","Not stepping out of the gate: ill.","No limiting, and then sighing: no fault.","A quiet limitation: a way through.","A sweet limitation: good. Going is worthy.","Bitter limitation: firmness, but ill; regret fades."],
  yaoRead:["不走出内室的庭院，没有过失。", "不走出大门的庭院，凶险。", "不知节制，就会嗟叹后悔；能如此自省，则没有过失。", "安然守节，亨通。", "甘美适中的节制，吉祥。前往会受推崇。", "苦涩的节制，守此则凶；能知悔则悔恨消失。"],
  read:"有节才通。但太过就成了自伤——节到苦，就不是节了。",
  poem:["水在泽上 有边才不溢","我勒得太紧 也断了","刚刚好 最难"] },

{ n:61, name:"中孚", en:"Zhong Fu · Inner Trust", full:"风泽中孚", lower:"兑", upper:"巽", key:["诚信","感通","虚中"], keyEn:["Sincerity","Trust","Openness"],
  text:"豚鱼吉，利涉大川，利贞。", textEn:"Piglets and fishes: good. Gain in crossing the great river; gain in holding firm.",
  textRead:"诚信及于豚鱼这样的小物则吉，宜于渡过大河，宜于守正。",
  yao:[
    "虞吉，有它不燕。",
    "鸣鹤在阴，其子和之。我有好爵，吾与尔靡之。",
    "得敌，或鼓或罢，或泣或歌。",
    "月几望，马匹亡，无咎。",
    "有孚挛如，无咎。",
    "翰音登于天，贞凶。"
  ], yaoEn:["Taking thought in advance is good; anything else brings no peace.","The crane calls in the shade, its young answers. I have a good cup; I share it with you.","Meeting the foe: now drumming, now resting, now weeping, now singing.","The moon near full; the team of horses lost: no fault.","Trust that binds: no fault.","The sound of wings climbs to heaven: firmness, but ill."],
  yaoRead:["事先度虑则吉，另有他求就不得安宁。", "鹤在背阴处鸣叫，它的雏鹤应声相和。我有美酒，愿与你共同分享。", "遇到对手，时而击鼓，时而停歇，时而哭泣，时而歌唱。", "月亮将圆之时，马匹走失，没有过失。", "心怀诚信而紧密相连，没有过失。", "鸡鸣之声高飞上天，守此则凶。"],
  read:"心中有信，信到能感化豚鱼。诚，是最硬的通行证。",
  poem:["风吹在泽上 有声","心里空出来一块 才装得下信","我不发誓 我只做到"] },

{ n:62, name:"小过", en:"Xiao Guo · Excess of the Small", full:"雷山小过", lower:"艮", upper:"震", key:["小过","宜下","不宜大"], keyEn:["Small Excess","Humility","Caution"],
  text:"亨，利贞。可小事，不可大事。飞鸟遗之音，不宜上，宜下，大吉。", textEn:"A way through; gain in holding firm. Small matters may be done, great ones may not. The flying bird leaves its call: better not to rise, better to come down. Greatly good.",
  textRead:"亨通，宜于守正。可以做小事，不可做大事。飞鸟留下鸣声，不宜向上，宜于向下，大为吉祥。",
  yao:[
    "飞鸟以凶。",
    "过其祖，遇其妣。不及其君，遇其臣，无咎。",
    "弗过防之，从或戕之，凶。",
    "无咎，弗过遇之。往厉必戒，勿用永贞。",
    "密云不雨，自我西郊。公弋取彼在穴。",
    "弗遇过之，飞鸟离之，凶，是谓灾眚。"
  ], yaoEn:["The bird flies, and so comes ill.","Passing the grandfather, one meets the grandmother. Not reaching the lord, one meets his servant: no fault.","Not overstepping, one takes precautions; following may bring harm: ill.","No fault; not overstepping, one meets it. Going is dangerous, be warned; do not hold fast forever.","Dense cloud, no rain, from my western fields. The lord shoots and takes what is in the cave.","Not meeting it, one overshoots; the bird flies into the net: ill — this is called disaster."],
  yaoRead:["飞鸟高飞而招致凶险。", "越过祖父，遇到祖母；不越过君上，只遇到臣属，没有过失。", "不过分防备，跟从的人或许会加害于他，凶险。", "没有过失，不过分而恰好相遇。前往有危险，必须戒惕，不可固执不变。", "浓云密布而不降雨，云气从我西边的郊野飘来。公侯用带绳的箭射取穴中之物。", "不曾相遇却越过了，飞鸟离去，凶险，这就叫灾祸。"],
  read:"可做小事，不可做大事。飞低一点，反而稳。谦卑的时候，过错也小。",
  poem:["雷在山上 声音不大","飞低一点 才落得住","这次 我不逞强了"] },

{ n:63, name:"既济", en:"Ji Ji · After Completion", full:"水火既济", lower:"离", upper:"坎", key:["已成","守成","初吉终乱"], keyEn:["Completion","Preservation","Caution"],
  text:"亨小，利贞。初吉终乱。", textEn:"A small way through; gain in holding firm. Good at first, disorder at the end.",
  textRead:"亨通于细小之事，宜于守正。起初吉祥，最终混乱。",
  yao:[
    "曳其轮，濡其尾，无咎。",
    "妇丧其茀，勿逐，七日得。",
    "高宗伐鬼方，三年克之，小人勿用。",
    "繻有衣袽，终日戒。",
    "东邻杀牛，不如西邻之禴祭，实受其福。",
    "濡其首，厉。"
  ], yaoEn:["Dragging the wheels, wetting the tail: no fault.","The woman loses her carriage curtain; do not chase it: in seven days it is found.","Emperor Gao attacks the Demon Land; three years and it is taken. Do not use the small man.","Rags ready for the leak; all day on guard.","The eastern neighbour kills an ox; not so good as the western neighbour's small offering, which truly receives the blessing.","The head goes wet: danger."],
  yaoRead:["拖住车轮，浸湿了车尾，没有过失。", "妇人丢失了车上的遮帘，不必去寻，七日自得。", "高宗征伐鬼方，三年才攻克，小人不可任用。", "华美的衣裳终将变为破絮，要整日戒惕。", "东邻杀牛盛祭，不如西邻的薄祭，才真正承受福佑。", "浸湿了头部，有危险。"],
  read:"水在火上，事成了。可初吉终乱——成了之后最危险，因为没人再小心。",
  poem:["水在火上 刚刚好","什么都成了 安静的可怕","我知道 这时候最容易垮"] },

{ n:64, name:"未济", en:"Wei Ji · Before Completion", full:"火水未济", lower:"坎", upper:"离", key:["未成","续行","慎终"], keyEn:["Incompletion","Continuation","Careful End"],
  text:"亨。小狐汔济，濡其尾，无攸利。", textEn:"A way through. The little fox is almost across and wets its tail: nothing is gained.",
  textRead:"亨通。小狐狸将要渡过河，却浸湿了尾巴，没有什么好处。",
  yao:[
    "濡其尾，吝。",
    "曳其轮，贞吉。",
    "未济，征凶，利涉大川。",
    "贞吉悔亡。震用伐鬼方，三年有赏于大国。",
    "贞吉无悔。君子之光，有孚，吉。",
    "有孚于饮酒，无咎。濡其首，有孚失是。"
  ], yaoEn:["Wetting the tail: shame.","Dragging the wheels: firmness is good.","Not yet across; setting out is ill, yet gain in crossing the great river.","Firmness is good, regret fades. Thunder is used against the Demon Land; three years, and reward from the great land.","Firmness is good, no regret. The light of the noble man, with trust: good.","Trust over the wine cup: no fault. But wet the head, and trust loses its rightness."],
  yaoRead:["浸湿了尾巴，有憾惜。", "拖住车轮，守正则吉。", "尚未渡过，前往则凶；宜于渡过大河。", "守正则吉，悔恨消失。奋发征伐鬼方，三年之后受到大国的赏赐。", "守正则吉，没有悔恨。这是君子的光辉，心怀诚信，吉祥。", "以诚信之心饮酒，没有过失。若浸湿了头，虽有诚信也失其正。"],
  read:"小狐过河，湿了尾巴。没成不是失败，是还没到。六十四卦到这里结束，也在重新开始。",
  poem:["火在水上 烧不着","快到岸了 尾巴湿了","没走完的这一段 才是路"] }

/* END */
];
