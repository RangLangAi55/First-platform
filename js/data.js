// ============================================================
// 藏文词典数据 - 包含字母表、分类词汇、常用语
// ============================================================

// 藏文 30 个辅音字母
const TIBETAN_ALPHABET = [
  { tibetan: "ཀ", wylie: "ka",    pron: "嘎", chinese: "ka",    english: "ka" },
  { tibetan: "ཁ", wylie: "kha",   pron: "卡", chinese: "kha",   english: "kha" },
  { tibetan: "ག", wylie: "ga",    pron: "噶", chinese: "ga",    english: "ga" },
  { tibetan: "ང", wylie: "nga",   pron: "阿", chinese: "nga",   english: "nga" },
  { tibetan: "ཅ", wylie: "ca",    pron: "扎", chinese: "ca",    english: "ca" },
  { tibetan: "ཆ", wylie: "cha",   pron: "查", chinese: "cha",   english: "cha" },
  { tibetan: "ཇ", wylie: "ja",    pron: "加", chinese: "ja",    english: "ja" },
  { tibetan: "ཉ", wylie: "nya",   pron: "尼亚", chinese: "nya",  english: "nya" },
  { tibetan: "ཏ", wylie: "ta",    pron: "达", chinese: "ta",    english: "ta" },
  { tibetan: "ཐ", wylie: "tha",   pron: "塔", chinese: "tha",   english: "tha" },
  { tibetan: "ད", wylie: "da",    pron: "达", chinese: "da",    english: "da" },
  { tibetan: "ན", wylie: "na",    pron: "那", chinese: "na",    english: "na" },
  { tibetan: "པ", wylie: "pa",    pron: "巴", chinese: "pa",    english: "pa" },
  { tibetan: "ཕ", wylie: "pha",   pron: "帕", chinese: "pha",   english: "pha" },
  { tibetan: "བ", wylie: "ba",    pron: "巴", chinese: "ba",    english: "ba" },
  { tibetan: "མ", wylie: "ma",    pron: "玛", chinese: "ma",    english: "ma" },
  { tibetan: "ཙ", wylie: "tsa",   pron: "匝", chinese: "tsa",   english: "tsa" },
  { tibetan: "ཚ", wylie: "tsha",  pron: "擦", chinese: "tsha",  english: "tsha" },
  { tibetan: "ཛ", wylie: "dza",   pron: "杂", chinese: "dza",   english: "dza" },
  { tibetan: "ཝ", wylie: "wa",    pron: "瓦", chinese: "wa",    english: "wa" },
  { tibetan: "ཞ", wylie: "zha",   pron: "夏", chinese: "zha",   english: "zha" },
  { tibetan: "ཟ", wylie: "za",    pron: "萨", chinese: "za",    english: "za" },
  { tibetan: "འ", wylie: "'a",    pron: "阿", chinese: "'a",    english: "'a" },
  { tibetan: "ཡ", wylie: "ya",    pron: "亚", chinese: "ya",    english: "ya" },
  { tibetan: "ར", wylie: "ra",    pron: "拉", chinese: "ra",    english: "ra" },
  { tibetan: "ལ", wylie: "la",    pron: "拉", chinese: "la",    english: "la" },
  { tibetan: "ཤ", wylie: "sha",   pron: "夏", chinese: "sha",   english: "sha" },
  { tibetan: "ས", wylie: "sa",    pron: "萨", chinese: "sa",    english: "sa" },
  { tibetan: "ཧ", wylie: "ha",    pron: "哈", chinese: "ha",    english: "ha" },
  { tibetan: "ཨ", wylie: "a",     pron: "阿", chinese: "a",     english: "a" }
];

// 藏文 4 个元音符号
const TIBETAN_VOWELS = [
  { tibetan: "ི", wylie: "i",  name: "吉古",  desc: "i 元音", example: "ཀི (ki)" },
  { tibetan: "ུ", wylie: "u",  name: "夏布久", desc: "u 元音", example: "ཀུ (ku)" },
  { tibetan: "ེ", wylie: "e",  name: "珍布",  desc: "e 元音", example: "ཀེ (ke)" },
  { tibetan: "ོ", wylie: "o",  name: "那若",  desc: "o 元音", example: "ཀོ (ko)" }
];

// ============================================================
// 分类词汇数据
// ============================================================

const CATEGORIES = {
  "numbers": {
    name: "数字 · Numbers",
    icon: "🔢",
    words: [
      { tibetan: "༡", wylie: "gcig",    chinese: "一",    english: "one" },
      { tibetan: "༢", wylie: "gnyis",   chinese: "二",    english: "two" },
      { tibetan: "༣", wylie: "gsum",    chinese: "三",    english: "three" },
      { tibetan: "༤", wylie: "bzhi",    chinese: "四",    english: "four" },
      { tibetan: "༥", wylie: "lnga",    chinese: "五",    english: "five" },
      { tibetan: "༦", wylie: "drug",    chinese: "六",    english: "six" },
      { tibetan: "༧", wylie: "bdun",    chinese: "七",    english: "seven" },
      { tibetan: "༨", wylie: "brgyad",  chinese: "八",    english: "eight" },
      { tibetan: "༩", wylie: "dgu",     chinese: "九",    english: "nine" },
      { tibetan: "༡༠", wylie: "bcu",    chinese: "十",    english: "ten" },
      { tibetan: "༢༠", wylie: "nyi shu", chinese: "二十", english: "twenty" },
      { tibetan: "༡༠༠", wylie: "brgya", chinese: "一百",  english: "one hundred" },
      { tibetan: "༡༠༠༠", wylie: "stong", chinese: "一千", english: "one thousand" }
    ]
  },
  "greetings": {
    name: "问候语 · Greetings",
    icon: "👋",
    words: [
      { tibetan: "བཀྲ་ཤིས་བདེ་ལེགས།", wylie: "bkra shis bde legs", chinese: "吉祥如意 / 你好", english: "Hello / Good luck" },
      { tibetan: "བདེ་མོ།", wylie: "bde mo", chinese: "你好吗？", english: "How are you?" },
      { tibetan: "བདེ་མོ་ཡིན།", wylie: "bde mo yin", chinese: "我很好", english: "I'm fine" },
      { tibetan: "ཐུགས་རྗེ་ཆེ།", wylie: "thugs rje che", chinese: "谢谢", english: "Thank you" },
      { tibetan: "གོང་བ་མ་མཛད།", wylie: "gong ba ma mdzad", chinese: "不客气", english: "You're welcome" },
      { tibetan: "དགོངས་དག", wylie: "dgongs dag", chinese: "对不起", english: "Sorry" },
      { tibetan: "བྱོན་པ་ལེགས།", wylie: "byon pa legs", chinese: "欢迎", english: "Welcome" },
      { tibetan: "ག་ལེར་ཕེབས།", wylie: "ga ler phebs", chinese: "再见", english: "Goodbye" },
      { tibetan: "ང་ལ་མིང་ལ་...ཟེར་གྱི་ཡོད།", wylie: "nga la ming la ... zer gyi yod", chinese: "我叫...", english: "My name is..." },
      { tibetan: "ངའི་མིང་ལ་བཀྲ་ཤིས་ཟེར་གྱི་ཡོད།", wylie: "nga'i ming la bkra shis zer gyi yod", chinese: "我叫扎西", english: "My name is Tashi" }
    ]
  },
  "family": {
    name: "家庭成员 · Family",
    icon: "👨‍👩‍👧‍👦",
    words: [
      { tibetan: "ཨ་མ།", wylie: "a ma", chinese: "妈妈", english: "mother" },
      { tibetan: "ཨ་ཕ།", wylie: "a pha", chinese: "爸爸", english: "father" },
      { tibetan: "སྤུན་ཟླ།", wylie: "spun zla", chinese: "兄弟姐妹", english: "sibling" },
      { tibetan: "ཇོ་ཇོ།", wylie: "jo jo", chinese: "哥哥", english: "elder brother" },
      { tibetan: "ཨ་ཅག", wylie: "a cag", chinese: "姐姐", english: "elder sister" },
      { tibetan: "བུ།", wylie: "bu", chinese: "儿子", english: "son" },
      { tibetan: "བུ་མོ།", wylie: "bu mo", chinese: "女儿", english: "daughter" },
      { tibetan: "ཨ་མེས།", wylie: "a mes", chinese: "爷爷/外公", english: "grandfather" },
      { tibetan: "ཨ་ཕྱི།", wylie: "a phyi", chinese: "奶奶/外婆", english: "grandmother" },
      { tibetan: "ཨ་ཞང་།", wylie: "a zhang", chinese: "舅舅", english: "maternal uncle" }
    ]
  },
  "animals": {
    name: "动物 · Animals",
    icon: "🐾",
    words: [
      { tibetan: "རྟ།", wylie: "rta", chinese: "马", english: "horse" },
      { tibetan: "གླང་།", wylie: "glang", chinese: "牛", english: "ox / cow" },
      { tibetan: "ལུག", wylie: "lug", chinese: "羊", english: "sheep" },
      { tibetan: "ཁྱི།", wylie: "khyi", chinese: "狗", english: "dog" },
      { tibetan: "ཞི་མི།", wylie: "zhi mi", chinese: "猫", english: "cat" },
      { tibetan: "སྤྱང་ཀི།", wylie: "spyang ki", chinese: "狼", english: "wolf" },
      { tibetan: "དྲེད།", wylie: "dred", chinese: "猴子", english: "monkey" },
      { tibetan: "སེང་གེ།", wylie: "seng ge", chinese: "狮子", english: "lion" },
      { tibetan: "སྟག", wylie: "stag", chinese: "老虎", english: "tiger" },
      { tibetan: "སྦྲུལ།", wylie: "sbrul", chinese: "蛇", english: "snake" },
      { tibetan: "བྱ།", wylie: "bya", chinese: "鸟", english: "bird" },
      { tibetan: "ཉ།", wylie: "nya", chinese: "鱼", english: "fish" },
      { tibetan: "སྦལ་པ།", wylie: "sbal pa", chinese: "青蛙", english: "frog" },
      { tibetan: "འབུ།", wylie: "'bu", chinese: "虫子", english: "insect" },
      { tibetan: "བྱི་ལི།", wylie: "byi li", chinese: "鼠", english: "mouse / rat" }
    ]
  },
  "food": {
    name: "食物 · Food & Drink",
    icon: "🍜",
    words: [
      { tibetan: "ཇ།", wylie: "ja", chinese: "茶", english: "tea" },
      { tibetan: "འོ་མ།", wylie: "'o ma", chinese: "牛奶", english: "milk" },
      { tibetan: "ཆུ།", wylie: "chu", chinese: "水", english: "water" },
      { tibetan: "ཆང་།", wylie: "chang", chinese: "青稞酒", english: "barley wine" },
      { tibetan: "རྩམ་པ།", wylie: "rtsam pa", chinese: "糌粑", english: "tsampa (roasted barley flour)" },
      { tibetan: "ཞོ།", wylie: "zho", chinese: "酸奶", english: "yogurt" },
      { tibetan: "ཤ།", wylie: "sha", chinese: "肉", english: "meat" },
      { tibetan: "སྒོ་ང་།", wylie: "sgo nga", chinese: "鸡蛋", english: "egg" },
      { tibetan: "འབྲས།", wylie: "'bras", chinese: "米饭", english: "rice" },
      { tibetan: "གྱ་ཐུག", wylie: "gya thug", chinese: "面条", english: "noodles" },
      { tibetan: "མར།", wylie: "mar", chinese: "酥油", english: "butter" },
      { tibetan: "ཚྭ།", wylie: "tshwa", chinese: "盐", english: "salt" },
      { tibetan: "བུ་རམ།", wylie: "bu ram", chinese: "糖", english: "sugar" },
      { tibetan: "ཞལ་མོག", wylie: "zhal mog", chinese: "馍馍", english: "steamed bun / momo" }
    ]
  },
  "body": {
    name: "身体部位 · Body Parts",
    icon: "🦵",
    words: [
      { tibetan: "མགོ།", wylie: "mgo", chinese: "头", english: "head" },
      { tibetan: "མིག", wylie: "mig", chinese: "眼睛", english: "eye" },
      { tibetan: "རྣ།", wylie: "rna", chinese: "耳朵", english: "ear" },
      { tibetan: "སྣ།", wylie: "sna", chinese: "鼻子", english: "nose" },
      { tibetan: "ཁ།", wylie: "kha", chinese: "嘴巴", english: "mouth" },
      { tibetan: "སོ།", wylie: "so", chinese: "牙齿", english: "tooth" },
      { tibetan: "ལག་པ།", wylie: "lag pa", chinese: "手", english: "hand" },
      { tibetan: "རྐང་པ།", wylie: "rkang pa", chinese: "脚", english: "foot / leg" },
      { tibetan: "སྙིང་།", wylie: "snying", chinese: "心脏", english: "heart" },
      { tibetan: "ཕོ་བ།", wylie: "pho ba", chinese: "胃", english: "stomach" },
      { tibetan: "སྐེ།", wylie: "ske", chinese: "脖子", english: "neck" },
      { tibetan: "ལྕེ།", wylie: "lce", chinese: "舌头", english: "tongue" }
    ]
  },
  "colors": {
    name: "颜色 · Colors",
    icon: "🎨",
    words: [
      { tibetan: "དཀར་པོ།", wylie: "dkar po", chinese: "白色", english: "white" },
      { tibetan: "ནག་པོ།", wylie: "nag po", chinese: "黑色", english: "black" },
      { tibetan: "དམར་པོ།", wylie: "dmar po", chinese: "红色", english: "red" },
      { tibetan: "སེར་པོ།", wylie: "ser po", chinese: "黄色", english: "yellow" },
      { tibetan: "སྔོན་པོ།", wylie: "sngon po", chinese: "蓝色", english: "blue" },
      { tibetan: "ལྗང་ཁུ།", wylie: "ljang khu", chinese: "绿色", english: "green" },
      { tibetan: "སྨུག་པོ།", wylie: "smug po", chinese: "紫色", english: "purple" },
      { tibetan: "རྒྱ་སྐྱ།", wylie: "rgya skya", chinese: "灰色", english: "gray" },
      { tibetan: "དམར་སེར།", wylie: "dmar ser", chinese: "橙色", english: "orange" },
      { tibetan: "སྨོན་ལྗང་།", wylie: "smon ljang", chinese: "浅绿色", english: "light green" }
    ]
  },
  "nature": {
    name: "自然 · Nature",
    icon: "🏔️",
    words: [
      { tibetan: "རི།", wylie: "ri", chinese: "山", english: "mountain" },
      { tibetan: "གངས་རི།", wylie: "gangs ri", chinese: "雪山", english: "snow mountain" },
      { tibetan: "གཙང་པོ།", wylie: "gtsang po", chinese: "河流", english: "river" },
      { tibetan: "མཚོ།", wylie: "mtsho", chinese: "湖", english: "lake" },
      { tibetan: "རྒྱ་མཚོ།", wylie: "rgya mtsho", chinese: "海洋", english: "ocean" },
      { tibetan: "ཤིང་།", wylie: "shing", chinese: "树", english: "tree" },
      { tibetan: "མེ་ཏོག", wylie: "me tog", chinese: "花", english: "flower" },
      { tibetan: "རྩྭ།", wylie: "rtswa", chinese: "草", english: "grass" },
      { tibetan: "ནམ་མཁའ།", wylie: "nam mkha'", chinese: "天空", english: "sky" },
      { tibetan: "ཉི་མ།", wylie: "nyi ma", chinese: "太阳", english: "sun" },
      { tibetan: "ཟླ་བ།", wylie: "zla ba", chinese: "月亮", english: "moon" },
      { tibetan: "སྐར་མ།", wylie: "skar ma", chinese: "星星", english: "star" },
      { tibetan: "ཆུ།", wylie: "chu", chinese: "水", english: "water" },
      { tibetan: "མེ།", wylie: "me", chinese: "火", english: "fire" },
      { tibetan: "ས།", wylie: "sa", chinese: "土地", english: "earth / soil" },
      { tibetan: "རླུང་།", wylie: "rlung", chinese: "风", english: "wind" }
    ]
  },
  "time": {
    name: "时间 · Time & Date",
    icon: "📅",
    words: [
      { tibetan: "ད་ལྟ།", wylie: "da lta", chinese: "现在", english: "now" },
      { tibetan: "དེ་རིང་།", wylie: "de ring", chinese: "今天", english: "today" },
      { tibetan: "ཁ་སང་།", wylie: "kha sang", chinese: "昨天", english: "yesterday" },
      { tibetan: "སང་ཉིན།", wylie: "sang nyin", chinese: "明天", english: "tomorrow" },
      { tibetan: "ཞོགས་པ།", wylie: "zhogs pa", chinese: "早上", english: "morning" },
      { tibetan: "ཉིན་གུང་།", wylie: "nyin gung", chinese: "中午", english: "noon" },
      { tibetan: "དགོང་མོ།", wylie: "dgong mo", chinese: "晚上", english: "evening" },
      { tibetan: "ཟླ་བ།", wylie: "zla ba", chinese: "月份", english: "month" },
      { tibetan: "ལོ།", wylie: "lo", chinese: "年", english: "year" },
      { tibetan: "དུས་ཚོད།", wylie: "dus tshod", chinese: "时间", english: "time" },
      { tibetan: "ཟ་ཁར།", wylie: "za khar", chinese: "星期", english: "week" },
      { tibetan: "གཟའ་ཉི་མ།", wylie: "gza' nyi ma", chinese: "星期日", english: "Sunday" },
      { tibetan: "གཟའ་ཟླ་བ།", wylie: "gza' zla ba", chinese: "星期一", english: "Monday" }
    ]
  },
  "daily": {
    name: "日常物品 · Daily Objects",
    icon: "🏠",
    words: [
      { tibetan: "ཁང་པ།", wylie: "khang pa", chinese: "房子", english: "house" },
      { tibetan: "སྒོ།", wylie: "sgo", chinese: "门", english: "door" },
      { tibetan: "སྒེའུ་ཁུང་།", wylie: "sge'u khung", chinese: "窗户", english: "window" },
      { tibetan: "ཁྲི།", wylie: "khri", chinese: "椅子/床", english: "chair / bed" },
      { tibetan: "ཅོག་ཙེ།", wylie: "cog tse", chinese: "桌子", english: "table" },
      { tibetan: "དཔེ་ཆ།", wylie: "dpe cha", chinese: "书", english: "book" },
      { tibetan: "སྙན་ཡིག", wylie: "snyan yig", chinese: "笔", english: "pen" },
      { tibetan: "ཤོག་བུ།", wylie: "shog bu", chinese: "纸", english: "paper" },
      { tibetan: "ཐབ་ཀྱིལ།", wylie: "thab kyil", chinese: "钥匙", english: "key" },
      { tibetan: "དཀར་ཡོལ།", wylie: "dkar yol", chinese: "杯子", english: "cup" },
      { tibetan: "ཤེལ་དམ།", wylie: "shel dam", chinese: "瓶子", english: "bottle" },
      { tibetan: "ཞལ་པར།", wylie: "zhal par", chinese: "手机", english: "phone" },
      { tibetan: "གློག་ཀླད།", wylie: "glog klad", chinese: "电脑", english: "computer" }
    ]
  },
  "verbs": {
    name: "常用动词 · Common Verbs",
    icon: "🏃",
    words: [
      { tibetan: "སོང་།", wylie: "song", chinese: "去", english: "go" },
      { tibetan: "ཡོང་།", wylie: "yong", chinese: "来", english: "come" },
      { tibetan: "བཞུགས།", wylie: "bzhugs", chinese: "坐 / 住", english: "sit / stay" },
      { tibetan: "ཟ།", wylie: "za", chinese: "吃", english: "eat" },
      { tibetan: "འཐུང་།", wylie: "'thung", chinese: "喝", english: "drink" },
      { tibetan: "ཉལ།", wylie: "nyal", chinese: "睡觉", english: "sleep" },
      { tibetan: "ལྟ།", wylie: "lta", chinese: "看", english: "look / see" },
      { tibetan: "ཉན།", wylie: "nyan", chinese: "听", english: "listen" },
      { tibetan: "སྨྲ།", wylie: "smra", chinese: "说", english: "speak" },
      { tibetan: "བྲིས།", wylie: "bris", chinese: "写", english: "write" },
      { tibetan: "ཀློག", wylie: "klog", chinese: "读", english: "read" },
      { tibetan: "འགྲོ།", wylie: "'gro", chinese: "走", english: "walk" },
      { tibetan: "རྒྱུག", wylie: "rgyug", chinese: "跑", english: "run" },
      { tibetan: "སློབ་སྦྱོང་།", wylie: "slob sbyong", chinese: "学习", english: "study / learn" },
      { tibetan: "ལས་ཀ", wylie: "las ka", chinese: "工作", english: "work" },
      { tibetan: "དགའ་།", wylie: "dga'", chinese: "喜欢", english: "like / love" },
      { tibetan: "ཤེས།", wylie: "shes", chinese: "知道", english: "know" },
      { tibetan: "ཉོ།", wylie: "nyo", chinese: "买", english: "buy" },
      { tibetan: "འཚོང་།", wylie: "'tshong", chinese: "卖", english: "sell" },
      { tibetan: "བྱེད།", wylie: "byed", chinese: "做", english: "do" }
    ]
  },
  "adjectives": {
    name: "常用形容词 · Common Adjectives",
    icon: "✨",
    words: [
      { tibetan: "ཡག་པོ།", wylie: "yag po", chinese: "好", english: "good" },
      { tibetan: "ཧན་པ།", wylie: "han pa", chinese: "坏", english: "bad" },
      { tibetan: "ཆེན་པོ།", wylie: "chen po", chinese: "大", english: "big / great" },
      { tibetan: "ཆུང་ཆུང་།", wylie: "chung chung", chinese: "小", english: "small" },
      { tibetan: "མཐོ་པོ།", wylie: "mtho po", chinese: "高", english: "tall / high" },
      { tibetan: "དམའ་པོ།", wylie: "dma' po", chinese: "矮/低", english: "short / low" },
      { tibetan: "རིང་པོ།", wylie: "ring po", chinese: "长", english: "long" },
      { tibetan: "ཐུང་ཐུང་།", wylie: "thung thung", chinese: "短", english: "short" },
      { tibetan: "གསར་པ།", wylie: "gsar pa", chinese: "新", english: "new" },
      { tibetan: "རྙིང་པ།", wylie: "rnying pa", chinese: "旧", english: "old (thing)" },
      { tibetan: "དྲོ་པོ།", wylie: "dro po", chinese: "热", english: "hot" },
      { tibetan: "གྲང་མོ།", wylie: "grang mo", chinese: "冷", english: "cold" },
      { tibetan: "མཛེས་པོ།", wylie: "mdzes po", chinese: "美丽", english: "beautiful" },
      { tibetan: "སྐྱིད་པོ།", wylie: "skyid po", chinese: "快乐", english: "happy" },
      { tibetan: "ལྕི་པོ།", wylie: "lci po", chinese: "重", english: "heavy" },
      { tibetan: "ཡང་པོ།", wylie: "yang po", chinese: "轻", english: "light" },
      { tibetan: "ཁ་པོ།", wylie: "kha po", chinese: "困难", english: "difficult" },
      { tibetan: "སླ་པོ།", wylie: "sla po", chinese: "容易", english: "easy" }
    ]
  },
  "places": {
    name: "地点 · Places",
    icon: "📍",
    words: [
      { tibetan: "ལྷ་ས།", wylie: "lha sa", chinese: "拉萨", english: "Lhasa" },
      { tibetan: "སློབ་གྲྭ།", wylie: "slob grwa", chinese: "学校", english: "school" },
      { tibetan: "སྨན་ཁང་།", wylie: "sman khang", chinese: "医院", english: "hospital" },
      { tibetan: "ཚོང་ཁང་།", wylie: "tshong khang", chinese: "商店", english: "shop / store" },
      { tibetan: "ཟ་ཁང་།", wylie: "za khang", chinese: "餐厅", english: "restaurant" },
      { tibetan: "དགོན་པ།", wylie: "dgon pa", chinese: "寺庙", english: "monastery / temple" },
      { tibetan: "བོད་ཡུལ།", wylie: "bod yul", chinese: "西藏", english: "Tibet" },
      { tibetan: "རྒྱ་ནག", wylie: "rgya nag", chinese: "中国", english: "China" },
      { tibetan: "ཨ་རི།", wylie: "a ri", chinese: "美国", english: "America" },
      { tibetan: "དབྱིན་ཇི།", wylie: "dbyin ji", chinese: "英国", english: "England / UK" }
    ]
  }
};

// ============================================================
// 藏文谚语
// ============================================================
const PROVERBS = [
  {
    tibetan: "བཀྲ་ཤིས་བདེ་ལེགས།",
    wylie: "bkra shis bde legs",
    chinese: "吉祥如意。",
    english: "May good fortune and auspiciousness prevail.",
    explanation: "最常用的藏语祝福语，用于问候、道别、祝福等各种场合。"
  },
  {
    tibetan: "ལས་སུ་རུང་བ་བྱེད་པ་ལས། དོན་དུ་རུང་བ་བྱེད་དགོས།",
    wylie: "las su rung ba byed pa las, don du rung ba byed dgos",
    chinese: "与其做表面功夫，不如做有用之事。",
    english: "Rather than doing what merely looks good, do what is truly useful.",
    explanation: "藏族人重视实在，提倡脚踏实地做事。"
  },
  {
    tibetan: "དཀའ་ངལ་མྱོང་ན་བདེ་སྐྱིད་ཀྱི་རིན་ཐང་ཤེས།",
    wylie: "dka' ngal myong na bde skyid kyi rin thang shes",
    chinese: "经历过苦难，方知幸福的可贵。",
    english: "Only through hardship does one learn the value of happiness.",
    explanation: "教导人们珍惜来之不易的幸福生活。"
  },
  {
    tibetan: "ཆུ་ཐིགས་རེ་རེས་མཚོ་ཆེན་གྲུབ།",
    wylie: "chu thigs re res mtsho chen grub",
    chinese: "水滴可汇聚成大海。（积少成多）",
    english: "Drop by drop, a great ocean is formed.",
    explanation: "类似汉语的「积少成多」「水滴石穿」，鼓励坚持不懈。"
  },
  {
    tibetan: "རི་མཐོ་ན་སྤང་གི་རྩྭ་རིང་།",
    wylie: "ri mtho na spang gi rtswa ring",
    chinese: "山高说明草原的草长。（山高草茂）",
    english: "The higher the mountain, the longer the grass on the meadow.",
    explanation: "环境造就特质，事物的优势源于其根基。"
  },
  {
    tibetan: "མི་ཡག་པོ་དང་འགྲོགས་ན་གོས་དཀར་པོ་གྱོན།",
    wylie: "mi yag po dang 'grogs na gos dkar po gyon",
    chinese: "与好人同行如同穿着白衣。（近朱者赤）",
    english: "Walking with good people is like wearing white clothes.",
    explanation: "类似「近朱者赤，近墨者黑」，强调择友的重要性。"
  },
  {
    tibetan: "ངལ་བ་མེད་པར་གཡང་ཐོབ་མི་སྲིད།",
    wylie: "ngal ba med par g.yang thob mi srid",
    chinese: "不付出劳动，就无法获得财富。",
    english: "Without effort, one cannot obtain wealth.",
    explanation: "强调劳动和努力的重要性。"
  },
  {
    tibetan: "ཁྱོད་ཀྱིས་གཞན་ལ་བྱིན་ན། རང་ལ་ལྷག",
    wylie: "khyod kyis gzhan la byin na, rang la lhag",
    chinese: "你给予他人的，自己会获得更多。（施比受更有福）",
    english: "What you give to others comes back to you in greater measure.",
    explanation: "藏传佛教的布施理念，施与本身就是一种获得。"
  },
  {
    tibetan: "ཉིན་མོ་རེ་རེའི་ལས་དོན་རེ་རེ་ཡོད།",
    wylie: "nyin mo re re'i las don re re yod",
    chinese: "每一天都有每一天的事情。（今日事今日毕）",
    english: "Each day has its own tasks.",
    explanation: "提醒人们珍惜每一天，做好当天该做的事。"
  },
  {
    tibetan: "མགོ་གཅིག་ལ་བསམ་བློ་གཉིས།",
    wylie: "mgo gcig la bsam blo gnyis",
    chinese: "一个脑袋里有两种想法。（三心二意）",
    english: "One head with two minds. (to be of two minds)",
    explanation: "形容犹豫不决，拿不定主意。"
  }
];

// ============================================================
// 藏文小故事 / 段落（简易阅读）
// ============================================================
const STORIES = [
  {
    id: "fox-crow",
    title: "སིལ་མ་དང་བྱ་རོག",
    titleZh: "乌鸦与狐狸",
    titleEn: "The Fox and the Crow",
    difficulty: "简单",
    sentences: [
      {
        tibetan: "ཉིན་མོ་ཞིག་ལ། བྱ་རོག་གིས་ཤ་ཟིག་རྙེད་ནས་ཤིང་ཟིག་གི་སྟེང་དུ་སོང་།",
        wylie: "nyin mo zhig la, bya rog gis sha zig rnyed nas shing zig gi steng du song.",
        chinese: "有一天，乌鸦找到了一块肉，飞到一棵树上。",
        english: "One day, a crow found a piece of meat and flew to the top of a tree."
      },
      {
        tibetan: "སིལ་མ་ཞིག་གིས་བྱ་རོག་ལ་བརྫུས་དགོས་པར་བསམས།",
        wylie: "sil ma zhig gis bya rog la brdzus dgos par bsams.",
        chinese: "一只狐狸想要骗乌鸦。",
        english: "A fox wanted to trick the crow."
      },
      {
        tibetan: "སིལ་མས་བྱ་རོག་ལ། ཁྱེད་ཀྱི་སྐད་སྙན་པོ་ཡོད། གཞས་ཞིག་ལེན་རོགས་གནང་། ཞེས་བཤད།",
        wylie: "sil mas bya rog la, khyed kyi skad snyan po yod, gzhas zhig len rogs gnang, zhes bshad.",
        chinese: "狐狸对乌鸦说：你的声音很美，请唱一首歌吧。",
        english: "The fox said to the crow: \"Your voice is beautiful, please sing a song.\""
      },
      {
        tibetan: "བྱ་རོག་དགའ་ནས་སྐད་བཏོན་པ་དང་། ཤ་ས་ལ་ལྷུང་།",
        wylie: "bya rog dga' nas skad bton pa dang, sha sa la lhung.",
        chinese: "乌鸦高兴地叫了一声，肉掉到了地上。",
        english: "The crow happily cried out, and the meat fell to the ground."
      },
      {
        tibetan: "སིལ་མས་ཤ་དེ་ཟ་ནས་སོང་། བྱ་རོག་ཡིད་སྐྱོ་བྱུང་།",
        wylie: "sil mas sha de za nas song, bya rog yid skyo byung.",
        chinese: "狐狸把肉吃了就走了，乌鸦非常伤心。",
        english: "The fox ate the meat and left. The crow was very sad."
      },
      {
        tibetan: "སློབ་གསོ། གཞན་གྱི་བསྟོད་པའི་ཚིག་ལ་གཡོ་རྫུས་ཡོད་སྲིད།",
        wylie: "slob gso: gzhan gyi bstod pa'i tshig la g.yo rdzus yod srid.",
        chinese: "教训：别人的赞美之词里可能有陷阱。",
        english: "Lesson: Flattering words may contain deception."
      }
    ]
  },
  {
    id: "wise-rabbit",
    title: "རི་བོང་རིག་པ་ཅན།",
    titleZh: "聪明的兔子",
    titleEn: "The Wise Rabbit",
    difficulty: "简单",
    sentences: [
      {
        tibetan: "སྔོན་ཞིག་ནགས་སུ་སེང་གེ་ཞིག་གནས་ཡོད། ཁོ་རྒྱུན་དུ་རི་དྭགས་གཞན་ལ་འཇིགས་སྐུལ་བྱེད་ཀྱི་ཡོད།",
        wylie: "sngon zhig nags su seng ge zhig gnas yod, kho rgyun du ri dwags gzhan la 'jigs skul byed kyi yod.",
        chinese: "从前森林里住着一只狮子，它经常恐吓其他动物。",
        english: "Once there was a lion in the forest who often terrorized other animals."
      },
      {
        tibetan: "རི་བོང་ཞིག་གིས་སེང་གེ་ལ་འཚེ་བ་མེད་པ་ཞིག་བཟོས།",
        wylie: "ri bong zhig gis seng ge la 'tshe ba med pa zhig bzos.",
        chinese: "一只兔子想了一个无害的办法来对付狮子。",
        english: "A rabbit devised a harmless plan to deal with the lion."
      },
      {
        tibetan: "རི་བོང་གིས་སེང་གེ་ལ་ཁྲོན་པ་ཞིག་གི་ནང་དུ་སེང་གེ་གཞན་ཞིག་ཡོད་པར་བཤད།",
        wylie: "ri bong gis seng ge la khron pa zhig gi nang du seng ge gzhan zhig yod par bshad.",
        chinese: "兔子告诉狮子，井里有另一只狮子。",
        english: "The rabbit told the lion that there was another lion in the well."
      },
      {
        tibetan: "སེང་གེ་ཁྲོན་པའི་ནང་དུ་བལྟས་པ་དང་། རང་གི་གཟུགས་བརྙན་མཐོང་ནས་སེང་གེ་གཞན་ཞིག་ཡིན་པར་བསམས།",
        wylie: "seng ge khron pa'i nang du bltas pa dang, rang gi gzugs brnyan mthong nas seng ge gzhan zhig yin par bsams.",
        chinese: "狮子往井里一看，看见了自己的倒影，以为是另一只狮子。",
        english: "The lion looked into the well, saw his own reflection, and thought it was another lion."
      },
      {
        tibetan: "སེང་གེ་ཁྲོན་པའི་ནང་དུ་མཆོངས་ནས་ཤི། རི་དྭགས་ཚང་མ་བདེ་སྐྱིད་དུ་གྱུར།",
        wylie: "seng ge khron pa'i nang du mchongs nas shi, ri dwags tshang ma bde skyid du gyur.",
        chinese: "狮子跳进井里死了，所有动物都安居乐业了。",
        english: "The lion jumped into the well and died. All the animals lived happily ever after."
      },
      {
        tibetan: "སློབ་གསོ། རིག་པ་ནི་སྟོབས་ལས་གལ་ཆེན་ཡིན།",
        wylie: "slob gso: rig pa ni stobs las gal chen yin.",
        chinese: "教训：智慧比力量更重要。",
        english: "Lesson: Wisdom is more important than strength."
      }
    ]
  },
  {
    id: "two-friends",
    title: "གྲོགས་པོ་གཉིས།",
    titleZh: "两个朋友（熊来了）",
    titleEn: "Two Friends and the Bear",
    difficulty: "简单",
    sentences: [
      {
        tibetan: "གྲོགས་པོ་གཉིས་ནགས་སུ་འགྲོ་བཞིན་པའི་ལམ་ལ་རེད།",
        wylie: "grogs po gnyis nags su 'gro bzhin pa'i lam la red.",
        chinese: "两个朋友正走在森林里的路上。",
        english: "Two friends were walking along a path in the forest."
      },
      {
        tibetan: "གློ་བུར་དུ་དྲེད་མོང་ཞིག་ཁོང་གཉིས་ཀྱི་མདུན་དུ་བྱུང་།",
        wylie: "glo bur du dred mong zhig khong gnyis kyi mdun du byung.",
        chinese: "突然，一只熊出现在他们面前。",
        english: "Suddenly, a bear appeared in front of them."
      },
      {
        tibetan: "གྲོགས་པོ་གཅིག་གིས་ཤིང་གི་སྟེང་དུ་རྒྱུགས་ནས་སོང་།",
        wylie: "grogs po gcig gis shing gi steng du rgyugs nas song.",
        chinese: "一个朋友飞快地爬上了一棵树。",
        english: "One friend quickly climbed up a tree."
      },
      {
        tibetan: "གྲོགས་པོ་གཞན་དེས་ཤིང་ལ་འཛེག་མི་ཤེས་པས། ས་ལ་ཉལ་ནས་རོ་ལྟར་བྱས།",
        wylie: "grogs po gzhan des shing la 'dzeg mi shes pas, sa la nyal nas ro ltar byas.",
        chinese: "另一个朋友不会爬树，就躺在地上装死。",
        english: "The other friend didn't know how to climb a tree, so he lay on the ground pretending to be dead."
      },
      {
        tibetan: "དྲེད་མོང་གིས་ཁོའི་སྣ་དང་རྣ་ལ་སྣོམས་ནས་སོང་།",
        wylie: "dred mong gis kho'i sna dang rna la snoms nas song.",
        chinese: "熊闻了闻他的鼻子和耳朵就走了。",
        english: "The bear sniffed his nose and ears and left."
      },
      {
        tibetan: "སློབ་གསོ། དཀའ་ངལ་འཕྲད་སྐབས་གྲོགས་པོ་ངོས་འཛིན་བྱེད།",
        wylie: "slob gso: dka' ngal 'phrad skabs grogs po ngos 'dzin byed.",
        chinese: "教训：患难见真情。（患难之际能识别真正的朋友）",
        english: "Lesson: A friend in need is a friend indeed."
      }
    ]
  },
  {
    id: "lazy-monk",
    title: "གྲྭ་པ་ལས་སློབ་པོ་ཞིག",
    titleZh: "懒和尚的故事",
    titleEn: "The Lazy Monk",
    difficulty: "中等",
    sentences: [
      {
        tibetan: "སྔོན་ཞིག་དགོན་པ་ཞིག་ལ་གྲྭ་པ་ཆུང་ཆུང་ཞིག་ཡོད། ཁོ་ཧ་ཅང་ལས་སློབ་པོ་ཡིན།",
        wylie: "sngon zhig dgon pa zhig la grwa pa chung chung zhig yod, kho ha cang las slob po yin.",
        chinese: "从前在一座寺院里有个小和尚，他非常懒惰。",
        english: "Once there was a young monk in a monastery who was very lazy."
      },
      {
        tibetan: "ཞོགས་པ་ཁོ་ནམ་ཡང་དུས་ལྟར་ལང་མི་སྲིད། བླ་མས་ཁོ་ལ་ཁྲོས་པ་རེད།",
        wylie: "zhogs pa kho nam yang dus ltar lang mi srid, bla mas kho la khros pa red.",
        chinese: "他每天早上从不按时起床，师父非常生气。",
        english: "He never got up on time each morning, so the lama was angry with him."
      },
      {
        tibetan: "བླ་མས་ཁོ་ལ། གལ་ཏེ་ཁྱོད་སང་ཉིན་ཡང་དུས་ལྟར་ལང་མ་སོང་ན། ཁྱོད་ཕྱིར་སྐྱོད་ཀྱི་ཡིན། ཞེས་བཤད།",
        wylie: "bla mas kho la, gal te khyod sang nyin yang dus ltar lang ma song na, khyod phyir skyod kyi yin, zhes bshad.",
        chinese: "师父告诉他：如果你明天还不按时起床，就要赶你走。",
        english: "The lama told him: \"If you don't get up on time tomorrow, you will be expelled.\""
      },
      {
        tibetan: "གྲྭ་པ་ཆུང་ཆུང་དེ་དྲག་སྐུད་ཅིག་གིས་ཕྱི་ནང་གཉིས་སྦྲེལ་ནས། ཉིན་ཞག་རེ་རེར་སྐུད་ཉུང་ཉུང་གཅོད་ཀྱི་ཡོད།",
        wylie: "grwa pa chung chung de drag skud cig gis phyi nang gnyis sbrel nas, nyin zhag re rer skud nyung nyung gcod kyi yod.",
        chinese: "小和尚用一根绳子把内室和外室连起来，每天剪断一点绳子。",
        english: "The young monk linked the inner and outer rooms with a rope, cutting a little of it each day."
      },
      {
        tibetan: "མཐར་སྐུད་གཅོད་མི་དགོས་པ་དང་། ཁོའི་སེམས་ཀྱང་གློད་པ་རེད།",
        wylie: "mthar skud gcod mi dgos pa dang, kho'i sems kyang glod pa red.",
        chinese: "最终他不再需要绳子了，他的心也放松了。",
        english: "Eventually he no longer needed the rope, and his mind was at ease."
      },
      {
        tibetan: "སློབ་གསོ། གོམས་གཤིས་བཟང་པོ་ཞིག་རིམ་གྱིས་འཇགས་དགོས།",
        wylie: "slob gso: goms gshis bzang po zhig rim gyis 'jags dgos.",
        chinese: "教训：好习惯需要逐步养成。",
        english: "Lesson: Good habits are formed step by step."
      }
    ]
  }
];

// 所有词汇的扁平化列表（用于搜索）
const ALL_WORDS = [];
Object.keys(CATEGORIES).forEach(catKey => {
  const category = CATEGORIES[catKey];
  category.words.forEach(word => {
    ALL_WORDS.push({
      ...word,
      category: category.name,
      catKey: catKey
    });
  });
});
