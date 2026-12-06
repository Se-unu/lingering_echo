# -*- coding: utf-8 -*-
"""给 data.js 每张牌注入 symEn 数组（与 sym 一一对应），格式「元素名英文｜描述英文」。
幂等：若某张已含 symEn 则跳过。运行前自动备份。"""
import re, io, shutil, os

PATH = os.path.join(os.path.dirname(__file__), '..', 'data.js')

# 元素名英文：以中文元素名为键
EN_NAME = {
    # major-0 愚人
    "崖边": "Cliff's edge",
    "红帽与红羽": "Red hat & red feather",
    "白玫瑰": "White rose",
    "权杖与包袱": "Staff & bundle",
    "脚边白狗": "White dog at heel",
    "彩衣": "Colorful robe",
    "远山与白日": "Distant mountains & white sun",
    "编号零": "Number zero",
    # major-1 魔术师
    "一手指天指地": "One hand up, one down",
    "桌上四器": "Four tools on the table",
    "头顶倒八": "Infinity above the head",
    "腰间青蛇": "Serpent at the waist",
    "内白外红": "White inside, red outside",
    "玫瑰与百合": "Rose & lily",
    # major-2 女祭司
    "黑白双柱": "Black & white pillars",
    "新月冠": "Crescent crown",
    "膝上卷轴": "Scroll on the lap",
    "胸前十字": "Cross on the chest",
    "脚边新月": "Crescent at the feet",
    "身后帷幕": "Veil behind",
    # major-3 皇后
    "十二星冠": "Crown of twelve stars",
    "九珠项链": "Necklace of nine pearls",
    "心形枕": "Heart-shaped cushion",
    "球形手杖": "Orb-topped scepter",
    "石榴袍": "Pomegranate robe",
    "成熟麦田": "Ripened wheat field",
    "丝柏与瀑布": "Cypress & waterfall",
    # major-4 皇帝
    "牡羊石座": "Ram-carved throne",
    "安卡杖": "Ankh scepter",
    "甲在袍下": "Armor under the robe",
    "背后荒山": "Barren mountains behind",
    "红袍橙底": "Red robe, orange ground",
    # major-5 教皇
    "三重冠": "Triple crown",
    "右手赐福": "Right hand in blessing",
    "三重十字杖": "Triple-cross staff",
    "交叉钥匙": "Crossed keys",
    "阶前信众": "Followers before the steps",
    "灰色双柱": "Two grey pillars",
    # major-6 恋人
    "亚当与夏娃": "Adam & Eve",
    "风之天使": "Angel of the air",
    "女人身后的果树": "Fruit tree behind the woman",
    "男人身后的蛇树": "Serpent tree behind the man",
    "中间的山": "Mountain between them",
    # major-7 战车
    "两头狮身兽": "Two sphinxes",
    "四柱车棚": "Four-pillared canopy",
    "手中无缰": "No reins in hand",
    "星冠与桂冠": "Star crown & laurel",
    "胸前方徽": "Square emblem on the chest",
    "身后城池": "Walled city behind",
    # major-8 力量
    "合上狮口": "Closing the lion's jaws",
    "发间倒八": "Infinity in the hair",
    "双花环": "Two garlands",
    "垂尾的狮": "Lion with lowered tail",
    "素衣": "Plain robe",
    "亮处": "Bright open ground",
    # major-9 隐士
    "提灯": "Lantern",
    "族长之杖": "Patriarch's staff",
    "灰袍兜帽": "Grey hooded cloak",
    "雪地": "Snowy ground",
    "低头": "Lowered head",
    # major-10 命运之轮
    "三重圆轮": "Triple wheel",
    "四字母": "Four letters",
    "上座斯芬克斯": "Sphinx atop",
    "一侧升一侧沉": "One rises, one sinks",
    "八道轮辐": "Eight spokes",
    # major-11 正义
    "天平": "Scales",
    "直剑朝天": "Sword raised upright",
    "红袍绿披": "Red robe, green mantle",
    "方扣": "Square clasp",
    "金冠石座": "Gold crown, stone seat",
    "身后紫幔": "Purple veil behind",
    # major-12 倒吊人
    "倒吊的姿势": "Upside-down pose",
    "十字与三角": "Cross & triangle",
    "平静的脸": "Serene face",
    "红裤蓝衣": "Blue shirt, red trousers",
    "T 形活树": "Living tree, T-shaped",
    "脚不落地": "Feet off the ground",
    # major-13 死神
    "白骨骑士": "Skeletal knight",
    "黑旗白玫瑰": "Black flag, white rose",
    "四人": "Four figures",
    "落地权杖": "Fallen staff",
    "远处日出": "Sunrise between towers",
    # major-14 节制
    "两杯倒水": "Pouring between two cups",
    "方与三角": "Square & triangle",
    "一脚踏水": "One foot in water",
    "岸边长路": "Long path to the shore",
    "双山顶金光": "Golden light on twin peaks",
    # major-15 恶魔
    "倒五芒星": "Inverted pentagram",
    "黑魔法手势": "Occult hand sign",
    "向下火炬": "Down-turned torch",
    "角、翼、驴耳": "Horns, wings, ass's ears",
    "松垮的锁链": "Loose chains",
    "亚当夏娃的尾": "Tails of Adam & Eve",
    "全黑背景": "Pitch-black background",
    # major-16 高塔
    "闪电": "Lightning",
    "坠落的王冠": "Falling crown",
    "两人下坠": "Two falling figures",
    "二十二点火花": "Twenty-two sparks",
    "灰色石塔": "Grey stone tower",
    # major-17 星星
    "裸身女子": "Naked woman",
    "两壶倒水": "Pouring from two vessels",
    "五道水流": "Five streams of water",
    "八角金星": "Eight-pointed star",
    "枝头朱鹭": "Ibis on a branch",
    "深夜的天": "Night sky",
    # major-18 月亮
    "爬出的龙虾": "Crawfish emerging",
    "一狗一狼": "Dog & wolf",
    "两座塔": "Two towers",
    "三层月": "Three-phase moon",
    "滴落的露珠": "Falling dew",
    "平静的水面": "Still water",
    # major-19 太阳
    "裸体孩童": "Naked child",
    "四朵向日葵": "Four sunflowers",
    "红羽与花环": "Red feather & garland",
    "红旗下跃墙": "Red banner, leaping the wall",
    "太阳": "The sun",
    # major-20 审判
    "云中号角": "Trumpet in the clouds",
    "红十字旗": "Red-cross flag",
    "海中棺木": "Coffins on the sea",
    "起身的人": "Rising figures",
    "远处雪峰": "Distant snow peaks",
    "双手张开": "Open arms",
    # major-21 世界
    "月桂花环": "Laurel wreath",
    "舞者": "Dancer",
    "两根短杖": "Two wands",
    "紫色丝巾": "Purple scarf",
    "四角活物": "Four living beings",
    # wands-1
    "云中之手": "Hand from the clouds",
    "发芽的杖": "Sprouting wand",
    "飘落的叶": "Falling leaves",
    "远处城堡": "Distant castle",
    # wands-2
    "手中地球": "Globe in hand",
    "扶着另一杖": "Holding another wand",
    "城垛": "Battlement",
    "望向领地": "Gazing over the land",
    # wands-3
    "背对画面": "Back to the viewer",
    "海上的船": "Ships on the sea",
    "三根杖": "Three wands",
    "崖上高地": "High cliff-top",
    # wands-4
    "花环": "Garland",
    "举花的两人": "Two raising flowers",
    "远处人群": "Distant crowd",
    "四杖落地": "Four planted wands",
    # wands-5
    "五杖交错": "Five crossed wands",
    "五个青年": "Five youths",
    "没人倒地": "No one fallen",
    "空地": "Open ground",
    # wands-6
    "桂冠": "Laurel",
    "白马": "White horse",
    "随行的人": "Attendants",
    "绿披风": "Green mantle",
    # wands-7
    "站在高处": "On high ground",
    "一杖对六杖": "One wand against six",
    "鞋不成对": "Mismatched shoes",
    "绷着的脸": "Set expression",
    # wands-8
    "八杖齐飞": "Eight flying wands",
    "杖尖朝下": "Tips pointing down",
    "同一方向": "Same direction",
    "空着的地面": "Open ground below",
    # wands-9
    "头上的绷带": "Bandaged head",
    "倚着的杖": "Leaning on a wand",
    "身后八杖": "Eight wands behind",
    "侧看的眼神": "Wary glance",
    # wands-10
    "十根杖": "Ten wands",
    "看不见前方": "View blocked",
    "远处的房子": "Distant house",
    "一个人": "A lone figure",
    # wands-p
    "双手持杖": "Holding the wand",
    "站姿不稳": "Unsteady stance",
    "沙丘背景": "Dunes behind",
    "火蜥蜴纹袍": "Salamander-pattern robe",
    # wands-n
    "马前蹄腾空": "Horse rearing",
    "举起的杖": "Raised wand",
    "盔上红缨": "Red plume on the helm",
    "沙丘与荒原": "Dunes & wasteland",
    # wands-q
    "向日葵": "Sunflower",
    "另一手的杖": "Wand in the other hand",
    "脚边黑猫": "Black cat at her feet",
    "狮纹宝座": "Lion-carved throne",
    "正面端坐": "Seated facing forward",
    # wands-k
    "侧身而坐": "Seated sideways",
    "长杖": "Long wand",
    "袍上狮与蜥蜴": "Lion & salamander on the robe",
    "脚边蜥蜴": "Lizard at his feet",
    "未着盔甲": "No armor",
    # cups-1
    "五道水流": "Five streams of water",
    "白鸽衔饼": "Dove bearing a wafer",
    "池中睡莲": "Water lilies in the pool",
    # cups-2
    "两杯相对": "Two facing cups",
    "中间双蛇杖": "Caduceus between them",
    "杖顶狮首": "Lion's head atop",
    "半步之距": "A step apart",
    "远处城镇": "Distant town",
    # cups-3
    "三杯相碰": "Three cups raised",
    "围成的圈": "Formed circle",
    "脚下的果实": "Fruit at their feet",
    "舞步": "Dancing steps",
    # cups-4
    "面前三杯": "Three cups before",
    "云中第四杯": "Fourth cup from a cloud",
    "抱臂而坐": "Arms crossed",
    "树下的位置": "Seated under a tree",
    # cups-5
    "倒下的三杯": "Three overturned cups",
    "身后两只杯": "Two cups behind",
    "黑披风": "Black cloak",
    "远处的桥与堡": "Bridge & castle beyond",
    # cups-6
    "递杯的动作": "Offering a cup",
    "六个杯": "Six cups",
    "庭院": "Courtyard",
    "鲜黄天色": "Bright yellow sky",
    # cups-7
    "云上的幻象": "Visions in the clouds",
    "城堡与珠宝": "Castle & jewels",
    "桂冠与龙": "Laurel & dragon",
    "蛇与人头": "Serpent & human head",
    "发光的杯": "Glowing cup",
    # cups-8
    "八只杯": "Eight cups",
    "月夜": "Moonlit night",
    "背身而去": "Turning away",
    "山与缺口": "Mountain & gap",
    # cups-9
    "抱臂后靠": "Arms crossed, leaning back",
    "九只杯": "Nine cups",
    "抬起的下巴": "Raised chin",
    "红帽白衣": "Red hat, white robe",
    # cups-10
    "十杯成虹": "Ten cups in a rainbow",
    "举手的两人": "Two raising their arms",
    "跳舞的孩子": "Dancing children",
    "远处的房与河": "House & river beyond",
    # cups-p
    "杯里的鱼": "Fish in the cup",
    "单手托杯": "Cup in one hand",
    "海与浪": "Sea & waves",
    "站姿轻": "Light stance",
    # cups-n
    "缓行的马": "Slow-moving horse",
    "托杯的手": "Hand bearing the cup",
    "红鱼纹衣": "Red-fish patterned robe",
    "有翼的头盔": "Winged helmet",
    # cups-q
    "双手捧杯": "Cup in both hands",
    "有盖的杯": "Lidded cup",
    "脚边海水": "Sea at her feet",
    "低垂的眼": "Lowered eyes",
    # cups-k
    "浮在海上的座": "Throne afloat on the sea",
    "一杖一杯": "Wand & cup",
    "项上鱼坠": "Fish pendant",
    "袍上浪纹": "Wave-patterned robe",
    # swords-1
    "剑挑皇冠": "Sword lifting a crown",
    "剑身直立": "Upright blade",
    "远山与云天": "Distant peaks & clouds",
    # swords-2
    "蒙着眼": "Blindfolded",
    "两剑交叉": "Two crossed swords",
    "身后的水": "Water behind",
    "一弯新月": "Crescent moon",
    # swords-3
    "三剑穿心": "Three swords through a heart",
    "灰色的天": "Grey sky",
    "红的心": "Red heart",
    "没有手": "No one present",
    # swords-4
    "躺着的姿势": "Reclining pose",
    "墙上三剑": "Three swords on the wall",
    "枕边一剑": "One sword at rest",
    "彩色窗": "Stained-glass window",
    # swords-5
    "两剑在手": "Two swords in hand",
    "走远的两人": "Two departing figures",
    "地上的两剑": "Two swords on the ground",
    "乱云": "Turbulent clouds",
    # swords-6
    "船头的六剑": "Six swords at the prow",
    "撑船的人": "Boatman",
    "一浊一清": "Turbid near, calm far",
    "低头的母子": "Hooded mother & child",
    # swords-7
    "怀里的五剑": "Five swords in the arms",
    "回头看": "Looking back",
    "营地的两剑": "Two swords left behind",
    "脚尖着地": "On tiptoe",
    # swords-8
    "蒙眼与松绑": "Blindfolded, loosely bound",
    "八剑成栅": "Eight swords as a fence",
    "脚下的水洼": "Muddy pool below",
    "远处的城堡": "Distant castle",
    # swords-9
    "捂脸的手": "Hands over the face",
    "墙上的九剑": "Nine swords on the wall",
    "被褥的花纹": "Patterned bedcover",
    "全黑的背景": "Black background",
    # swords-10
    "十剑插背": "Ten swords in the back",
    "头朝下": "Face down",
    "天边的黄": "Gold at the horizon",
    "摊开的手": "Open hand",
    # swords-p
    "举剑的姿态": "Sword raised high",
    "风": "Wind",
    "云与鸟": "Clouds & birds",
    # swords-n
    "冲锋的姿势": "Charging pose",
    "四蹄腾空": "Horse in full gallop",
    "歪斜的树": "Wind-bent trees",
    "敞着的头盔": "Open visor",
    # swords-q
    "直立的剑": "Upright sword",
    "伸出的左手": "Outstretched left hand",
    "侧脸": "Profile",
    "座上的蝶": "Butterfly on the throne",
    # swords-k
    "正坐，剑略斜": "Seated, sword slightly tilted",
    "直视": "Direct gaze",
    "袍上的云与蝶": "Clouds & butterflies on the robe",
    "背后的两只鸟": "Two birds behind",
    # pent-1
    "花园与拱门": "Garden & arch",
    "白花小径": "White-flowered path",
    "币上的星": "Star on the coin",
    # pent-2
    "两枚币": "Two coins",
    "八字轨迹": "Figure-eight ribbon",
    "背后的船": "Ship behind",
    "单脚立": "Standing on one foot",
    # pent-3
    "摊开的图纸": "Open plan",
    "脚手架": "Scaffolding",
    "三个人": "Three figures",
    "未完工的拱门": "Unfinished arch",
    # pent-4
    "胸前的币": "Coin at the chest",
    "头顶的币": "Coin above the head",
    "脚下的两枚": "Two coins underfoot",
    "背后的城": "City behind",
    # pent-5
    "雪地": "Snowy ground",
    "教堂的彩窗": "Church window",
    "拄拐的人": "Figures on crutches",
    "裹紧的披风": "Wrapped cloaks",
    # pent-6
    "手中的天平": "Scales in hand",
    "跪着的两人": "Two kneeling figures",
    "施与的手": "Giving hand",
    "空中的六币": "Six coins in the air",
    # pent-7
    "拄着的锄": "Resting on a hoe",
    "藤上的七枚": "Seven coins on the vine",
    "凝视": "Gazing",
    "茂密的叶": "Lush leaves",
    # pent-8
    "低头凿币": "Carving coins",
    "墙上的成品": "Finished coins on the wall",
    "矮凳": "Low stool",
    "远处的城": "Distant town",
    # pent-9
    "手背上的鸟": "Bird on the hand",
    "葡萄与九币": "Grapes & nine coins",
    "独立的姿态": "Standing alone",
    "华丽的长袍": "Sumptuous robe",
    # pent-10
    "拱门": "Arch",
    "老人": "Old man",
    "排列的十币": "Ten coins in order",
    "身旁的孩子": "Child at his side",
    # pent-p
    "双手托币": "Coin in both hands",
    "站姿稳": "Steady stance",
    "远处的田": "Distant fields",
    "绿野与山": "Fields & mountains",
    # pent-n
    "静立的黑马": "Still black horse",
    "托币的手": "Hand bearing a coin",
    "厚重的甲": "Heavy armor",
    "耕过的田": "Ploughed field",
    # pent-q
    "膝上的币": "Coin on the lap",
    "金色王冠": "Golden crown",
    "脚边的兔": "Rabbit at her feet",
    "四周的花园": "Garden all around",
    # pent-k
    "托币的手": "Hand bearing a coin",
    "葡萄藤袍": "Vine-patterned robe",
    "座上的牛首": "Ox-head on the throne",
    "身后的城堡": "Castle behind",
}

# 描述英文：以中文描述为键（去「象征」前缀的整句）
EN_DESC = {
    # 通用句尾
}

# 完整描述翻译，逐条
EN_FULL = {
    # major-0 愚人
    "站在悬崖边缘，脚下是深渊。象征未知的前方与潜在的风险。": "Stands at the cliff's edge, the abyss below. Symbolizes the unknown ahead and hidden risk.",
    "头戴红帽，插一根红羽毛。象征热情与生命的活力。": "Wears a red hat with a red feather. Symbolizes passion and the vitality of life.",
    "手持一朵白玫瑰。白色象征纯洁，玫瑰象征热情。": "Holds a white rose. White symbolizes purity, the rose passion.",
    "肩扛权杖，杖尾系着包袱。象征力量与随身携带的经验。": "Carries a staff over the shoulder, a bundle tied to its end. Symbolizes strength and experience carried along.",
    "一只小白狗相伴。象征本能与忠诚。": "A small white dog keeps company. Symbolizes instinct and loyalty.",
    "身着色彩斑斓的衣裳。象征自由与不受拘束。": "Wears colorful clothing. Symbolizes freedom and being unbound.",
    "背景有远山与白日。象征前方的旅程与未知。": "Distant mountains and a white sun in the background. Symbolizes the journey ahead and the unknown.",
    "编号为 0。象征无限的可能与尚未定型。": "Numbered 0. Symbolizes unlimited potential and not yet being formed.",
    # major-1 魔术师
    "右手指天，左手指地。象征连接天界与人间的桥梁。": "Right hand points to heaven, left to earth. Symbolizes the bridge between heaven and the human world.",
    "桌上有权杖、圣杯、宝剑、星币。象征四种要素的齐备。": "Wand, cup, sword and coin rest on the table. Symbolizes the four elements all in readiness.",
    "头顶有一个横置的无限符号。象征无穷的力量。": "An infinity symbol hovers above the head. Symbolizes boundless power.",
    "腰间缠绕一条蛇。象征智慧与启发。": "A serpent coils at the waist. Symbolizes wisdom and inspiration.",
    "白色内衫，红色外袍。象征纯净的内在与热情的外在。": "White under-garment, red outer robe. Symbolizes a pure inner self and passionate exterior.",
    "身前有红玫瑰与白百合。象征热情与智慧。": "Red roses and white lilies before him. Symbolizes passion and wisdom.",
    # major-2 女祭司
    "身后一黑一白两根柱子，上刻 B 与 J。象征对立的二元。": "A black and a white pillar stand behind, engraved B and J. Symbolizes the opposing duality.",
    "头戴新月形的头冠。象征女神的印记。": "Wears a crescent-shaped crown. Symbolizes the mark of the goddess.",
    "膝上放着一卷写有 TORA 的卷轴。象征深奥的智慧。": "A scroll inscribed TORA rests on her lap. Symbolizes profound wisdom.",
    "胸前挂一个等臂十字。象征阴阳的平衡。": "An equal-armed cross hangs at the chest. Symbolizes the balance of yin and yang.",
    "脚边有一轮新月。象征直觉。": "A crescent moon lies at her feet. Symbolizes intuition.",
    "身后有绣着石榴与棕榈的帷幕。象征隐藏的奥秘。": "A veil embroidered with pomegranates and palms hangs behind. Symbolizes hidden mysteries.",
    # major-3 皇后
    "头戴十二颗星的冠冕。象征十二星座与一年的周期。": "Wears a crown of twelve stars. Symbolizes the twelve signs and the cycle of the year.",
    "颈戴九颗珍珠。象征九颗行星。": "Nine pearls hang at the neck. Symbolizes the nine planets.",
    "座旁有心形靠枕，上绘金星符号。象征爱与守护。": "A heart-shaped cushion bearing the Venus sign rests beside the seat. Symbolizes love and protection.",
    "手持顶端成球的手杖。象征对世界的掌管。": "Holds a scepter with an orb at the tip. Symbolizes command over the world.",
    "衣袍上绘满石榴。象征丰饶与多产。": "The robe is patterned with pomegranates. Symbolizes fertility and fruitfulness.",
    "前方是成熟的麦田。象征丰收。": "A ripened wheat field lies ahead. Symbolizes harvest.",
    "身后有森林与瀑布。象征生命力。": "Forest and waterfall lie behind. Symbolizes life force.",
    # major-4 皇帝
    "王座两侧刻有羊头。象征白羊座与开创的力量。": "The throne is carved with rams' heads. Symbolizes Aries and pioneering power.",
    "手持顶端成环的权杖。象征生命与权柄。": "Holds a scepter with a ring at the tip. Symbolizes life and authority.",
    "红袍之内身着铠甲，脚蹬铁靴。象征纪律与权威。": "Armor worn beneath the red robe, iron boots on the feet. Symbolizes discipline and authority.",
    "背景是裸露的山岩。象征严峻的处境。": "Bare rock forms the background. Symbolizes a harsh situation.",
    "身着红袍，背景橙色。象征热情与统治。": "Wears a red robe against an orange ground. Symbolizes passion and rule.",
    # major-5 教皇
    "头戴三层冠冕。象征身心灵三个层次。": "Wears a three-tiered crown. Symbolizes the three levels of body, mind and spirit.",
    "右手两指朝天。象征祝福。": "Right hand raises two fingers skyward. Symbolizes blessing.",
    "左手持十字权杖。象征神圣与权力。": "Left hand holds a cross-topped staff. Symbolizes the sacred and authority.",
    "脚前有两把交叉的钥匙。象征开启智慧之门。": "Two crossed keys lie before him. Symbolizes opening the gate of wisdom.",
    "面前有两位信众。象征追随与指引。": "Two followers kneel before him. Symbolizes discipleship and guidance.",
    "身后两根灰柱。象征经验与智慧。": "Two grey pillars stand behind. Symbolizes experience and wisdom.",
    # major-6 恋人
    "一男一女分站两旁，赤身相对。象征纯真与本真。": "A man and a woman stand naked on either side. Symbolizes innocence and authenticity.",
    "上方有天使张开双臂。象征沟通与祝福。": "An angel spreads its arms above. Symbolizes communication and blessing.",
    "女人身后是一棵结果的树。象征欲望与诱惑。": "A fruit-bearing tree stands behind the woman. Symbolizes desire and temptation.",
    "男人身后是一棵缠着蛇的树。象征智慧与引诱。": "A tree entwined with a serpent stands behind the man. Symbolizes wisdom and enticement.",
    "两人之间有一座山。象征阴阳的调和。": "A mountain rises between them. Symbolizes the harmony of yin and yang.",
    # major-7 战车
    "一黑一白两只狮身人面兽。象征相反力量的平衡。": "A black and a white sphinx. Symbolizes the balance of opposing forces.",
    "战车有四根柱子，车棚缀满星星。象征四要素与天时。": "The chariot has four pillars, its canopy studded with stars. Symbolizes the four elements and the heavens.",
    "手持权杖而无缰绳。象征以意志掌控。": "Holds a wand yet no reins. Symbolizes control through will.",
    "头戴八角星冠与桂冠。象征统治与胜利。": "Wears an eight-pointed star crown and laurel. Symbolizes dominion and victory.",
    "胸前有一方徽章。象征意志的力量。": "A square emblem rests on the chest. Symbolizes the power of will.",
    "背景是城墙。象征身后的物质世界。": "A city wall forms the background. Symbolizes the material world left behind.",
    # major-8 力量
    "女子轻柔地合上狮子的嘴。象征以柔克刚。": "The woman gently closes the lion's jaws. Symbolizes overcoming force with gentleness.",
    "头顶有无限符号。象征无穷的力量。": "An infinity symbol hovers above the head. Symbolizes boundless strength.",
    "头戴与腰间各有花环。象征柔和与连接。": "Garlands circle the head and waist. Symbolizes gentleness and connection.",
    "狮子身体微倾，尾巴下垂。象征驯服。": "The lion leans slightly, tail lowered. Symbolizes taming.",
    "身着素色长袍。象征纯净。": "Wears a plain robe. Symbolizes purity.",
    "背景开阔明亮。象征光明。": "The background is open and bright. Symbolizes light.",
    # major-9 隐士
    "手中提一盏灯，内有一颗六角星。象征内在的真理之光。": "Holds a lantern with a six-pointed star inside. Symbolizes the inner light of truth.",
    "左手拄一根长杖。象征指引。": "Left hand leans on a long staff. Symbolizes guidance.",
    "身着灰色斗篷。象征内省与隐退。": "Wears a grey cloak. Symbolizes introspection and retreat.",
    "脚下是雪地，背景蓝天。象征高处与孤独。": "Snowy ground below, blue sky behind. Symbolizes height and solitude.",
    "俯首沉思。象征内省。": "Head bowed in contemplation. Symbolizes introspection.",
    # major-10 命运之轮
    "轮盘由三层圆构成。象征创造的层次。": "The wheel is made of three concentric circles. Symbolizes the layers of creation.",
    "外圈有 TARO 四个字母。象征不同的读解。": "The letters T-A-R-O circle the rim. Symbolizes different readings.",
    "轮顶蹲着持剑的斯芬克斯。象征不变的智慧。": "A sphinx with a sword crouches atop the wheel. Symbolizes unchanging wisdom.",
    "蛇下沉，胡狼上升。象征循环的升降。": "A serpent descends as a jackal rises. Symbolizes the cyclical rise and fall.",
    "轮盘放射出八道直线。象征能量的流动。": "Eight spokes radiate from the wheel. Symbolizes the flow of energy.",
    # major-11 正义
    "左手持天平。象征公正与权衡。": "Left hand holds the scales. Symbolizes fairness and weighing.",
    "右手高举直剑。象征决心与判断。": "Right hand raises a straight sword. Symbolizes resolve and judgment.",
    "身着红袍，披绿色披肩。象征热情与冷静。": "Wears a red robe and green mantle. Symbolizes passion and calm.",
    "披肩以方扣固定。象征四要素的调和。": "The mantle is fastened with a square clasp. Symbolizes the harmony of the four elements.",
    "头戴金冠，坐于石凳。象征公道的分量。": "Wears a gold crown, seated on a stone bench. Symbolizes the weight of justice.",
    "身后垂着紫色帷幕。象征隐藏的智慧。": "A purple veil hangs behind. Symbolizes hidden wisdom.",
    # major-12 倒吊人
    "头朝下，一腿系于树上。象征以不同视角看待。": "Hangs head-down, one leg bound to the tree. Symbolizes seeing from a different angle.",
    "两腿成十字，两臂成三角。象征转化。": "The legs form a cross, the arms a triangle. Symbolizes transformation.",
    "神情平静，头有光环。象征放下与觉悟。": "Serene expression, a halo about the head. Symbolizes letting go and awakening.",
    "身着蓝衣红裤。象征身与心。": "Wears a blue shirt and red trousers. Symbolizes body and mind.",
    "悬挂于活树之上。象征牺牲与新生。": "Hangs from a living tree. Symbolizes sacrifice and rebirth.",
    "双脚离地。象征悬而未决。": "Both feet off the ground. Symbolizes being suspended and unresolved.",
    # major-13 死神
    "骷髅骑着白马。象征死亡。": "A skeleton rides a white horse. Symbolizes death.",
    "黑旗上绣白玫瑰。象征结束中的新生。": "A black flag bears a white rose. Symbolizes new life within an ending.",
    "国王、主教、女人、孩子各现反应。象征面对死亡的众生相。": "King, bishop, woman and child each react. Symbolizes the faces of all before death.",
    "主教的权杖落地。象征世俗权力的失效。": "The bishop's staff falls to the ground. Symbolizes the failure of worldly power.",
    "两塔之间太阳升起。象征新的开始。": "The sun rises between two towers. Symbolizes a new beginning.",
    # major-14 节制
    "双手各持一杯，水在一杯间流动。象征调和。": "Holds a cup in each hand, water flowing between them. Symbolizes tempering.",
    "胸前方框内套三角。象征物质与精神的结合。": "A triangle within a square rests at the chest. Symbolizes the union of matter and spirit.",
    "一脚在水里，一脚在岸上。象征潜意识与显意识。": "One foot in the water, one on the shore. Symbolizes the subconscious and conscious.",
    "远处有小径通向两山之间。象征漫长的旅程。": "A path leads between two mountains in the distance. Symbolizes the long journey.",
    "山顶闪耀金光。象征终极的目标。": "Golden light shines on the peaks. Symbolizes the ultimate goal.",
    # major-15 恶魔
    "额头刻有倒置的五芒星。象征物质的颠倒。": "An inverted pentagram is engraved on the brow. Symbolizes the inversion of matter.",
    "右手向上做出手势。象征与祝福相对的力量。": "The right hand makes an upward sign. Symbolizes a force opposed to blessing.",
    "左手持朝下的火炬。象征被引向低处的欲望。": "The left hand holds a downward torch. Symbolizes desire drawn toward the low.",
    "生有羊角、蝙蝠翼、驴耳。象征本能与固执。": "Bears horns, bat wings and ass's ears. Symbolizes instinct and stubbornness.",
    "两人颈上锁链松散。象征可挣脱的束缚。": "Loose chains hang from the two figures' necks. Symbolizes bonds that can be broken.",
    "两人身后各有一条尾巴。象征显露的兽性。": "Each of the two figures has a tail behind. Symbolizes revealed bestial nature.",
    "背景全黑。象征精神的黑暗。": "The background is pitch black. Symbolizes the darkness of the spirit.",
    # major-16 高塔
    "一道闪电击中塔顶。象征突来的剧变。": "A lightning bolt strikes the tower top. Symbolizes sudden upheaval.",
    "王冠从塔顶坠落。象征权威的崩塌。": "A crown falls from the tower top. Symbolizes the collapse of authority.",
    "两人头朝下坠落。象征失控。": "Two figures fall head-down. Symbolizes loss of control.",
    "雷旁有二十二点火花。象征二十二张大牌。": "Twenty-two sparks fly beside the lightning. Symbolizes the twenty-two Major Arcana.",
    "灰石垒成的高塔。象征物质的建构。": "A tall tower of grey stone. Symbolizes the construction of matter.",
    "背景全黑。象征黑暗的时期。": "The background is pitch black. Symbolizes a dark period.",
    # major-17 星星
    "女子单膝跪地，一脚踏水。象征坦荡与疗愈。": "The woman kneels on one knee, one foot in the water. Symbolizes openness and healing.",
    "双手各持一壶倒水。象征给予与滋养。": "Pours from a vessel in each hand. Symbolizes giving and nourishing.",
    "浇地的水分成五股。象征五种感官。": "The poured water divides into five streams. Symbolizes the five senses.",
    "天上一颗大星七颗小星。象征希望与指引。": "One large and seven small stars in the sky. Symbolizes hope and guidance.",
    "树上有只朱鹭。象征智慧。": "An ibis perches on a branch. Symbolizes wisdom.",
    "背景是夜空。象征黑暗中仍有希望。": "A night sky forms the background. Symbolizes hope even in darkness.",
    # major-18 月亮
    "龙虾从水中爬出。象征深层的情绪。": "A crawfish climbs from the water. Symbolizes deep emotion.",
    "一狗一狼对月嚎叫。象征驯化与未驯化的本能。": "A dog and a wolf howl at the moon. Symbolizes the tamed and untamed instinct.",
    "远处两座塔，中间一条小径。象征未知的出口。": "Two towers with a path between them in the distance. Symbolizes the unknown way out.",
    "新月、满月与中间的慈悲面。象征渐进的阶段。": "A crescent, a full moon and a face between. Symbolizes progressive stages.",
    "月亮下方滴落露珠。象征思想的渗入。": "Dewdrops fall beneath the moon. Symbolizes the seeping in of thought.",
    "水面平静。象征深藏的秘密。": "The water is still. Symbolizes deeply hidden secrets.",
    # major-19 太阳
    "孩童骑白马，未握缰绳。象征纯真与自由。": "A child rides a white horse, holding no reins. Symbolizes innocence and freedom.",
    "身后四朵向日葵。象征四要素。": "Four sunflowers bloom behind. Symbolizes the four elements.",
    "头戴花环，插红羽毛。象征生命与重生。": "Wears a garland with a red feather. Symbolizes life and rebirth.",
    "举红旗，跃出灰色围墙。象征离开人工的束缚。": "Raises a red banner, leaping over a grey wall. Symbolizes leaving artificial bonds.",
    "天上一轮大太阳。象征生命之源。": "A great sun fills the sky. Symbolizes the source of life.",
    # major-20 审判
    "天使吹号，号口有七条线。象征召唤。": "An angel blows a trumpet with seven lines at its mouth. Symbolizes a summons.",
    "号角上系红十字旗。象征业力的平衡。": "A red-cross flag hangs from the trumpet. Symbolizes the balance of karma.",
    "海上漂浮载人的棺木。象征旧模式的终结。": "Coffins bearing figures float on the sea. Symbolizes the end of old patterns.",
    "男女与孩子从棺中起身。象征重生。": "Man, woman and child rise from the coffins. Symbolizes rebirth.",
    "远处有雪山。象征抽象的顶峰。": "Snowy mountains lie in the distance. Symbolizes an abstract summit.",
    "人们张开双臂。象征接纳。": "The figures open their arms. Symbolizes acceptance.",
    # major-21 世界
    "椭圆花环环绕舞者。象征圆满。": "An oval laurel wreath encircles the dancer. Symbolizes wholeness.",
    "舞者于环中起舞。象征完成与自由。": "The dancer dances within the wreath. Symbolizes completion and freedom.",
    "双手各持一根权杖。象征进化与退化。": "Holds a wand in each hand. Symbolizes evolution and regression.",
    "紫色丝巾缠绕身上。象征神性。": "A purple scarf winds about the body. Symbolizes divinity.",
    "四角有天使、鹰、牛、狮。象征四方守护。": "Angel, eagle, ox and lion in the four corners. Symbolizes guardianship of the four quarters.",
    # wands-1
    "云中伸出一只手握住权杖。象征来自上天的赐予。": "A hand reaches from a cloud to grasp a wand. Symbolizes a gift from above.",
    "权杖上长满绿叶。象征生命力。": "Green leaves sprout from the wand. Symbolizes life force.",
    "八片叶子飘落。象征成长与释放。": "Eight leaves drift down. Symbolizes growth and release.",
    "远处有一座城堡。象征未来的目标。": "A castle stands in the distance. Symbolizes a future goal.",
    # wands-2
    "右手托着一颗球体。象征对全局的把握。": "The right hand holds a globe. Symbolizes grasp of the whole.",
    "左手扶着立在墙上的权杖。象征尚未行动的权力。": "The left hand rests on a wand propped against the wall. Symbolizes power not yet acted upon.",
    "站在城墙上。象征居高临下的视野。": "Stands on the battlements. Symbolizes a commanding view from on high.",
    "望向远方的领地与海洋。象征规划与展望。": "Gazes over the land and sea beyond. Symbolizes planning and outlook.",
    # wands-3
    "人物背对观者望向大海。象征向前看的决心。": "The figure stands with back to the viewer, facing the sea. Symbolizes determination to look ahead.",
    "海面上有船驶过。象征已启程的事业。": "Ships sail across the sea. Symbolizes an enterprise already underway.",
    "三根权杖立于身旁。象征稳固的基础。": "Three wands stand beside him. Symbolizes a firm foundation.",
    "站在高地上。象征开阔的视野。": "Stands on high ground. Symbolizes a broad view.",
    # wands-4
    "四根权杖之间挂着花环。象征胜利与庆祝。": "A garland hangs between four wands. Symbolizes victory and celebration.",
    "两人举着花束舞蹈。象征欢庆。": "Two figures dance, raising bouquets. Symbolizes festivity.",
    "远处有庆祝的人群。象征群体的喜悦。": "A celebrating crowd gathers in the distance. Symbolizes collective joy.",
    "四根权杖稳稳立着。象征稳固。": "Four wands stand firmly planted. Symbolizes stability.",
    # wands-5
    "五根权杖交错挥舞。象征冲突与竞争。": "Five wands clash and swing. Symbolizes conflict and competition.",
    "五个青年各执一杖。象征多方的争执。": "Five youths each hold a wand. Symbolizes many-sided contention.",
    "争斗激烈却无人受伤。象征非致命的磨合。": "The struggle is fierce yet no one is hurt. Symbolizes non-fatal friction.",
    "在一片空地上。象征公开的较量。": "On open ground. Symbolizes an open contest.",
    # wands-6
    "头戴桂冠，杖上也系着花环。象征胜利。": "Wears a laurel crown, a garland tied to the wand too. Symbolizes victory.",
    "骑白马凯旋。象征力量与纯洁。": "Rides a white horse in triumph. Symbolizes strength and purity.",
    "两旁有人执杖随行。象征认可与追随。": "Attendants walk beside carrying wands. Symbolizes recognition and following.",
    "身披绿色披风。象征新生的荣耀。": "Wears a green mantle. Symbolizes new-born glory.",
    # wands-7
    "站在高坡之上。象征有利的位置。": "Stands on a high slope. Symbolizes an advantageous position.",
    "以一杖迎击六杖。象征以一敌众。": "Meets six wands with one. Symbolizes standing against the many.",
    "两只鞋穿得不同。象征仓促应战。": "Wears mismatched shoes. Symbolizes a hasty stand.",
    "神情坚定。象征坚持与警惕。": "Firm expression. Symbolizes persistence and vigilance.",
    # wands-8
    "八根权杖在空中平行飞过。象征迅速。": "Eight wands fly parallel through the air. Symbolizes swiftness.",
    "杖尖向下，即将落地。象征目标的临近。": "Tips point downward, about to land. Symbolizes the approaching goal.",
    "权杖朝同一方向。象征一致的行动。": "The wands all point one way. Symbolizes unified action.",
    "下方是田野与矮房。象征无阻碍。": "Fields and low houses below. Symbolizes a clear path.",
    # wands-9
    "头上缠着绷带。象征受过伤。": "A bandage wraps the head. Symbolizes having been wounded.",
    "倚靠着一根权杖。象征支撑。": "Leans on a wand. Symbolizes support.",
    "身后立着八根权杖。象征过往的防线。": "Eight wands stand behind. Symbolizes past defenses.",
    "警惕地望向一侧。象征戒备。": "Glances warily to one side. Symbolizes vigilance.",
    # wands-10
    "抱着十根权杖。象征沉重的负担。": "Carries ten wands. Symbolizes a heavy burden.",
    "权杖遮住了视线。象征负荷遮蔽方向。": "The wands block the view. Symbolizes a burden obscuring the way.",
    "远处有房屋。象征临近的目标。": "Houses stand in the distance. Symbolizes the nearing goal.",
    "独自背负。象征独自承担。": "Bears it alone. Symbolizes bearing it alone.",
    # wands-p
    "双手握着权杖，注视杖顶。象征探索。": "Holds the wand in both hands, gazing at its tip. Symbolizes exploration.",
    "站姿略显失衡。象征尚未成熟。": "Stands slightly off-balance. Symbolizes not yet matured.",
    "背景是荒漠与沙丘。象征荒芜中的探索。": "Desert and dunes form the background. Symbolizes exploration in the barren.",
    "衣袍绣着火蜥蜴。象征火元素的特质。": "The robe is embroidered with salamanders. Symbolizes the nature of fire.",
    # wands-n
    "马前蹄扬起。象征冲劲。": "The horse rears, forelegs raised. Symbolizes momentum.",
    "高举权杖。象征宣告与行动。": "Raises a wand high. Symbolizes proclamation and action.",
    "头盔上有红缨飘动。象征热情。": "A red plume streams from the helm. Symbolizes passion.",
    "背景是荒原。象征无畏的前行。": "Wasteland forms the background. Symbolizes fearless advance.",
    # wands-q
    "手持一朵向日葵。象征光明与欢乐。": "Holds a sunflower. Symbolizes light and joy.",
    "另一手握着权杖。象征力量。": "The other hand holds a wand. Symbolizes strength.",
    "脚边有一只黑猫。象征直觉。": "A black cat sits at her feet. Symbolizes intuition.",
    "宝座扶手上雕着狮子。象征掌控。": "Lions are carved on the throne's arms. Symbolizes mastery.",
    "正面端坐。象征自信。": "Seated facing forward. Symbolizes confidence.",
    # wands-k
    "身躯微侧而坐。象征随时行动。": "Seated with the body slightly turned. Symbolizes readiness to act.",
    "手持长权杖。象征权力。": "Holds a long wand. Symbolizes power.",
    "衣袍饰有狮子与蜥蜴。象征火象性格。": "The robe bears lions and salamanders. Symbolizes a fiery nature.",
    "脚边有一只蜥蜴。象征成熟。": "A lizard sits at his feet. Symbolizes maturity.",
    "身着长袍不着甲。象征从容的权威。": "Wears a robe and no armor. Symbolizes composed authority.",
    # cups-1
    "云中伸出一只手托着圣杯。象征来自上天的馈赠。": "A hand reaches from a cloud to hold a cup. Symbolizes a gift from above.",
    "杯中有五道水流涌出。象征五种感官。": "Five streams of water pour from the cup. Symbolizes the five senses.",
    "白鸽衔着圣饼飞向杯中。象征灵魂的降临。": "A white dove flies toward the cup bearing a wafer. Symbolizes the descent of spirit.",
    "池中有睡莲。象征深广的情感。": "Water lilies float in a pool. Symbolizes deep and broad feeling.",
    # cups-2
    "两人相对各持一杯。象征平等的交换。": "Two figures face each other, each holding a cup. Symbolizes equal exchange.",
    "两人之间有双蛇缠绕的杖。象征治疗与沟通。": "A caduceus stands between them. Symbolizes healing and communication.",
    "杖顶有狮子头与翅膀。象征沟通与圣灵。": "A lion's head and wings crown the staff. Symbolizes communication and spirit.",
    "两人相距不远。象征亲近。": "The two stand close. Symbolizes intimacy.",
    "远处有城镇。象征现实世界。": "A town lies in the distance. Symbolizes the everyday world.",
    # cups-3
    "三人高举圣杯相碰。象征欢庆。": "Three figures raise their cups in a toast. Symbolizes celebration.",
    "三人围成一圈。象征平等。": "The three form a circle. Symbolizes equality.",
    "地上有葡萄与南瓜。象征丰收。": "Grapes and pumpkins lie on the ground. Symbolizes harvest.",
    "三人起舞。象征喜悦。": "The three dance. Symbolizes joy.",
    # cups-4
    "面前摆着三只杯子。象征已有之物。": "Three cups stand before him. Symbolizes what is already there.",
    "云中伸出一只手递来第四杯。象征新的机会。": "A hand reaches from a cloud offering a fourth cup. Symbolizes a new opportunity.",
    "双臂抱胸而坐。象征拒绝。": "Sits with arms crossed. Symbolizes refusal.",
    "坐在树下。象征倦怠。": "Sits under a tree. Symbolizes weariness.",
    # cups-5
    "三只杯子倾倒。象征失去。": "Three cups are overturned. Symbolizes loss.",
    "身后还有两只立着的杯子。象征未失去的部分。": "Two cups still stand behind. Symbolizes what is not lost.",
    "身披黑色披风。象征哀伤。": "Wears a black cloak. Symbolizes grief.",
    "河上有桥通往远方的房子。象征出路。": "A bridge crosses a river toward a house beyond. Symbolizes a way out.",
    # cups-6
    "男孩向女孩递出杯子。象征馈赠。": "A boy offers a cup to a girl. Symbolizes giving.",
    "六个杯中插着白花。象征回忆。": "White flowers fill six cups. Symbolizes memory.",
    "背景是庭院。象征安稳。": "A courtyard forms the background. Symbolizes security.",
    "背景是鲜黄色。象征快乐。": "The background is bright yellow. Symbolizes happiness.",
    # cups-7
    "七只杯子浮于云中。象征幻想。": "Seven cups float in the clouds. Symbolizes fantasy.",
    "杯中有城堡与珠宝。象征身份与财富。": "A castle and jewels in the cups. Symbolizes status and wealth.",
    "杯中有桂冠与龙。象征名声与力量。": "A laurel and a dragon in the cups. Symbolizes fame and power.",
    "杯中有蛇与人头。象征诱惑与阴暗。": "A serpent and a human head in the cups. Symbolizes temptation and shadow.",
    "中间一只杯子发光。象征最深的渴望。": "One cup in the middle glows. Symbolizes the deepest desire.",
    # cups-8
    "八只杯子排成两排，留有一处缺口。象征不满足。": "Eight cups in two rows, one gap left. Symbolizes dissatisfaction.",
    "背景是月夜。象征离开。": "A moonlit night forms the background. Symbolizes departure.",
    "人物背对杯子离去。象征舍弃。": "The figure turns away from the cups. Symbolizes letting go.",
    "远处有山与一道缝隙。象征狭窄的出路。": "A mountain and a narrow gap lie beyond. Symbolizes a narrow way out.",
    # cups-9
    "男子抱臂后靠而坐。象征满足。": "The man sits back with arms crossed. Symbolizes contentment.",
    "身后排着九只杯子。象征拥有的成果。": "Nine cups stand behind. Symbolizes achievements owned.",
    "神情得意。象征成就感。": "A pleased expression. Symbolizes a sense of accomplishment.",
    "头戴红帽身着白衣。象征体面。": "Wears a red hat and white robe. Symbolizes respectability.",
    # cups-10
    "十只杯子排成一道彩虹。象征圆满。": "Ten cups form a rainbow. Symbolizes fulfillment.",
    "一男一女举起手臂。象征共同的家。": "A man and a woman raise their arms. Symbolizes a shared home.",
    "两个孩子起舞。象征纯真的喜悦。": "Two children dance. Symbolizes innocent joy.",
    "远处有房屋与河流。象征安稳的生活。": "A house and river lie beyond. Symbolizes a settled life.",
    # cups-p
    "杯中探出一条鱼。象征想象力。": "A fish peeks from the cup. Symbolizes imagination.",
    "单手托着杯子。象征尚未成熟。": "Holds the cup in one hand. Symbolizes not yet matured.",
    "背景是海浪。象征情感。": "Sea waves form the background. Symbolizes emotion.",
    "站姿轻松，面带微笑。象征友善。": "Relaxed stance, smiling. Symbolizes friendliness.",
    # cups-n
    "白马缓步前行。象征从容。": "The white horse moves at a slow pace. Symbolizes composure.",
    "平举着圣杯。象征献礼。": "Bears the cup level before him. Symbolizes an offering.",
    "衣上绣着红鱼。象征想象力与热忱。": "The robe is embroidered with red fish. Symbolizes imagination and zeal.",
    "头盔与鞋上有翅膀图案。象征想象力。": "Wings adorn the helmet and shoes. Symbolizes imagination.",
    # cups-q
    "双手捧着杯子，低头注视。象征内省。": "Holds the cup in both hands, gazing down. Symbolizes introspection.",
    "杯子带盖。象征内敛。": "The cup has a lid. Symbolizes reserve.",
    "宝座前是海面。象征情感的深沉。": "The sea lies before the throne. Symbolizes the depth of feeling.",
    "低垂着眼。象征共情。": "Eyes lowered. Symbolizes empathy.",
    # cups-k
    "宝座浮于海面。象征驾驭情感。": "The throne floats on the sea. Symbolizes mastery of emotion.",
    "一手持杖一手持杯。象征权力与感受。": "Holds a wand in one hand, a cup in the other. Symbolizes power and feeling.",
    "颈上挂着鱼形坠。象征属于水元素。": "A fish pendant hangs at the neck. Symbolizes belonging to water.",
    "衣袍上满是水纹。象征情感的深厚。": "The robe is covered in wave patterns. Symbolizes the depth of feeling.",
    # swords-1
    "云中伸出一只手握住宝剑。象征来自上天的力量。": "A hand reaches from a cloud to grasp a sword. Symbolizes strength from above.",
    "剑尖挑着一顶王冠，两侧垂下桂叶。象征真理高于权力。": "The sword tip lifts a crown, laurel leaves hanging down. Symbolizes truth above power.",
    "剑身笔直向上。象征公正。": "The blade points straight up. Symbolizes fairness.",
    "远处有尖山，天空灰白。象征清明。": "Peaked mountains in the distance, a pale grey sky. Symbolizes clarity.",
    # swords-2
    "女子双眼蒙布。象征回避真相。": "The woman's eyes are blindfolded. Symbolizes avoiding the truth.",
    "双手各持一剑，胸前交叉。象征对峙与平衡。": "Holds a sword in each hand, crossed at the chest. Symbolizes stalemate and balance.",
    "身后是礁石与海水。象征被回避的情绪。": "Rocks and sea lie behind. Symbolizes avoided emotion.",
    "天上有一弯新月。象征夜间的不明。": "A crescent moon hangs in the sky. Symbolizes the obscurity of night.",
    # swords-3
    "三把剑穿过一颗心。象征明确而直接的伤害。": "Three swords pierce a heart. Symbolizes clear, direct hurt.",
    "天空阴沉，云雨密布。象征悲伤。": "A gloomy sky thick with cloud and rain. Symbolizes sorrow.",
    "画面中央一颗红心。象征情感的核心。": "A red heart at the center. Symbolizes the core of feeling.",
    "画面中没有人。象征伤痛的无从归咎。": "No one is present. Symbolizes hurt with no one to blame.",
    # swords-4
    "双手合于胸前平躺。象征休息。": "Lies still, hands folded at the chest. Symbolizes rest.",
    "墙上挂着三把剑。象征暂置的问题。": "Three swords hang on the wall. Symbolizes set-aside problems.",
    "身旁放着一把剑。象征保留的警觉。": "One sword rests beside him. Symbolizes kept alertness.",
    "上方有彩绘玻璃窗。象征希望之光。": "A stained-glass window glows above. Symbolizes light of hope.",
    # swords-5
    "一人持两剑，神情得意。象征表面的胜利。": "One figure holds two swords, looking pleased. Symbolizes a hollow victory.",
    "两人垂头离去。象征失败者。": "Two figures leave with heads bowed. Symbolizes the defeated.",
    "地上散落两把剑。象征代价。": "Two swords lie scattered on the ground. Symbolizes the cost.",
    "天空布满灰云。象征紧张。": "Grey clouds fill the sky. Symbolizes tension.",
    # swords-6
    "船上插着六把剑。象征带着伤痛前行。": "Six swords stand in the boat. Symbolizes moving on with hurt.",
    "船夫撑船。象征渡引。": "A boatman poles the boat. Symbolizes passage.",
    "近处水波，远处平静。象征从动荡到平静。": "Rippled water near, calm beyond. Symbolizes from turmoil to calm.",
    "披着披风的人低头而坐。象征疗伤。": "A cloaked figure sits with head bowed. Symbolizes healing.",
    # swords-7
    "怀里抱着五把剑。象征所得。": "Carries five swords in the arms. Symbolizes what is gained.",
    "回头张望。象征不安。": "Looks back over the shoulder. Symbolizes unease.",
    "营地留下两把剑。象征未取之物。": "Two swords are left at the camp. Symbolizes what is left behind.",
    "踮脚潜行。象征隐秘。": "Sneaks on tiptoe. Symbolizes stealth.",
    # swords-8
    "双眼蒙布，身上缠绳但松散。象征自我束缚。": "Blindfolded, loosely bound with rope. Symbolizes self-imposed bondage.",
    "八把剑插在两侧。象征围困。": "Eight swords are planted on both sides. Symbolizes being hemmed in.",
    "脚下是泥泞的水洼。象征困境。": "A muddy pool lies underfoot. Symbolizes a predicament.",
    "远处有城堡。象征看似遥远的出路。": "A castle stands in the distance. Symbolizes a seemingly distant way out.",
    # swords-9
    "坐起双手捂脸。象征痛苦。": "Sits up, hands over the face. Symbolizes anguish.",
    "墙上横排着九把剑。象征内心的焦虑。": "Nine swords hang in a row on the wall. Symbolizes inner anxiety.",
    "被褥上有玫瑰与星座图案。象征安慰。": "The bedcover bears roses and constellations. Symbolizes comfort.",
    "背景全黑。象征深夜的恐惧。": "The background is black. Symbolizes the fear of deep night.",
    # swords-10
    "十把剑插在背上。象征彻底的失败。": "Ten swords pierce the back. Symbolizes utter defeat.",
    "面朝下趴着。象征终局。": "Lies face down. Symbolizes the end.",
    "地平线透出金光。象征黎明将至。": "Golden light breaks at the horizon. Symbolizes approaching dawn.",
    "手指摊开。象征放下。": "Fingers lie open. Symbolizes letting go.",
    # swords-p
    "双手高举宝剑。象征思想的锋芒。": "Raises a sword high in both hands. Symbolizes the edge of thought.",
    "回头张望。象征警觉。": "Looks back. Symbolizes alertness.",
    "衣发随风飘扬。象征思维活跃。": "Clothes and hair stream in the wind. Symbolizes an active mind.",
    "天上有云与飞鸟。象征讯息。": "Clouds and birds cross the sky. Symbolizes messages.",
    # swords-n
    "举剑前冲。象征果决。": "Charges forward, sword raised. Symbolizes decisiveness.",
    "马四蹄腾空。象征迅疾。": "The horse gallops, all four hooves off the ground. Symbolizes speed.",
    "背景的树被风吹斜。象征风暴。": "Trees in the background bend in the wind. Symbolizes a storm.",
    "头盔面甲敞开。象征无畏。": "The helmet's visor is open. Symbolizes fearlessness.",
    # swords-q
    "右手高举直立的剑。象征清明。": "Raises an upright sword in the right hand. Symbolizes clarity.",
    "左手掌心向外伸出。象征开放。": "The left hand extends palm outward. Symbolizes openness.",
    "侧脸面向一方。象征冷静。": "Turns in profile. Symbolizes composure.",
    "宝座上刻着蝴蝶。象征风元素。": "A butterfly is carved on the throne. Symbolizes the air element.",
    # swords-k
    "正坐，剑身略斜。象征公正而不失弹性。": "Sits upright, sword slightly tilted. Symbolizes fairness without rigidity.",
    "目光直视前方。象征判断。": "Gazes straight ahead. Symbolizes judgment.",
    "衣袍绣着云与蝶。象征智慧。": "The robe bears clouds and butterflies. Symbolizes wisdom.",
    "天空有鸟飞过。象征思想的传播。": "Birds cross the sky. Symbolizes the spread of thought.",
    # pent-1
    "云中伸出一只手托着星币。象征来自上天的馈赠。": "A hand reaches from a cloud to hold a coin. Symbolizes a gift from above.",
    "绿色拱门通向花园。象征入口。": "A green arch opens to a garden. Symbolizes an entrance.",
    "小径旁开满白花。象征纯净。": "White flowers bloom along the path. Symbolizes purity.",
    "币上刻着五芒星。象征物质的价值。": "A pentagram is engraved on the coin. Symbolizes material worth.",
    # pent-2
    "手中各持一枚星币。象征权衡。": "Holds a coin in each hand. Symbolizes weighing.",
    "两枚币由丝带连成横 8 形。象征循环与平衡。": "A ribbon links the two coins in a figure eight. Symbolizes cycle and balance.",
    "背景有船在浪上。象征外界的变动。": "A ship rides the waves behind. Symbolizes external change.",
    "单脚站立，姿态灵活。象征弹性。": "Stands on one foot, posture supple. Symbolizes flexibility.",
    # pent-3
    "一人手持图纸。象征计划。": "One figure holds a plan. Symbolizes planning.",
    "工匠站在脚手架上雕刻。象征建造。": "A craftsman carves on scaffolding. Symbolizes building.",
    "三人共同工作。象征协作。": "Three figures work together. Symbolizes collaboration.",
    "拱门尚未完工。象征进行中的事业。": "The arch is unfinished. Symbolizes work in progress.",
    # pent-4
    "双臂环抱一枚星币。象征占有。": "Arms clasp a coin at the chest. Symbolizes possession.",
    "头顶有一枚星币。象征地位的守护。": "A coin sits above the head. Symbolizes guarding one's standing.",
    "脚下踩着两枚星币。象征牢牢掌控。": "Two coins underfoot. Symbolizes a firm grip.",
    "背景是城市。象征身后的财富。": "A city forms the background. Symbolizes wealth behind.",
    # pent-5
    "两人走在雪地中。象征困境。": "Two figures walk in the snow. Symbolizes hardship.",
    "旁边有教堂彩窗。象征近在咫尺的援助。": "A church window glows nearby. Symbolizes help within reach.",
    "两人拄拐而行。象征困顿。": "The two walk on crutches. Symbolizes distress.",
    "身裹披风。象征贫乏。": "Wrapped in cloaks. Symbolizes poverty.",
    # pent-6
    "一手持天平。象征公平。": "One hand holds scales. Symbolizes fairness.",
    "两人跪地接受施舍。象征受助者。": "Two figures kneel to receive alms. Symbolizes the helped.",
    "另一手在施舍。象征给予。": "The other hand gives. Symbolizes giving.",
    "六枚星币排列空中。象征流动的财富。": "Six coins are arranged in the air. Symbolizes flowing wealth.",
    # pent-7
    "拄着锄头停歇。象征暂停。": "Rests on a hoe. Symbolizes a pause.",
    "藤上结着七枚星币。象征未收的成果。": "Seven coins hang on the vine. Symbolizes unharvested results.",
    "凝视着藤上的星币。象征评估。": "Gazes at the coins on the vine. Symbolizes assessment.",
    "藤叶茂盛。象征成长。": "The vine leaves are lush. Symbolizes growth.",
    # pent-8
    "专注地雕凿星币。象征勤勉。": "Carves a coin with focus. Symbolizes diligence.",
    "墙上挂着六枚成品。象征成果。": "Six finished coins hang on the wall. Symbolizes results.",
    "坐在矮凳上。象征踏实。": "Sits on a low stool. Symbolizes groundedness.",
    "远处有城镇。象征工作与社会的连接。": "A town lies in the distance. Symbolizes work's link to society.",
    # pent-9
    "戴着手套的手上停着一只鸟。象征驯服。": "A bird perches on a gloved hand. Symbolizes taming.",
    "身旁葡萄藤与九枚星币。象征丰收。": "Grapevines and nine coins nearby. Symbolizes harvest.",
    "独自立于园中。象征独立。": "Stands alone in the garden. Symbolizes independence.",
    "身着华丽长袍。象征富足。": "Wears a sumptuous robe. Symbolizes affluence.",
    # pent-10
    "一家人立于拱门之下。象征门第。": "A family stands beneath an arch. Symbolizes lineage.",
    "老人坐于一旁，狗相伴。象征传承。": "An old man sits nearby, a dog at his side. Symbolizes inheritance.",
    "十枚星币按生命之树排列。象征秩序。": "Ten coins are arranged like the Tree of Life. Symbolizes order.",
    "孩子依偎在旁。象征后代。": "A child nestles close. Symbolizes posterity.",
    # pent-p
    "双手托着星币注视。象征学习。": "Holds a coin in both hands, studying it. Symbolizes learning.",
    "站姿稳健。象征踏实。": "Steady stance. Symbolizes groundedness.",
    "远处有耕作的田地。象征现实。": "Tilled fields lie in the distance. Symbolizes reality.",
    "背景是田野与山。象征成长。": "Fields and mountains form the background. Symbolizes growth.",
    # pent-n
    "黑马静立不动。象征稳重。": "The black horse stands motionless. Symbolizes steadiness.",
    "手托星币端详。象征谨慎。": "Holds a coin up to study it. Symbolizes prudence.",
    "身着厚重铠甲。象征可靠。": "Wears heavy armor. Symbolizes reliability.",
    "背景是耕过的田地。象征勤恳。": "A ploughed field forms the background. Symbolizes diligence.",
    # pent-q
    "膝上放着星币，双手扶着。象征守护。": "A coin rests on her lap, hands resting upon it. Symbolizes guardianship.",
    "头戴金冠，四周藤蔓开花。象征尊贵。": "Wears a gold crown, vines blossoming around. Symbolizes nobility.",
    "脚边有一只兔子。象征丰饶。": "A rabbit sits at her feet. Symbolizes fertility.",
    "身处花园之中。象征滋养。": "Amid a garden. Symbolizes nurturing.",
    # pent-k
    "手中托着星币。象征财富。": "Holds a coin in the hand. Symbolizes wealth.",
    "衣袍上满是葡萄藤。象征丰收。": "The robe is covered in grapevines. Symbolizes harvest.",
    "宝座上刻着牛头。象征产业。": "An ox-head is carved on the throne. Symbolizes industry.",
    "身后有城堡。象征稳固的成就。": "A castle stands behind. Symbolizes solid achievement.",
}

def main():
    with io.open(PATH, encoding='utf-8') as f:
        js = f.read()
    # 备份
    bak = PATH + '.before_symen'
    if not os.path.exists(bak):
        shutil.copyfile(PATH, bak)
        print('backup ->', bak)

    # 逐张处理：定位每张牌的 sym 数组，注入 symEn
    # 用中文 sym 原文定位，逐条翻译
    # 方法：正则匹配每张牌对象中 sym:[...] 数组，读取其中的每条中文，生成 symEn
    entries = re.findall(r'sym:\[(.*?)\]\s*,\s*up:', js, flags=re.S)
    print('found sym blocks:', len(entries))

    # 由于 sym 数组内元素以 "xxx｜yyy" 形式，用正则逐条抓取
    def translate_block(block):
        items = re.findall(r'"([^"]*?｜[^"]*?)"', block)
        out = []
        missing = []
        for it in items:
            if '｜' not in it:
                out.append(it)
                continue
            name, desc = it.split('｜', 1)
            en_name = EN_NAME.get(name)
            en_desc = EN_FULL.get(desc)
            if en_name and en_desc:
                out.append(en_name + '｜' + en_desc)
            else:
                out.append('' if False else name + '｜' + desc)
                missing.append(name + '|' + desc[:20])
        return out, missing

    total_missing = []
    pos = 0
    injected = 0
    def repl(m):
        nonlocal injected, pos
        block = m.group(1)
        out, missing = translate_block(block)
        total_missing.extend(missing)
        arr = ','.join('"%s"' % x for x in out)
        injected += 1
        return 'sym:[%s],\n      symEn:[%s],\n    up:' % (block, arr)

    # 直接在原始 sym:[...], up: 处替换，但需要保持原 sym 内容不变
    # 用 lambda 重写
    newjs = re.sub(r'sym:\[(.*?)\]\s*,\s*up:', repl, js, flags=re.S)

    # 校验没被替换（可能因为注释里也有 sym）
    if injected == 0:
        print('WARNING: no injection performed')
    with io.open(PATH, 'w', encoding='utf-8') as f:
        f.write(newjs)
    print('injected cards:', injected)
    if total_missing:
        print('MISSING (%d):' % len(total_missing))
        for m in total_missing:
            print('  ', m)

if __name__ == '__main__':
    main()
