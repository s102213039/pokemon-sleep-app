  // --- 8C. 7大研究島嶼營地總表與睡姿目標 (Research Camps Config & Goals) ---
  const ISLANDS_DATA = [
    {
      id: "greengrass",
      name: "萌綠之島",
      name_en: "Greengrass Isle",
      image: "https://www.serebii.net/pokemonsleep/locations/greengrassisle.jpg",
      imageScene: "assets/islands/hd/greengrass.webp",
      badgeColor: "#22c55e",
      unlockGoal: 0,
      unlockGoalText: "初始營地 (0種睡姿)",
      unlockGoalText_en: "Starting Camp (0 Styles)",
      snorlaxMultiplier: "1.0x",
      berriesMode: "random",
      berriesDesc: "每週自18種樹果中隨機指定3種",
      berriesDesc_en: "Random 3 Berries chosen weekly from all 18 types",
      favoriteBerries: [],
      favoriteTypes: [],
      hasExpertMode: true,
      expertMode: ISLAND_EXPERT_MODES.greengrass,
      snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 23385 }, { rank: "Ultra 1", energy: 79197 }, { rank: "Master 1", energy: 187832 }, { rank: "Master 5", energy: 321146 }, { rank: "Master 10", energy: 532707 }, { rank: "Master 15", energy: 1199506 }, { rank: "Master 20", energy: 3245795 }],
      fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 3118 }, { rank: "Basic 3", energy: 7171 }, { rank: "Basic 4", energy: 11693 }, { rank: "Basic 5", energy: 17149 }, { rank: "Great 1", energy: 23385 }, { rank: "Great 2", energy: 31492 }, { rank: "Great 3", energy: 41314 }, { rank: "Great 4", energy: 53006 }, { rank: "Great 5", energy: 65634 }, { rank: "Ultra 1", energy: 79197 }, { rank: "Ultra 2", energy: 93540 }, { rank: "Ultra 3", energy: 109130 }, { rank: "Ultra 4", energy: 125032 }, { rank: "Ultra 5", energy: 156121 }, { rank: "Master 1", energy: 187832 }, { rank: "Master 2", energy: 220177 }, { rank: "Master 3", energy: 253169 }, { rank: "Master 4", energy: 286821 }, { rank: "Master 5", energy: 321146 }, { rank: "Master 6", energy: 356158 }, { rank: "Master 7", energy: 391870 }, { rank: "Master 8", energy: 428296 }, { rank: "Master 9", energy: 465451 }, { rank: "Master 10", energy: 532707 }, { rank: "Master 11", energy: 601308 }, { rank: "Master 12", energy: 742056 }, { rank: "Master 13", energy: 885619 }, { rank: "Master 14", energy: 1029700 }, { rank: "Master 15", energy: 1199506 }, { rank: "Master 16", energy: 1486800 }, { rank: "Master 17", energy: 1795052 }, { rank: "Master 18", energy: 2165541 }, { rank: "Master 19", energy: 2604280 }, { rank: "Master 20", energy: 3245795 }],
      drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "920,000" }, { count: 5, power: "2,060,000" }, { count: 6, power: "4,500,000" }, { count: 7, power: "8,320,000" }, { count: 8, power: "19,500,000" }],
      spawns: {
        dozing: [
          { name: "妙蛙種子", name_en: "Bulbasaur", type: "草", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "妙蛙草", name_en: "Ivysaur", type: "草", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "妙蛙花", name_en: "Venusaur", type: "草", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "綠毛蟲", name_en: "Caterpie", type: "蟲", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "鐵甲蛹", name_en: "Metapod", type: "蟲", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" }, { name: "巴大蝶", name_en: "Butterfree", type: "蟲", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" },
          { name: "阿柏蛇", name_en: "Ekans", type: "毒", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" }, { name: "阿柏怪", name_en: "Arbok", type: "毒", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "可達鴨", name_en: "Psyduck", type: "水", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "猴怪", name_en: "Mankey", type: "格鬥", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "火爆猴", name_en: "Primeape", type: "格鬥", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" }, { name: "喇叭芽", name_en: "Bellsprout", type: "草", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "口呆花", name_en: "Weepinbell", type: "草", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" }, { name: "大食花", name_en: "Victreebel", type: "草", s1: "Master 2", s2: "Master 6", s3: "-", s4: "Master 7" },
          { name: "鬼斯", name_en: "Gastly", type: "幽靈", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "-" }, { name: "鬼斯通", name_en: "Haunter", type: "幽靈", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "-" },
          { name: "凱羅斯", name_en: "Pinsir", type: "蟲", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" }, { name: "菊草葉", name_en: "Chikorita", type: "草", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" },
          { name: "月桂葉", name_en: "Bayleef", type: "草", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" }, { name: "大竺葵", name_en: "Meganium", type: "草", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" },
          { name: "烏波 (帕底亞的樣子)", name_en: "Wooper(Paldean)", type: "毒", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Master 1" }, { name: "月亮伊布", name_en: "Umbreon", type: "惡", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
          { name: "黑暗鴉", name_en: "Murkrow", type: "惡", s1: "Ultra 1", s2: "Ultra 5", s3: "-", s4: "Master 1" }, { name: "壺壺", name_en: "Shuckle", type: "蟲", s1: "Master 4", s2: "Master 8", s3: "-", s4: "Master 9" },
          { name: "赫拉克羅斯", name_en: "Heracross", type: "蟲", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" }, { name: "狃拉", name_en: "Sneasel", type: "惡", s1: "Ultra 1", s2: "Ultra 5", s3: "-", s4: "Master 1" },
          { name: "信使鳥", name_en: "Delibird", type: "飛行", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" }, { name: "戴魯比", name_en: "Houndour", type: "惡", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" },
          { name: "木守宮", name_en: "Treecko", type: "草", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "森林蜥蜴", name_en: "Grovyle", type: "草", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "蜥蜴王", name_en: "Sceptile", type: "草", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "過動猿", name_en: "Vigoroth", type: "一般", s1: "Great 3", s2: "Ultra 2", s3: "-", s4: "Ultra 3" },
          { name: "溶食獸", name_en: "Gulpin", type: "毒", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "吞食獸", name_en: "Swalot", type: "毒", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" },
          { name: "怨影娃娃", name_en: "Shuppet", type: "幽靈", s1: "Great 1", s2: "Great 5", s3: "-", s4: "-" }, { name: "詛咒娃娃", name_en: "Banette", type: "幽靈", s1: "Ultra 5", s2: "Master 4", s3: "-", s4: "Master 5" },
          { name: "阿勃梭魯", name_en: "Absol", type: "惡", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" }, { name: "拉帝亞斯", name_en: "Latias", type: "龍", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" },
          { name: "拉帝歐斯", name_en: "Latios", type: "龍", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" }, { name: "飄飄球", name_en: "Drifloon", type: "幽靈", s1: "Great 3", s2: "Ultra 2", s3: "-", s4: "-" },
          { name: "烏鴉頭頭", name_en: "Honchkrow", type: "惡", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "花岩怪", name_en: "Spiritomb", type: "惡", s1: "Master 4", s2: "Master 8", s3: "-", s4: "Master 9" },
          { name: "不良蛙", name_en: "Croagunk", type: "毒", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" }, { name: "毒骷蛙", name_en: "Toxicroak", type: "毒", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" },
          { name: "瑪狃拉", name_en: "Weavile", type: "惡", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "葉伊布", name_en: "Leafeon", type: "草", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
          { name: "南瓜精", name_en: "Pumpkaboo", type: "幽靈", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Master 1" }, { name: "南瓜怪人", name_en: "Gourgeist", type: "幽靈", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" },
          { name: "嗡蝠", name_en: "Noibat", type: "龍", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "音波龍", name_en: "Noivern", type: "龍", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "Master 4" },
          { name: "謎擬Ｑ", name_en: "Mimikyu", type: "幽靈", s1: "Master 2", s2: "Master 6", s3: "-", s4: "Master 7" }, { name: "老翁龍", name_en: "Drampa", type: "龍", s1: "Master 4", s2: "Master 8", s3: "-", s4: "Master 9" },
          { name: "顫弦蠑螈 (高調的樣子)", name_en: "Toxtricity Amped Form", type: "毒", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "顫弦蠑螈 (低調的樣子)", name_en: "Toxtricity Low Key Form", type: "毒", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" },
          { name: "新葉喵", name_en: "Sprigatito", type: "草", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "蒂蕾喵", name_en: "Floragato", type: "草", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "魔幻假面喵", name_en: "Meowscarada", type: "惡", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "土王", name_en: "Clodsire", type: "毒", s1: "Master 2", s2: "Master 6", s3: "-", s4: "Master 7" },
          { name: "哎呀球菇", name_en: "Foongus", type: "毒", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "敗露球菇", name_en: "Amoonguss", type: "毒", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "Master 4" },
          { name: "夢妖", name_en: "Misdreavus", type: "幽靈", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "-" }, { name: "夢妖魔", name_en: "Mismagius", type: "幽靈", s1: "Master 8", s2: "Master 12", s3: "-", s4: "-" },
          { name: "草苗龜", name_en: "Turtwig", type: "草", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "樹林龜", name_en: "Grotle", type: "草", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "雪吞蟲", name_en: "Snom", type: "冰", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" }, { name: "雪絨蛾", name_en: "Frosmoth", type: "冰", s1: "Master 8", s2: "Master 12", s3: "-", s4: "Master 13" },
        ],
        snoozing: [
          { name: "小火龍", name_en: "Charmander", type: "火", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "火恐龍", name_en: "Charmeleon", type: "火", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "噴火龍", name_en: "Charizard", type: "火", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "小拉達", name_en: "Rattata", type: "一般", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "拉達", name_en: "Raticate", type: "一般", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" }, { name: "皮卡丘", name_en: "Pikachu", type: "電", s1: "Basic 3", s2: "Great 2", s3: "-", s4: "Great 3" },
          { name: "雷丘", name_en: "Raichu", type: "電", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" }, { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Ultra 1" },
          { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Master 3", s2: "Master 7", s3: "-", s4: "Master 8" }, { name: "六尾", name_en: "Vulpix", type: "火", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Master 1" },
          { name: "九尾", name_en: "Ninetales", type: "火", s1: "Master 1", s2: "Master 5", s3: "-", s4: "Master 6" }, { name: "胖丁", name_en: "Jigglypuff", type: "妖精", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Great 4" },
          { name: "胖可丁", name_en: "Wigglytuff", type: "妖精", s1: "Master 2", s2: "Master 6", s3: "-", s4: "Master 7" }, { name: "地鼠", name_en: "Diglett", type: "地面", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "-" },
          { name: "三地鼠", name_en: "Dugtrio", type: "地面", s1: "Great 5", s2: "Ultra 4", s3: "-", s4: "-" }, { name: "喵喵", name_en: "Meowth", type: "一般", s1: "Basic 2", s2: "Great 1", s3: "Ultra 2", s4: "Great 2" },
          { name: "貓老大", name_en: "Persian", type: "一般", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" }, { name: "卡蒂狗", name_en: "Growlithe", type: "火", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" },
          { name: "呆呆獸", name_en: "Slowpoke", type: "水", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Ultra 1" }, { name: "呆殼獸", name_en: "Slowbro", type: "水", s1: "Ultra 1", s2: "Ultra 5", s3: "-", s4: "Master 1" },
          { name: "吉利蛋", name_en: "Chansey", type: "一般", s1: "Ultra 5", s2: "Master 4", s3: "-", s4: "Master 5" }, { name: "袋獸", name_en: "Kangaskhan", type: "一般", s1: "Ultra 2", s2: "Master 1", s3: "Master 7", s4: "Master 2" },
          { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Ultra 5" }, { name: "伊布", name_en: "Eevee", type: "一般", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Great 4" },
          { name: "雷伊布", name_en: "Jolteon", type: "電", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "火伊布", name_en: "Flareon", type: "火", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
          { name: "火球鼠", name_en: "Cyndaquil", type: "火", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "火岩鼠", name_en: "Quilava", type: "火", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "火爆獸", name_en: "Typhlosion", type: "火", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "波克基古", name_en: "Togetic", type: "妖精", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "天然雀", name_en: "Natu", type: "超能力", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "天然鳥", name_en: "Xatu", type: "超能力", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "Master 4" },
          { name: "咩利羊", name_en: "Mareep", type: "電", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" }, { name: "茸茸羊", name_en: "Flaaffy", type: "電", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" },
          { name: "太陽伊布", name_en: "Espeon", type: "超能力", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" }, { name: "果然翁", name_en: "Wobbuffet", type: "超能力", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Ultra 1" },
          { name: "幸福蛋", name_en: "Blissey", type: "一般", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "雷公", name_en: "Raikou", type: "電", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" },
          { name: "炎帝", name_en: "Entei", type: "火", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" }, { name: "火稚雞", name_en: "Torchic", type: "火", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "懶人獺", name_en: "Slakoth", type: "一般", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Ultra 1" }, { name: "請假王", name_en: "Slaking", type: "一般", s1: "Master 7", s2: "Master 11", s3: "Master 17", s4: "Master 12" },
          { name: "正電拍拍", name_en: "Plusle", type: "電", s1: "Ultra 5", s2: "Master 4", s3: "-", s4: "Master 5" }, { name: "負電拍拍", name_en: "Minun", type: "電", s1: "Ultra 5", s2: "Master 4", s3: "-", s4: "Master 5" },
          { name: "波克基斯", name_en: "Togekiss", type: "妖精", s1: "Master 6", s2: "Master 10", s3: "Master 16", s4: "Master 11" }, { name: "克雷色利亞", name_en: "Cresselia", type: "超能力", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" },
          { name: "食夢夢", name_en: "Munna", type: "超能力", s1: "Great 1", s2: "Great 5", s3: "-", s4: "-" }, { name: "夢夢蝕", name_en: "Musharna", type: "超能力", s1: "Master 7", s2: "Master 11", s3: "-", s4: "-" },
          { name: "仙子伊布", name_en: "Sylveon", type: "妖精", s1: "Master 3", s2: "Master 7", s3: "Master 13", s4: "Master 8" }, { name: "咚咚鼠", name_en: "Dedenne", type: "電", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "萌虻", name_en: "Cutiefly", type: "妖精", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "蝶結萌虻", name_en: "Ribombee", type: "妖精", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "Master 4" },
          { name: "花療環環", name_en: "Comfey", type: "妖精", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" }, { name: "呆火鱷", name_en: "Fuecoco", type: "火", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "布撥", name_en: "Pawmi", type: "電", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "小鍛匠", name_en: "Tinkatink", type: "妖精", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "巧鍛匠", name_en: "Tinkatuff", type: "妖精", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" }, { name: "巨鍛匠", name_en: "Tinkaton", type: "妖精", s1: "Master 7", s2: "Master 11", s3: "-", s4: "-" },
          { name: "超夢", name_en: "Mewtwo", type: "超能力", s1: "Master 10", s2: "Master 14", s3: "Master 20", s4: "-" }, { name: "小火焰猴", name_en: "Chimchar", type: "火", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "木棉球", name_en: "Cottonee", type: "妖精", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" }, { name: "風妖精", name_en: "Whimsicott", type: "妖精", s1: "Master 8", s2: "Master 12", s3: "-", s4: "Master 13" },
          { name: "卡蒂狗 (洗翠的樣子)", name_en: "Growlithe(Hisuian)", type: "岩石", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" }, { name: "風速狗 (洗翠的樣子)", name_en: "Arcanine(Hisuian)", type: "岩石", s1: "Master 8", s2: "Master 12", s3: "-", s4: "Master 13" },
        ],
        slumbering: [
          { name: "傑尼龜", name_en: "Squirtle", type: "水", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "卡咪龜", name_en: "Wartortle", type: "水", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "水箭龜", name_en: "Blastoise", type: "水", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "穿山鼠", name_en: "Sandshrew", type: "地面", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "穿山王", name_en: "Sandslash", type: "地面", s1: "Ultra 4", s2: "Master 3", s3: "-", s4: "Master 4" }, { name: "小拳石", name_en: "Geodude", type: "岩石", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "隆隆石", name_en: "Graveler", type: "岩石", s1: "Great 3", s2: "Ultra 2", s3: "-", s4: "Ultra 3" }, { name: "小磁怪", name_en: "Magnemite", type: "鋼", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "-" },
          { name: "三合一磁怪", name_en: "Magneton", type: "鋼", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "-" }, { name: "嘟嘟", name_en: "Doduo", type: "飛行", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "嘟嘟利", name_en: "Dodrio", type: "飛行", s1: "Great 5", s2: "Ultra 4", s3: "-", s4: "Ultra 5" }, { name: "卡拉卡拉", name_en: "Cubone", type: "地面", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "嘎啦嘎啦", name_en: "Marowak", type: "地面", s1: "Great 2", s2: "Ultra 1", s3: "-", s4: "Ultra 2" }, { name: "水伊布", name_en: "Vaporeon", type: "水", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
          { name: "小鋸鱷", name_en: "Totodile", type: "水", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Great 2" }, { name: "藍鱷", name_en: "Croconaw", type: "水", s1: "Great 4", s2: "Ultra 3", s3: "-", s4: "Ultra 4" },
          { name: "大力鱷", name_en: "Feraligatr", type: "水", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" }, { name: "皮丘", name_en: "Pichu", type: "電", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 2", s2: "Great 1", s3: "-", s4: "Ultra 1" }, { name: "寶寶丁", name_en: "Igglybuff", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "波克比", name_en: "Togepi", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" }, { name: "樹才怪", name_en: "Sudowoodo", type: "岩石", s1: "Basic 3", s2: "Great 2", s3: "-", s4: "Ultra 1" },
          { name: "烏波", name_en: "Wooper", type: "水", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "沼王", name_en: "Quagsire", type: "水", s1: "Master 1", s2: "Master 5", s3: "-", s4: "Master 6" },
          { name: "水君", name_en: "Suicune", type: "水", s1: "Master 9", s2: "Master 13", s3: "Master 19", s4: "-" }, { name: "幼基拉斯", name_en: "Larvitar", type: "岩石", s1: "Basic 4", s2: "Great 3", s3: "-", s4: "Great 4" },
          { name: "力壯雞", name_en: "Combusken", type: "格鬥", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" }, { name: "火焰雞", name_en: "Blaziken", type: "格鬥", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" },
          { name: "水躍魚", name_en: "Mudkip", type: "水", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "沼躍魚", name_en: "Marshtomp", type: "地面", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "巨沼怪", name_en: "Swampert", type: "地面", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "大嘴娃", name_en: "Mawile", type: "鋼", s1: "Master 3", s2: "Master 7", s3: "-", s4: "Master 8" },
          { name: "青綿鳥", name_en: "Swablu", type: "飛行", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" }, { name: "小果然", name_en: "Wynaut", type: "超能力", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "海豹球", name_en: "Spheal", type: "冰", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Great 1" }, { name: "盆才怪", name_en: "Bonsly", type: "岩石", s1: "Basic 1", s2: "Basic 5", s3: "-", s4: "Great 1" },
          { name: "小福蛋", name_en: "Happiny", type: "一般", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "利歐路", name_en: "Riolu", type: "格鬥", s1: "Basic 3", s2: "Great 2", s3: "-", s4: "Great 3" },
          { name: "自爆磁怪", name_en: "Magnezone", type: "鋼", s1: "Master 7", s2: "Master 11", s3: "Master 17", s4: "-" }, { name: "冰伊布", name_en: "Glaceon", type: "冰", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
          { name: "毛頭小鷹", name_en: "Rufflet", type: "飛行", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "勇士雄鷹", name_en: "Braviary", type: "飛行", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" },
          { name: "寶寶暴龍", name_en: "Tyrunt", type: "岩石", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "怪顎龍", name_en: "Tyrantrum", type: "岩石", s1: "Master 7", s2: "Master 11", s3: "-", s4: "-" },
          { name: "托戈德瑪爾", name_en: "Togedemaru", type: "鋼", s1: "Master 4", s2: "Master 8", s3: "-", s4: "Master 9" }, { name: "古月鳥", name_en: "Cramorant", type: "飛行", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" },
          { name: "毒電嬰", name_en: "Toxel", type: "毒", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" }, { name: "潤水鴨", name_en: "Quaxly", type: "水", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "走鯨", name_en: "Cetoddle", type: "冰", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Master 1" }, { name: "大蔥鴨", name_en: "Farfetch'd", type: "飛行", s1: "Master 3", s2: "Master 7", s3: "-", s4: "Master 8" },
          { name: "土台龜", name_en: "Torterra", type: "地面", s1: "Master 7", s2: "Master 11", s3: "-", s4: "-" }, { name: "猛火猴", name_en: "Monferno", type: "格鬥", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" },
          { name: "烈焰猴", name_en: "Infernape", type: "格鬥", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" }, { name: "波加曼", name_en: "Piplup", type: "水", s1: "Great 1", s2: "Great 5", s3: "-", s4: "Ultra 1" },
          { name: "波皇子", name_en: "Prinplup", type: "水", s1: "Ultra 2", s2: "Master 1", s3: "-", s4: "Master 2" }, { name: "帝王拿波", name_en: "Empoleon", type: "鋼", s1: "Master 7", s2: "Master 11", s3: "-", s4: "Master 12" },
          { name: "摔角鷹人", name_en: "Hawlucha", type: "飛行", s1: "Master 5", s2: "Master 9", s3: "-", s4: "Master 10" },
        ],
      }
    },
    {
      id: "cyan",
      name: "天青沙灘",
      name_en: "Cyan Beach",
      image: "https://www.serebii.net/pokemonsleep/locations/cyanbeach.jpg",
      imageScene: "assets/islands/hd/cyan.webp",
      badgeColor: "#06b6d4",
      unlockGoal: 20,
      unlockGoalText: "登錄 20 種睡姿",
      unlockGoalText_en: "20 Sleep Styles",
      snorlaxMultiplier: "1.25x",
      berriesMode: "fixed",
      favoriteBerries: ["橙橙果","椰木果","桃桃果"],
      favoriteTypes: ["水","飛行","妖精"],
      hasExpertMode: true,
      expertMode: ISLAND_EXPERT_MODES.cyan,
      snorlaxEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Great 1", energy: 36164 }, { rank: "Ultra 1", energy: 122474 }, { rank: "Master 1", energy: 256544 }, { rank: "Master 5", energy: 420363 }, { rank: "Master 10", energy: 735875 }, { rank: "Master 15", energy: 1379432 }, { rank: "Master 20", energy: 3732664 }],
      fullRankEnergyTiers: [{ rank: "Basic 1", energy: 0 }, { rank: "Basic 2", energy: 4822 }, { rank: "Basic 3", energy: 11090 }, { rank: "Basic 4", energy: 18082 }, { rank: "Basic 5", energy: 26520 }, { rank: "Great 1", energy: 36164 }, { rank: "Great 2", energy: 48700 }, { rank: "Great 3", energy: 63889 }, { rank: "Great 4", energy: 81971 }, { rank: "Great 5", energy: 101499 }, { rank: "Ultra 1", energy: 122474 }, { rank: "Ultra 2", energy: 144654 }, { rank: "Ultra 3", energy: 168763 }, { rank: "Ultra 4", energy: 195283 }, { rank: "Ultra 5", energy: 224455 }, { rank: "Master 1", energy: 256544 }, { rank: "Master 2", energy: 291842 }, { rank: "Master 3", energy: 330670 }, { rank: "Master 4", energy: 373381 }, { rank: "Master 5", energy: 420363 }, { rank: "Master 6", energy: 472043 }, { rank: "Master 7", energy: 528891 }, { rank: "Master 8", energy: 591424 }, { rank: "Master 9", energy: 660210 }, { rank: "Master 10", energy: 735875 }, { rank: "Master 11", energy: 819107 }, { rank: "Master 12", energy: 910662 }, { rank: "Master 13", energy: 1018462 }, { rank: "Master 14", energy: 1184155 }, { rank: "Master 15", energy: 1379432 }, { rank: "Master 16", energy: 1709820 }, { rank: "Master 17", energy: 2064310 }, { rank: "Master 18", energy: 2490372 }, { rank: "Master 19", energy: 2994922 }, { rank: "Master 20", energy: 3732664 }],
      drowsyPowerSpawns: [{ count: 3, power: "0+" }, { count: 4, power: "1,574,330" }, { count: 5, power: "3,511,234" }, { count: 6, power: "7,162,381" }, { count: 7, power: "13,488,264" }, { count: 8, power: "30,491,710" }],
      spawns: {
        dozing: [
          { name: "綠毛蟲", name_en: "Caterpie", type: "蟲", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "可達鴨", name_en: "Psyduck", type: "水", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" },
          { name: "喇叭芽", name_en: "Bellsprout", type: "草", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "凱羅斯", name_en: "Pinsir", type: "蟲", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Ultra 4" },
          { name: "壺壺", name_en: "Shuckle", type: "蟲", s1: "Master 1", s2: "Master 5", s3: "Master 11", s4: "Master 6" }, { name: "赫拉克羅斯", name_en: "Heracross", type: "蟲", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Ultra 4" },
          { name: "木守宮", name_en: "Treecko", type: "草", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" }, { name: "森林蜥蜴", name_en: "Grovyle", type: "草", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Ultra 4" },
          { name: "蜥蜴王", name_en: "Sceptile", type: "草", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" }, { name: "溶食獸", name_en: "Gulpin", type: "毒", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" },
          { name: "不良蛙", name_en: "Croagunk", type: "毒", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "毒骷蛙", name_en: "Toxicroak", type: "毒", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Great 4" },
          { name: "骨紋巨聲鱷", name_en: "Skeledirge", type: "幽靈", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" },
        ],
        snoozing: [
          { name: "皮卡丘", name_en: "Pikachu", type: "電", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Great 1" }, { name: "皮皮", name_en: "Clefairy", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Ultra 1" },
          { name: "皮可西", name_en: "Clefable", type: "妖精", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 6" }, { name: "胖丁", name_en: "Jigglypuff", type: "妖精", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Great 1" },
          { name: "胖可丁", name_en: "Wigglytuff", type: "妖精", s1: "Ultra 4", s2: "Master 3", s3: "Master 9", s4: "Master 4" }, { name: "呆呆獸", name_en: "Slowpoke", type: "水", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Ultra 1" },
          { name: "呆殼獸", name_en: "Slowbro", type: "水", s1: "Great 3", s2: "Ultra 2", s3: "Master 3", s4: "Ultra 3" }, { name: "袋獸", name_en: "Kangaskhan", type: "一般", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Master 1" },
          { name: "魔牆人偶", name_en: "Mr. Mime", type: "超能力", s1: "Basic 5", s2: "Great 4", s3: "Ultra 5", s4: "Master 1" }, { name: "百變怪", name_en: "Ditto", type: "一般", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" },
          { name: "伊布", name_en: "Eevee", type: "一般", s1: "Basic 1", s2: "Basic 5", s3: "Ultra 1", s4: "Great 1" }, { name: "呆呆王", name_en: "Slowking", type: "水", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
          { name: "萌虻", name_en: "Cutiefly", type: "妖精", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" }, { name: "蝶結萌虻", name_en: "Ribombee", type: "妖精", s1: "Ultra 1", s2: "Ultra 5", s3: "Master 6", s4: "Master 1" },
          { name: "花療環環", name_en: "Comfey", type: "妖精", s1: "Great 5", s2: "Ultra 4", s3: "Master 5", s4: "Master 1" }, { name: "呆火鱷", name_en: "Fuecoco", type: "火", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 1" },
          { name: "炙燙鱷", name_en: "Crocalor", type: "火", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Master 1" }, { name: "小鍛匠", name_en: "Tinkatink", type: "妖精", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" },
          { name: "巧鍛匠", name_en: "Tinkatuff", type: "妖精", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Master 1" }, { name: "巨鍛匠", name_en: "Tinkaton", type: "妖精", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "-" },
          { name: "木棉球", name_en: "Cottonee", type: "妖精", s1: "Basic 4", s2: "Great 3", s3: "Ultra 4", s4: "Great 4" }, { name: "風妖精", name_en: "Whimsicott", type: "妖精", s1: "Master 5", s2: "Master 9", s3: "Master 15", s4: "Master 10" },
        ],
        slumbering: [
          { name: "傑尼龜", name_en: "Squirtle", type: "水", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" }, { name: "卡咪龜", name_en: "Wartortle", type: "水", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" },
          { name: "水箭龜", name_en: "Blastoise", type: "水", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" }, { name: "哥達鴨", name_en: "Golduck", type: "水", s1: "Great 2", s2: "Ultra 1", s3: "Master 2", s4: "Ultra 2" },
          { name: "水伊布", name_en: "Vaporeon", type: "水", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" }, { name: "小鋸鱷", name_en: "Totodile", type: "水", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Great 1" },
          { name: "藍鱷", name_en: "Croconaw", type: "水", s1: "Great 1", s2: "Great 5", s3: "Master 1", s4: "Ultra 1" }, { name: "大力鱷", name_en: "Feraligatr", type: "水", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
          { name: "皮寶寶", name_en: "Cleffa", type: "妖精", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Ultra 1" }, { name: "寶寶丁", name_en: "Igglybuff", type: "妖精", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" },
          { name: "樹才怪", name_en: "Sudowoodo", type: "岩石", s1: "Basic 1", s2: "Basic 4", s3: "Great 5", s4: "Ultra 1" }, { name: "烏波", name_en: "Wooper", type: "水", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Ultra 1" },
          { name: "沼王", name_en: "Quagsire", type: "水", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" }, { name: "水君", name_en: "Suicune", type: "水", s1: "Master 6", s2: "Master 10", s3: "Master 16", s4: "-" },
          { name: "盆才怪", name_en: "Bonsly", type: "岩石", s1: "Basic 1", s2: "Basic 2", s3: "Great 3", s4: "Great 1" }, { name: "魔尼尼", name_en: "Mime Jr.", type: "超能力", s1: "Basic 1", s2: "Basic 3", s3: "Great 4", s4: "Ultra 1" },
          { name: "毛頭小鷹", name_en: "Rufflet", type: "飛行", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" }, { name: "古月鳥", name_en: "Cramorant", type: "飛行", s1: "Ultra 3", s2: "Master 2", s3: "Master 8", s4: "Master 3" },
          { name: "大蔥鴨", name_en: "Farfetch'd", type: "飛行", s1: "Ultra 5", s2: "Master 4", s3: "Master 10", s4: "Master 5" }, { name: "波加曼", name_en: "Piplup", type: "水", s1: "Basic 3", s2: "Great 2", s3: "Ultra 3", s4: "Great 3" },
          { name: "波皇子", name_en: "Prinplup", type: "水", s1: "Great 4", s2: "Ultra 3", s3: "Master 4", s4: "Ultra 4" }, { name: "帝王拿波", name_en: "Empoleon", type: "鋼", s1: "Master 4", s2: "Master 8", s3: "Master 14", s4: "Master 9" },
          { name: "摔角鷹人", name_en: "Hawlucha", type: "飛行", s1: "Master 2", s2: "Master 6", s3: "Master 12", s4: "Master 7" },
        ],
      }
    },
    ...ISLANDS_STD_DATA
  ];

  const STORAGE_KEY_ISLAND_ID = 'pksleep_active_island_id';
  const STORAGE_KEY_ISLAND_EXPERT = 'pksleep_active_island_expert';
  const STORAGE_KEY_ISLAND_SLEEP_TYPE = 'pksleep_active_island_sleep_type';

  function _hydrateCampsData(data) {
    if (!data) return;
    if (data.ISLAND_EXPERT_MODES) {
      if (typeof ISLAND_EXPERT_MODES === 'object' && ISLAND_EXPERT_MODES !== null) {
        Object.assign(ISLAND_EXPERT_MODES, data.ISLAND_EXPERT_MODES);
      }
      if (ISLANDS_DATA[0] && data.ISLAND_EXPERT_MODES.greengrass) {
        ISLANDS_DATA[0].expertMode = data.ISLAND_EXPERT_MODES.greengrass;
      }
      if (ISLANDS_DATA[1] && data.ISLAND_EXPERT_MODES.cyan) {
        ISLANDS_DATA[1].expertMode = data.ISLAND_EXPERT_MODES.cyan;
      }
    }
    if (Array.isArray(data.ISLANDS_STD_DATA) && ISLANDS_DATA.length <= 2) {
      for (let i = 0; i < data.ISLANDS_STD_DATA.length; i++) {
        ISLANDS_DATA.push(data.ISLANDS_STD_DATA[i]);
      }
    }
    if (typeof _wikiCampsDataHydrated !== 'undefined') _wikiCampsDataHydrated = true;
    if (typeof getSavedIslandId === 'function' && typeof currentIslandId !== 'undefined') {
      currentIslandId = getSavedIslandId();
    }
  }

  // --- 9. 睡姿圖鑑目標資料庫 (Sleep Dex Goals DB) ---
  const SLEEP_STYLE_GOALS_DATA = [
    {
      goal: 570,
      title: '睡姿圖鑑目標 570 種',
      title_en: '570 Sleep Styles Goal',
      rewardText: '解鎖料理鍋容量擴充 (最大 84 / 87 格)',
      rewardText_en: 'Unlock Cooking Pot Expansion (Max 84 / 87)',
      diamonds: 200,
      unlockedPotSize: 84,
      upgradeShardCost: 1450000,
      nextPotSize: 87,
      nextUpgradeShardCost: 1750000
    }
  ];
