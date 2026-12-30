// 蛋蛋中文 word bank (90 words, 3 levels) + reading passages. Source: project words.json
var WORDS = [
 {
  "category": "问候",
  "english": "hello",
  "hanzi": "你好",
  "level": 1,
  "pinyin": "nǐ hǎo",
  "track": "both"
 },
 {
  "category": "问候",
  "english": "thank you",
  "hanzi": "谢谢",
  "level": 1,
  "pinyin": "xiè xie",
  "track": "both"
 },
 {
  "category": "问候",
  "english": "goodbye",
  "hanzi": "再见",
  "level": 1,
  "pinyin": "zài jiàn",
  "track": "both"
 },
 {
  "category": "问候",
  "english": "please",
  "hanzi": "请",
  "level": 1,
  "pinyin": "qǐng",
  "track": "both"
 },
 {
  "category": "家庭",
  "english": "mom",
  "hanzi": "妈妈",
  "level": 1,
  "pinyin": "mā ma",
  "track": "both"
 },
 {
  "category": "家庭",
  "english": "dad",
  "hanzi": "爸爸",
  "level": 1,
  "pinyin": "bà ba",
  "track": "both"
 },
 {
  "category": "家庭",
  "english": "home / family",
  "hanzi": "家",
  "level": 1,
  "pinyin": "jiā",
  "track": "both"
 },
 {
  "category": "家庭",
  "english": "to love",
  "hanzi": "爱",
  "level": 1,
  "pinyin": "ài",
  "track": "both"
 },
 {
  "category": "食物",
  "english": "water",
  "hanzi": "水",
  "level": 1,
  "pinyin": "shuǐ",
  "track": "both"
 },
 {
  "category": "食物",
  "english": "rice (cooked)",
  "hanzi": "米饭",
  "level": 1,
  "pinyin": "mǐ fàn",
  "track": "both"
 },
 {
  "category": "食物",
  "english": "apple",
  "hanzi": "苹果",
  "level": 1,
  "pinyin": "píng guǒ",
  "track": "both"
 },
 {
  "category": "食物",
  "english": "to eat",
  "hanzi": "吃",
  "level": 1,
  "pinyin": "chī",
  "track": "both"
 },
 {
  "category": "食物",
  "english": "to drink",
  "hanzi": "喝",
  "level": 1,
  "pinyin": "hē",
  "track": "both"
 },
 {
  "category": "动物",
  "english": "cat",
  "hanzi": "猫",
  "level": 1,
  "pinyin": "māo",
  "track": "both"
 },
 {
  "category": "动物",
  "english": "dog",
  "hanzi": "狗",
  "level": 1,
  "pinyin": "gǒu",
  "track": "both"
 },
 {
  "category": "动物",
  "english": "bird",
  "hanzi": "鸟",
  "level": 1,
  "pinyin": "niǎo",
  "track": "both"
 },
 {
  "category": "动物",
  "english": "fish",
  "hanzi": "鱼",
  "level": 1,
  "pinyin": "yú",
  "track": "both"
 },
 {
  "category": "数字",
  "english": "one",
  "hanzi": "一",
  "level": 1,
  "pinyin": "yī",
  "track": "both"
 },
 {
  "category": "数字",
  "english": "two",
  "hanzi": "二",
  "level": 1,
  "pinyin": "èr",
  "track": "both"
 },
 {
  "category": "数字",
  "english": "three",
  "hanzi": "三",
  "level": 1,
  "pinyin": "sān",
  "track": "both"
 },
 {
  "category": "日常",
  "english": "big",
  "hanzi": "大",
  "level": 1,
  "pinyin": "dà",
  "track": "both"
 },
 {
  "category": "日常",
  "english": "small",
  "hanzi": "小",
  "level": 1,
  "pinyin": "xiǎo",
  "track": "both"
 },
 {
  "category": "日常",
  "english": "person",
  "hanzi": "人",
  "level": 1,
  "pinyin": "rén",
  "track": "both"
 },
 {
  "category": "身体",
  "english": "hand",
  "hanzi": "手",
  "level": 1,
  "pinyin": "shǒu",
  "track": "both"
 },
 {
  "category": "身体",
  "english": "eyes",
  "hanzi": "眼睛",
  "level": 1,
  "pinyin": "yǎn jing",
  "track": "both"
 },
 {
  "category": "学校",
  "english": "school",
  "hanzi": "学校",
  "level": 1,
  "pinyin": "xué xiào",
  "track": "both"
 },
 {
  "category": "学校",
  "english": "teacher",
  "hanzi": "老师",
  "level": 1,
  "pinyin": "lǎo shī",
  "track": "both"
 },
 {
  "category": "学校",
  "english": "friend",
  "hanzi": "朋友",
  "level": 1,
  "pinyin": "péng you",
  "track": "both"
 },
 {
  "category": "动作",
  "english": "to look / to read",
  "hanzi": "看",
  "level": 1,
  "pinyin": "kàn",
  "track": "both"
 },
 {
  "category": "动作",
  "english": "to listen",
  "hanzi": "听",
  "level": 1,
  "pinyin": "tīng",
  "track": "both"
 },
 {
  "category": "家庭",
  "english": "older brother",
  "hanzi": "哥哥",
  "level": 2,
  "pinyin": "gē ge",
  "track": "both"
 },
 {
  "category": "家庭",
  "english": "older sister",
  "hanzi": "姐姐",
  "level": 2,
  "pinyin": "jiě jie",
  "track": "both"
 },
 {
  "category": "家庭",
  "english": "younger sister",
  "hanzi": "妹妹",
  "level": 2,
  "pinyin": "mèi mei",
  "track": "both"
 },
 {
  "category": "家庭",
  "english": "younger brother",
  "hanzi": "弟弟",
  "level": 2,
  "pinyin": "dì di",
  "track": "both"
 },
 {
  "category": "食物",
  "english": "milk",
  "hanzi": "牛奶",
  "level": 2,
  "pinyin": "niú nǎi",
  "track": "both"
 },
 {
  "category": "食物",
  "english": "bread",
  "hanzi": "面包",
  "level": 2,
  "pinyin": "miàn bāo",
  "track": "both"
 },
 {
  "category": "食物",
  "english": "banana",
  "hanzi": "香蕉",
  "level": 2,
  "pinyin": "xiāng jiāo",
  "track": "both"
 },
 {
  "category": "食物",
  "english": "egg",
  "hanzi": "鸡蛋",
  "level": 2,
  "pinyin": "jī dàn",
  "track": "both"
 },
 {
  "category": "动物",
  "english": "horse",
  "hanzi": "马",
  "level": 2,
  "pinyin": "mǎ",
  "track": "both"
 },
 {
  "category": "动物",
  "english": "cow / ox",
  "hanzi": "牛",
  "level": 2,
  "pinyin": "niú",
  "track": "both"
 },
 {
  "category": "动物",
  "english": "sheep / goat",
  "hanzi": "羊",
  "level": 2,
  "pinyin": "yáng",
  "track": "both"
 },
 {
  "category": "颜色",
  "english": "red",
  "hanzi": "红色",
  "level": 2,
  "pinyin": "hóng sè",
  "track": "both"
 },
 {
  "category": "颜色",
  "english": "blue",
  "hanzi": "蓝色",
  "level": 2,
  "pinyin": "lán sè",
  "track": "both"
 },
 {
  "category": "颜色",
  "english": "green",
  "hanzi": "绿色",
  "level": 2,
  "pinyin": "lǜ sè",
  "track": "both"
 },
 {
  "category": "自然",
  "english": "sun",
  "hanzi": "太阳",
  "level": 2,
  "pinyin": "tài yáng",
  "track": "both"
 },
 {
  "category": "自然",
  "english": "moon",
  "hanzi": "月亮",
  "level": 2,
  "pinyin": "yuè liang",
  "track": "both"
 },
 {
  "category": "自然",
  "english": "to rain",
  "hanzi": "下雨",
  "level": 2,
  "pinyin": "xià yǔ",
  "track": "both"
 },
 {
  "category": "学校",
  "english": "book",
  "hanzi": "书",
  "level": 2,
  "pinyin": "shū",
  "track": "both"
 },
 {
  "category": "学校",
  "english": "pen",
  "hanzi": "笔",
  "level": 2,
  "pinyin": "bǐ",
  "track": "both"
 },
 {
  "category": "动作",
  "english": "to run",
  "hanzi": "跑",
  "level": 2,
  "pinyin": "pǎo",
  "track": "both"
 },
 {
  "category": "动作",
  "english": "to jump",
  "hanzi": "跳",
  "level": 2,
  "pinyin": "tiào",
  "track": "kids"
 },
 {
  "category": "动作",
  "english": "to sing",
  "hanzi": "唱歌",
  "level": 2,
  "pinyin": "chàng gē",
  "track": "both"
 },
 {
  "category": "动作",
  "english": "to draw",
  "hanzi": "画画",
  "level": 2,
  "pinyin": "huà huà",
  "track": "kids"
 },
 {
  "category": "动作",
  "english": "to play",
  "hanzi": "玩",
  "level": 2,
  "pinyin": "wán",
  "track": "kids"
 },
 {
  "category": "时间",
  "english": "morning",
  "hanzi": "早上",
  "level": 2,
  "pinyin": "zǎo shang",
  "track": "both"
 },
 {
  "category": "时间",
  "english": "today",
  "hanzi": "今天",
  "level": 2,
  "pinyin": "jīn tiān",
  "track": "both"
 },
 {
  "category": "时间",
  "english": "tomorrow",
  "hanzi": "明天",
  "level": 2,
  "pinyin": "míng tiān",
  "track": "both"
 },
 {
  "category": "问候",
  "english": "sorry",
  "hanzi": "对不起",
  "level": 2,
  "pinyin": "duì bu qǐ",
  "track": "both"
 },
 {
  "category": "问候",
  "english": "it's okay",
  "hanzi": "没关系",
  "level": 2,
  "pinyin": "méi guān xi",
  "track": "both"
 },
 {
  "category": "日常",
  "english": "birthday",
  "hanzi": "生日",
  "level": 2,
  "pinyin": "shēng rì",
  "track": "kids"
 },
 {
  "category": "学校",
  "english": "student",
  "hanzi": "学生",
  "level": 3,
  "pinyin": "xué sheng",
  "track": "both"
 },
 {
  "category": "学校",
  "english": "classroom",
  "hanzi": "教室",
  "level": 3,
  "pinyin": "jiào shì",
  "track": "both"
 },
 {
  "category": "场所",
  "english": "library",
  "hanzi": "图书馆",
  "level": 3,
  "pinyin": "tú shū guǎn",
  "track": "both"
 },
 {
  "category": "日常",
  "english": "computer",
  "hanzi": "电脑",
  "level": 3,
  "pinyin": "diàn nǎo",
  "track": "both"
 },
 {
  "category": "日常",
  "english": "mobile phone",
  "hanzi": "手机",
  "level": 3,
  "pinyin": "shǒu jī",
  "track": "both"
 },
 {
  "category": "交通",
  "english": "car",
  "hanzi": "汽车",
  "level": 3,
  "pinyin": "qì chē",
  "track": "both"
 },
 {
  "category": "交通",
  "english": "airplane",
  "hanzi": "飞机",
  "level": 3,
  "pinyin": "fēi jī",
  "track": "both"
 },
 {
  "category": "交通",
  "english": "train",
  "hanzi": "火车",
  "level": 3,
  "pinyin": "huǒ chē",
  "track": "both"
 },
 {
  "category": "场所",
  "english": "shop / store",
  "hanzi": "商店",
  "level": 3,
  "pinyin": "shāng diàn",
  "track": "both"
 },
 {
  "category": "场所",
  "english": "hospital",
  "hanzi": "医院",
  "level": 3,
  "pinyin": "yī yuàn",
  "track": "both"
 },
 {
  "category": "日常",
  "english": "work / job",
  "hanzi": "工作",
  "level": 3,
  "pinyin": "gōng zuò",
  "track": "adult"
 },
 {
  "category": "场所",
  "english": "company",
  "hanzi": "公司",
  "level": 3,
  "pinyin": "gōng sī",
  "track": "adult"
 },
 {
  "category": "时间",
  "english": "time",
  "hanzi": "时间",
  "level": 3,
  "pinyin": "shí jiān",
  "track": "both"
 },
 {
  "category": "自然",
  "english": "weather",
  "hanzi": "天气",
  "level": 3,
  "pinyin": "tiān qì",
  "track": "both"
 },
 {
  "category": "自然",
  "english": "spring",
  "hanzi": "春天",
  "level": 3,
  "pinyin": "chūn tiān",
  "track": "both"
 },
 {
  "category": "自然",
  "english": "summer",
  "hanzi": "夏天",
  "level": 3,
  "pinyin": "xià tiān",
  "track": "both"
 },
 {
  "category": "自然",
  "english": "autumn",
  "hanzi": "秋天",
  "level": 3,
  "pinyin": "qiū tiān",
  "track": "both"
 },
 {
  "category": "自然",
  "english": "winter",
  "hanzi": "冬天",
  "level": 3,
  "pinyin": "dōng tiān",
  "track": "both"
 },
 {
  "category": "情感",
  "english": "happy",
  "hanzi": "高兴",
  "level": 3,
  "pinyin": "gāo xìng",
  "track": "both"
 },
 {
  "category": "情感",
  "english": "angry",
  "hanzi": "生气",
  "level": 3,
  "pinyin": "shēng qì",
  "track": "both"
 },
 {
  "category": "情感",
  "english": "tired",
  "hanzi": "累",
  "level": 3,
  "pinyin": "lèi",
  "track": "both"
 },
 {
  "category": "情感",
  "english": "busy",
  "hanzi": "忙",
  "level": 3,
  "pinyin": "máng",
  "track": "both"
 },
 {
  "category": "动作",
  "english": "to study",
  "hanzi": "学习",
  "level": 3,
  "pinyin": "xué xí",
  "track": "both"
 },
 {
  "category": "动作",
  "english": "to speak",
  "hanzi": "说话",
  "level": 3,
  "pinyin": "shuō huà",
  "track": "both"
 },
 {
  "category": "动作",
  "english": "to write characters",
  "hanzi": "写字",
  "level": 3,
  "pinyin": "xiě zì",
  "track": "both"
 },
 {
  "category": "动作",
  "english": "to swim",
  "hanzi": "游泳",
  "level": 3,
  "pinyin": "yóu yǒng",
  "track": "both"
 },
 {
  "category": "日常",
  "english": "music",
  "hanzi": "音乐",
  "level": 3,
  "pinyin": "yīn yuè",
  "track": "both"
 },
 {
  "category": "日常",
  "english": "movie",
  "hanzi": "电影",
  "level": 3,
  "pinyin": "diàn yǐng",
  "track": "both"
 },
 {
  "category": "国家",
  "english": "China",
  "hanzi": "中国",
  "level": 3,
  "pinyin": "zhōng guó",
  "track": "both"
 },
 {
  "category": "国家",
  "english": "USA",
  "hanzi": "美国",
  "level": 3,
  "pinyin": "měi guó",
  "track": "both"
 }
];
var READINGS = {
 "1": {
  "title": "《蛋蛋的朋友》",
  "text": "我有一个蛋，蛋是白色的。早上，太阳出来了，蛋动了一下。我说：你好，朋友！中午，我给蛋读书，蛋很安静。晚上，月亮出来了，蛋里有小小的声音：我听见了，谢谢你！"
 },
 "2": {
  "title": "《会跑的书包》",
  "text": "今天早上，我的书包自己跑了！它跑到公园，跑到小河边。我追啊追，书包停下来，里面掉出一本书。书上写着：想看书，就跟我跑。原来，书包想让我多运动，多读书！"
 },
 "3": {
  "title": "《月亮邮局》",
  "text": "山顶上有一间月亮邮局。每天晚上，邮局的门会自己打开。风把信送到山下，送到河边，送到很远的城市。有人在信里写下梦想，有人写下思念。读到信的人，心里会亮起一盏小灯。"
 }
};
var CHAR_PINYIN = {"我": "wǒ", "有": "yǒu", "一": "yī", "个": "gè", "蛋": "dàn", "是": "shì", "白": "bái", "色": "sè", "的": "de", "早": "zǎo", "上": "shang", "太": "tài", "阳": "yáng", "出": "chū", "来": "lái", "了": "le", "动": "dòng", "下": "xià", "说": "shuō", "你": "nǐ", "好": "hǎo", "朋": "péng", "友": "yǒu", "中": "zhōng", "午": "wǔ", "给": "gěi", "读": "dú", "书": "shū", "很": "hěn", "安": "ān", "静": "jìng", "晚": "wǎn", "里": "lǐ", "小": "xiǎo", "声": "shēng", "音": "yīn", "听": "tīng", "见": "jiàn", "谢": "xiè", "今": "jīn", "天": "tiān", "包": "bāo", "自": "zì", "己": "jǐ", "跑": "pǎo", "它": "tā", "到": "dào", "公": "gōng", "园": "yuán", "河": "hé", "边": "biān", "追": "zhuī", "啊": "a", "停": "tíng", "面": "miàn", "掉": "diào", "本": "běn", "写": "xiě", "着": "zhe", "想": "xiǎng", "看": "kàn", "就": "jiù", "跟": "gēn", "原": "yuán", "让": "ràng", "多": "duō", "运": "yùn", "山": "shān", "顶": "dǐng", "间": "jiān", "月": "yuè", "亮": "liàng", "邮": "yóu", "局": "jú", "每": "měi", "门": "mén", "会": "huì", "打": "dǎ", "开": "kāi", "风": "fēng", "把": "bǎ", "信": "xìn", "送": "sòng", "远": "yuǎn", "城": "chéng", "市": "shì", "人": "rén", "在": "zài", "梦": "mèng", "思": "sī", "念": "niàn", "心": "xīn", "起": "qǐ", "盏": "zhǎn", "灯": "dēng"};
