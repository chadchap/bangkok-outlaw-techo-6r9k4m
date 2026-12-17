/**
 * BANGKOK OUTLAW · 1/11–1/14 曼谷十虎行動手冊
 * 獨立行程與投票配置檔 (TRIP_DATA) + Firebase Realtime DB 預留接口
 * V1.3 升級：
 * - 人數擴展至 10 人（預留每位兄弟日期與航班欄位，預設留空）
 * - Alco 動態會合規則（1/13 中午加入，加入前 Day 1 / Day 2 所有投票自動減去 Alco -> 9 人制）
 * - 雙版面架構：Admin 總指揮版 + 兄弟專屬投票與固定私人版面
 * - 全站金額統一顯示泰銖 THB / 港幣 HKD（可於 Admin 調整匯率）
 * BUILD v1.3 · BKK OUTLAW
 */

window.FIREBASE_CONFIG = {
  enabled: false, // 填妥以下設定並改為 true 即可升級實時跨機同步
  apiKey: "",
  authDomain: "",
  databaseURL: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
  roomPath: "trips/bkk-outlaw-2027-jan"
};

window.TRIP_DATA = {
  meta: {
    version: "BUILD v1.3.1 · BKK OUTLAW",
    titleEn: "BANGKOK OUTLAW",
    titleZh: "1/11–1/14 曼谷十虎行動手冊",
    subtitle: "4D3N TACTICAL FRONTIER DOSSIER · 10 BROTHERS",
    dates: "2027/01/11 (Mon) – 01/14 (Thu)",
    memberCount: 10,
    defaultThbPerHkd: 4.35, // 1 HKD ≈ 4.35 THB（可於 Admin 版即時微調）
    defaultMembers: [
      { name: "兄弟 1", joinDay: 1, joinNote: "", arriveDate: "", arriveFlight: "", departDate: "", departFlight: "", note: "" },
      { name: "兄弟 2", joinDay: 1, joinNote: "", arriveDate: "", arriveFlight: "", departDate: "", departFlight: "", note: "" },
      { name: "兄弟 3", joinDay: 1, joinNote: "", arriveDate: "", arriveFlight: "", departDate: "", departFlight: "", note: "" },
      { name: "兄弟 4", joinDay: 1, joinNote: "", arriveDate: "", arriveFlight: "", departDate: "", departFlight: "", note: "" },
      { name: "兄弟 5", joinDay: 1, joinNote: "", arriveDate: "", arriveFlight: "", departDate: "", departFlight: "", note: "" },
      { name: "兄弟 6", joinDay: 1, joinNote: "", arriveDate: "", arriveFlight: "", departDate: "", departFlight: "", note: "" },
      { name: "兄弟 7", joinDay: 1, joinNote: "", arriveDate: "", arriveFlight: "", departDate: "", departFlight: "", note: "" },
      { name: "兄弟 8", joinDay: 1, joinNote: "", arriveDate: "", arriveFlight: "", departDate: "", departFlight: "", note: "" },
      { name: "兄弟 9", joinDay: 1, joinNote: "", arriveDate: "", arriveFlight: "", departDate: "", departFlight: "", note: "" },
      { name: "Alco", joinDay: 3, joinNote: "1/13 中午加入", arriveDate: "", arriveFlight: "", departDate: "", departFlight: "", note: "" }
    ]
  },

  hq: {
    name: "Thonglor 9 獨立房泳池＋KTV＋桌球 Party House",
    address: "Thonglor 準確地址待更新",
    mapUrl: "https://maps.google.com/?q=Thonglor+Bangkok",
    note: "大本營戰略核心：9 間獨立房（10 人靈活分房），泳池＋私家 KTV＋美式桌球檯齊備"
  },

  defaultPackingList: [
    "護照正本（有效期 6 個月以上）＋機票／酒店確認單",
    "泰銖現金（建議 THB 15,000–30,000 / 約 HK$3,450–6,900）＋海外免手續費信用卡",
    "泰國 eSIM / 上網卡＋行動電源＋萬能轉插",
    "夜場 Dress Code：長褲、有領衫／裇衫、包趾鞋（忌短褲拖鞋）",
    "泳褲＋太陽眼鏡（Day 2 豪宅泳池派對必備）",
    "解酒丸、腸胃藥、個人常備藥物"
  ],

  days: [
    {
      id: "day1",
      dayNum: 1,
      code: "DAY 1",
      date: "1/11（星期一）",
      theme: "抵達集結 → Thonglor 晚餐 → 東北線夜場",
      icon: "stetson",
      summaryTag: "避開 17:00 放工大塞車 · 20:30 高速直上東北場",
      blocks: [
        {
          id: "d1_arrival",
          dayNum: 1,
          time: "14:00",
          title: "抵達入住 · 機場直奔大本營",
          icon: "stetson",
          type: "info",
          venue: {
            name: "曼谷機場 → Thonglor Party House",
            rating: "HQ",
            hours: "14:00 Check-in",
            phone: "待更新房東聯絡",
            mapUrl: "https://maps.google.com/?q=Thonglor+Bangkok",
            budgetThb: [3500, 4500],
            budgetUnit: "全日包車參考（9人分攤）",
            bestTime: "14:00–15:30 走 Sirat／Chalong Rat 高速公路直達，避開 17:00 放工死塞",
            trafficTip: "Day 1 共 9 位兄弟到步（Alco 1/13 中午加入），連 9 件大喼必須分行李車或兩架大車",
            features: "9 獨立房＋泳池＋KTV＋美式桌球大本營，先分房安頓、沖涼換衫集合",
            mustTry: "入房先 check 齊冷氣、泳池燈及 KTV 音響，順便於附近 7-11 補給冰塊及飲品"
          }
        },
        {
          id: "d1_transport",
          dayNum: 1,
          time: "DAY 1 交通",
          title: "Day 1 交通方案（機場接送＋晚間待機）",
          icon: "horseshoe",
          type: "transport",
          mode: "single",
          subtitle: "留空自選｜建議連晚間包車待機至 02:00（Alco 1/13 加入，本日為 9 人局）",
          options: [
            {
              id: "d1_tr_van",
              name: "預計包車（建議 1 架 10 座 Van＋1 架行李車）",
              tag: "強烈建議",
              budgetThb: [4000, 5500],
              budgetUnit: "總車資參考",
              desc: "連行李直達＋晚上去 Palazzo Club 待機至 02:00 零壓力"
            },
            {
              id: "d1_tr_two7",
              name: "兩架 7 座車",
              tag: "彈性分組",
              budgetThb: [3600, 4800],
              budgetUnit: "兩車總計參考",
              desc: "4–5 人一架配行李，彈性調度但須夾齊上落車時間"
            },
            {
              id: "d1_tr_custom",
              name: "自由填寫",
              tag: "自訂方案",
              isCustom: true,
              placeholder: "輸入你嘅交通建議（例如：邊個識司機／包幾點）..."
            }
          ]
        },
        {
          id: "d1_dinner",
          dayNum: 1,
          time: "18:00",
          title: "首晚晚餐（二選一投票）",
          icon: "stetson",
          type: "poll",
          mode: "single",
          subtitle: "Thonglor 本區食飯，完全避開 17:30–20:00 Sukhumvit 跨區死塞",
          options: [
            {
              id: "d1_din_supanniga",
              name: "Supanniga Eating Room (Thonglor)",
              tag: "米芝蓮人氣泰菜",
              rating: "4.4",
              hours: "10:00–22:00",
              phone: "091 774 9808",
              mapUrl: "https://maps.google.com/maps?cid=10423637570020447035",
              budgetThb: [900, 1500],
              budgetUnit: "人均預算",
              bestTime: "18:00 準時入座（米芝蓮熱門店，19:00 後易爆滿）",
              trafficTip: "Thonglor 本區食飯，距離大本營僅 5–10 分鐘，完美避開 17:30–20:00 Sukhumvit 跨區死塞",
              features: "兩層高摩登泰菜館，氣氛有格調且上菜穩陣，適合大圍圍檯共享多款東部傳統名菜",
              mustTry: "魚露炒椰菜（Ka Lum Tod Nam Pla Dee）、蟹肉紅咖哩（Gaeng Crab Meat Bai Cha Plu）、青咖哩烤伊善和牛、蟹肉 Pad Thai",
              revolverScores: [
                { label: "服務", score: 4 },
                { label: "硬件", score: 4 },
                { label: "性價比", score: 4 },
                { label: "順路度", score: 5 },
                { label: "食物", score: 5 }
              ],
              reviewSummary: "米芝蓮必比登多年常客，魚露炒椰菜鑊氣十足、蟹肉紅咖哩足料惹味，完全冇遊客店敷衍感。侍應熟手英文好，大檯上菜快，唯一係 19:00 後極爆，準時 18:00 訂位最穩陣。"
            },
            {
              id: "d1_din_shoutaian",
              name: "YAKINIKU MASTER SHOUTAIAN（Hotel Nikko Thonglor 3/F）",
              tag: "4.9 分 A5 和牛包廂",
              rating: "4.9",
              hours: "17:00–22:30",
              phone: "062 554 2981",
              mapUrl: "https://maps.google.com/maps?cid=4534051280021362908",
              budgetThb: [2500, 4500],
              budgetUnit: "人均預算",
              bestTime: "18:00 訂獨立包廂（適合兄弟團高質食肉墊胃）",
              trafficTip: "位於 Thonglor 核心 Hotel Nikko 3/F，同區零跨區塞車，食完落大堂直接上包車出發夜場",
              features: "評分高達 4.9 頂級日式燒肉，設有獨立私密包廂與專業烤肉服務，墊胃一流",
              mustTry: "松阪 A5 黑毛和牛特上里肌、花咲厚切牛舌（Cut Like a Flower）、入口即溶 A5 和牛漢堡扒",
              revolverScores: [
                { label: "服務", score: 5 },
                { label: "硬件", score: 5 },
                { label: "性價比", score: 4 },
                { label: "順路度", score: 5 },
                { label: "食物", score: 5 }
              ],
              reviewSummary: "Google 4.9 分口碑極硬，A5 松阪和牛油花細膩、花咲厚切牛舌彈牙多汁，入口即溶和牛漢堡扒係必試亮點。酒店 3 樓包廂私密度極高且專人代烤，兄弟團食肉墊胃一流。"
            }
          ]
        },
        {
          id: "d1_night",
          dayNum: 1,
          time: "20:30 → 21:15",
          title: "首晚主場夜場（三選一投票）",
          icon: "saloon",
          type: "poll",
          mode: "single",
          subtitle: "20:00 後塞車明顯紓緩，經 Chalong Rat 高速公路直上東北面",
          options: [
            {
              id: "d1_ng_palazzo",
              name: "Palazzo Club（主場首選）",
              tag: "東北大場 · 開到 02:00",
              isRecommended: true,
              rating: "4.8",
              hours: "20:00–02:00",
              phone: "081 991 6597",
              address: "18, 15 Prasert-Manukit Rd, Nawamin, Bueng Kum, Bangkok 10240",
              mapUrl: "https://maps.google.com/maps?cid=10440065088360945263",
              budgetThb: [5000, 15000],
              budgetUnit: "人均預算",
              bestTime: "21:30–01:00（Live Band 與本地歌手駐唱高峰）",
              trafficTip: "20:30 出發經 Chalong Rat 高速公路直上東北面；強烈建議第一日包車連待機至 02:00，散場唔使周街截車",
              features: "大舞台 Live Band＋大螢幕 VIP KTV 包廂＋DARTSLIVE2 飛鏢機（附預留 VIP 包廂相簿位）",
              mustTry: "VIP 包廂威士忌開瓶套餐（落單前講清開瓶價與入房人數，每轉核單，避免帳單誤會）",
              revolverScores: [
                { label: "服務", score: 5 },
                { label: "硬件", score: 5 },
                { label: "性價比", score: 4 },
                { label: "順路度", score: 3 },
                { label: "氣氛", score: 5 }
              ],
              reviewSummary: "曼谷北面新派旗艦大場，金色燈幕主舞台配 Live Band 現場感炸裂，VIP 房大螢幕 KTV 連飛鏢機齊全且本地客為主夠地道。唯一扣分係車程較遠，務必包車待機並每轉核單。",
              hasGallerySlot: true,
              gallerySlots: [
                { id: "palazzo_1", label: "VIP 01 · 大螢幕 KTV" },
                { id: "palazzo_2", label: "STAGE · Live Band" },
                { id: "palazzo_3", label: "DARTS · 飛鏢專區" }
              ]
            },
            {
              id: "d1_ng_elite",
              name: "Elite Club Thonglor 13（零塞車同區備選）",
              tag: "同區 5 分鐘 · 零塞車",
              rating: "4.6",
              hours: "20:00–00:00",
              phone: "095 487 5904",
              mapUrl: "https://maps.google.com/maps?cid=13515137079914631586",
              budgetThb: [4000, 10000],
              budgetUnit: "人均預算",
              bestTime: "20:30–23:30（留意午夜 12 點關門，唔好太遲入場）",
              trafficTip: "位於 Thonglor 13 巷，距離大本營及晚餐地點極近，100% 零塞車免上高速",
              features: "Thonglor 13 巷 5 層樓逾 40 間 VIP KTV＋桌球房，裝潢豪華、私密度高",
              mustTry: "VIP 桌球＋KTV 聯房開瓶套組，適合首晚唔想坐長車嘅輕鬆暖身局",
              revolverScores: [
                { label: "服務", score: 4 },
                { label: "硬件", score: 5 },
                { label: "性價比", score: 4 },
                { label: "順路度", score: 5 },
                { label: "氣氛", score: 4 }
              ],
              reviewSummary: "Thonglor 13 巷 5 層樓老牌高質會所，40+ 間 VIP KTV 連桌球房私密度高、女仔質素企理。離大本營 5 分鐘完全零塞車，最大限制係午夜 12 點關門，適合首晚早場暖身。"
            },
            {
              id: "d1_ng_klub25",
              name: "Klub25 Thonglor（同區私密備選）",
              tag: "同區私密 VIP",
              rating: "4.7",
              hours: "20:00–00:00",
              phone: "092 386 6321",
              mapUrl: "https://maps.google.com/maps?cid=11088967853695658612",
              budgetThb: [4000, 10000],
              budgetUnit: "人均預算",
              bestTime: "20:30–23:30（留意午夜 12 點關門）",
              trafficTip: "位於 Thonglor 25 巷同區內，飯後 5–10 分鐘直達，完全免跨區塞車",
              features: "Thonglor 25 巷精品紳士會所，集 Live Band＋DJ＋私密 VIP 房於一身",
              mustTry: "私密 VIP 房精選威士忌開瓶與佐酒拼盤，結束後 5 分鐘返大本營續攤",
              revolverScores: [
                { label: "服務", score: 5 },
                { label: "硬件", score: 4 },
                { label: "性價比", score: 4 },
                { label: "順路度", score: 5 },
                { label: "氣氛", score: 5 }
              ],
              reviewSummary: "前身 Krystal 班底升級，場地較精緻私密但晚晚有現場駐唱＋DJ，互動氣氛比巨場更貼身，入會或開瓶彈性高。同區 5 分鐘直達零塞車，同樣要留意 00:00 準時收場。"
            }
          ]
        }
      ]
    },

    {
      id: "day2",
      dayNum: 2,
      code: "DAY 2",
      date: "1/12（星期二）",
      theme: "100% Thonglor 零跨區塞車 → 豪宅 House Party",
      icon: "saddle",
      summaryTag: "全日鎖定 Thonglor · 解酒溫泉＋豪宅私人派對",
      blocks: [
        {
          id: "d2_spa",
          dayNum: 2,
          time: "12:30",
          title: "午後解酒回血（同區 5–10 分鐘車程）",
          icon: "saddle",
          type: "info",
          venue: {
            name: "Let’s Relax Onsen and Spa (Thonglor)",
            rating: "4.5",
            hours: "10:00–00:00",
            phone: "02 042 8045",
            mapUrl: "https://maps.google.com/maps?cid=2383269205410569836",
            budgetThb: [1800, 2600],
            budgetUnit: "人均（溫泉＋按摩）",
            bestTime: "12:30–15:00（午間人流較少，先浸日式礦物溫泉解酒再做深層泰式按摩，9 人必須提前預約）",
            trafficTip: "100% Thonglor 同區 5–10 分鐘車程，完全零跨區塞車；浸完直接返大本營籌備 House Party",
            features: "全曼谷規模最大日式礦物溫泉館（碳酸泉、絹湯、冷水池、岩盤浴、桑拿）＋獨立泰式按摩房",
            mustTry: "Onsen 全日湯池＋90–120 分鐘深層泰式按摩／熱石推油，療程後免費享用招牌芒果糯米飯",
            revolverScores: [
              { label: "服務", score: 4 },
              { label: "硬件", score: 5 },
              { label: "性價比", score: 5 },
              { label: "順路度", score: 5 },
              { label: "氣氛", score: 5 }
            ],
            reviewSummary: "曼谷解酒回血神級去處，日式碳酸泉、冷水池、桑拿與岩盤浴乾淨企理，浸完再按 90 分鐘泰式按摩即刻滿血復活。同區 5 分鐘即達，大團必須提前預約午間避開傍晚人潮。"
          }
        },
        {
          id: "d2_party",
          dayNum: 2,
          time: "18:30",
          title: "Airbnb House Party 遊玩設備與節目（可多選投票）",
          icon: "saddle",
          type: "poll",
          mode: "multi",
          subtitle: "一按即投票，可多選最想玩嘅大本營派對裝備與駐場服務（本日 9 人局）",
          complianceAlert: "合規提醒：事前務必核對房東訪客登記人數上限與泳池宵禁音量規定，避免被扣按金或投訴。",
          options: [
            {
              id: "d2_hp_pool",
              name: "泳池夜間派對（防水藍牙音響＋泳池燈光＋浮床）",
              tag: "大本營必玩",
              budgetThb: [0, 1500],
              budgetUnit: "全場冰塊飲品雜費",
              desc: "夜晚開齊泳池燈光＋重低音防水喇叭，威士忌啤水邊浸邊吹水"
            },
            {
              id: "d2_hp_pooltable",
              name: "美式桌球淘汰賽（自訂彩池／輸家飲酒規矩）",
              tag: "兄弟內戰",
              budgetThb: [500, 1000],
              budgetUnit: "建議每人彩池",
              desc: "抽籤分組單敗淘汰，設冠軍彩池與罰飲規矩炒熱全場"
            },
            {
              id: "d2_hp_ktv",
              name: "私人 KTV 廣東話＋泰文熱歌專場",
              tag: "零時限開咪",
              budgetThb: [0, 0],
              budgetUnit: "大本營免費設施",
              desc: "大本營獨立隔音 K 房，經典廣東話男團金曲＋泰文派對歌輪唱"
            },
            {
              id: "d2_hp_chef",
              name: "外聘正規私廚 BBQ／泰式海鮮外燴到會",
              tag: "到會加購",
              budgetThb: [12000, 22000],
              budgetUnit: "全場參考（9人分）",
              desc: "直送大頭蝦、燒肉串、冬陰功與炭火 BBQ，免出門迫餐廳"
            },
            {
              id: "d2_hp_bartender",
              name: "聘請正規駐場調酒師（Free-flow 雞尾酒＋威士忌冰球）",
              tag: "酒局升級",
              budgetThb: [8000, 15000],
              budgetUnit: "全場參考（9人分）",
              desc: "專業調酒師上門即調 Old Fashioned、Whiskey Sour 及手工圓冰"
            },
            {
              id: "d2_hp_dj",
              name: "聘請正規派對 DJ 駐場打碟（20:00–23:00）",
              tag: "3 小時電音",
              budgetThb: [6000, 12000],
              budgetUnit: "全場參考（9人分）",
              desc: "20:00–23:00 黃金 3 小時打碟暖場，23:00 準時收細聲量配合宵禁"
            }
          ]
        },
        {
          id: "d2_transport",
          dayNum: 2,
          time: "DAY 2 交通",
          title: "Day 2 交通方案（全日 Thonglor 區內）",
          icon: "horseshoe",
          type: "transport",
          mode: "single",
          subtitle: "留空自選｜全日同區活動，無須包全日大車",
          options: [
            {
              id: "d2_tr_grab",
              name: "同區 Grab",
              tag: "最慳最爽",
              budgetThb: [300, 600],
              budgetUnit: "多車來回總計",
              desc: "去 Let’s Relax 分車叫 Grab 5–10 分鐘搞掂"
            },
            {
              id: "d2_tr_walk",
              name: "步行",
              tag: "順便醒酒",
              budgetThb: [0, 0],
              budgetUnit: "免費",
              desc: "視乎大本營實際巷口距離，短途散步直達"
            },
            {
              id: "d2_tr_novan",
              name: "唔包車",
              tag: "省預算",
              budgetThb: [0, 0],
              budgetUnit: "省下包車費",
              desc: "Day 2 唔請司機，把包車預算留畀 Day 1 / Day 3 夜場"
            }
          ]
        }
      ]
    },

    {
      id: "day3",
      dayNum: 3,
      code: "DAY 3",
      date: "1/13（星期三）",
      theme: "Alco 中午會合十虎齊腳 → 24 BLVD 晚餐 → 六選一終極夜",
      icon: "saloon",
      summaryTag: "1/13 中午起十人齊腳 · 24 BLVD 推介晚餐＋6 大夜場方案任投",
      blocks: [
        {
          id: "d3_dinner",
          dayNum: 3,
          time: "19:00",
          title: "Day 3 晚餐推介（二選一投票 · 十虎齊腳）",
          icon: "stetson",
          type: "poll",
          mode: "single",
          subtitle: "主推 Sukhumvit 24 巷最火 24 BLVD（食完可零車程直上樓上 Clubbing），或按中選夜場順路開餐",
          options: [
            {
              id: "d3_din_24blvd",
              name: "24 BLVD（Sukhumvit Soi 24 · 本日強烈推介）",
              tag: "多國菜庭園＋DJ 暖場",
              isRecommended: true,
              rating: "4.6",
              hours: "07:00–02:00（晚市 18:00–01:30）",
              phone: "02 260 8000（The Davis）",
              address: "88/2, 88/9 Sukhumvit Soi 24, Khlong Toei, Bangkok 10110",
              mapUrl: "https://maps.google.com/?q=24+BLVD+Sukhumvit+24+Bangkok",
              budgetThb: [1200, 2500],
              budgetUnit: "人均預算",
              bestTime: "19:00–21:30（20:00 起現場 DJ 暖場，氣氛由 Chill 慢慢升溫至派對模式，10 人建議預訂大檯）",
              trafficTip: "由 Thonglor 搭 BTS 1 個站到 Phrom Phong 或搭車約 8–10 分鐘即達；食完行上 2 樓就係 Upper House、行 1 分鐘到 BACCARAT，完全零轉場塞車",
              features: "2025–2026 曼谷最紅歐陸式露天餐飲聚腳點，集合日、泰、西班牙、韓、意式多間人氣餐廳＋Wine on Tap 酒吧＋TrackMan 高爾夫 KTV 房",
              mustTry: "Hone 炭火串燒與和牛牛舌意粉、Not in Bangkok 鑊氣泰菜、Beso Beso 西班牙火腿與 Tacos、PICHÉ Wine on Tap",
              revolverScores: [
                { label: "服務", score: 4 },
                { label: "硬件", score: 5 },
                { label: "性價比", score: 4 },
                { label: "順路度", score: 5 },
                { label: "食物", score: 5 }
              ],
              reviewSummary: "Sukhumvit 24 巷超人氣露天潮流聚腳點，10 位兄弟坐埋一張大檯可以橫掃日泰西韓多國菜，晚上 8 點有 DJ 暖場兼靚女雲集，食完直接上 2 樓 Clubbing 無縫接軌。"
            },
            {
              id: "d3_din_corridor",
              name: "按中選夜場走廊順路開餐（Pracha Uthit / Thonglor / 大本營外燴）",
              tag: "配合夜場動線",
              budgetThb: [1000, 2200],
              budgetUnit: "人均參考",
              desc: "如當晚投中 THE PIMP／Palazzo 可於東北線順路食飯；若投中 House Party 則直接於大本營叫私廚／海鮮外燴"
            }
          ]
        },
        {
          id: "d3_corridor",
          dayNum: 3,
          time: "21:00 → 04:00",
          title: "終極夜主場決策（六選一投票 · 十虎齊腳）",
          icon: "saloon",
          type: "poll",
          mode: "single",
          subtitle: "Alco 1/13 中午正式會合！6 大方案任投：大場／電音／24 巷 Clubbing／再戰 Palazzo／豪宅 House Party",
          options: [
            {
              id: "d3_cor_24club",
              name: "走廊 D（24 BLVD 周邊 Clubbing）：Upper House (2/F) ＋ BACCARAT",
              tag: "食完 24 BLVD 零車程直落",
              isRecommended: true,
              rating: "4.6",
              hours: "21:30–02:00+",
              phone: "080 979 9958（BACCARAT）",
              address: "2/F 24 BLVD & 88 Sukhumvit Soi 24, Khlong Toei, Bangkok",
              mapUrl: "https://maps.google.com/?q=Upper+House+24+BLVD+Sukhumvit+24+Bangkok",
              budgetThb: [2500, 6000],
              budgetUnit: "人均 VIP 檯／開瓶",
              bestTime: "22:00–02:00（Upper House 午夜最旺，食完 24 BLVD 步行 0–1 分鐘直落）",
              trafficTip: "100% 零塞車！Upper House 就在 24 BLVD 樓上 2/F，旁邊步行 1 分鐘即達 BACCARAT 及 GOT，散場回 Thonglor 僅 8 分鐘",
              features: "Upper House（4.6 分）主打高質 Hip-Hop / R&B / House 紅調精品夜店；隔籬 BACCARAT（4.4 分）係 Phrom Phong 頂級型格俱樂部，靚女與潮人密度極高",
              mustTry: "Upper House 開瓶套組（單瓶 THB 1,900／約 HK$437 起；VIP 檯套餐 THB 16,500／約 HK$3,795 起，10 人分極抵玩）或轉場 BACCARAT 繼續開檯",
              revolverScores: [
                { label: "服務", score: 4 },
                { label: "硬件", score: 5 },
                { label: "性價比", score: 4 },
                { label: "順路度", score: 5 },
                { label: "氣氛", score: 5 }
              ],
              reviewSummary: "同 24 BLVD 晚餐完美零距離接軌！2 樓 Upper House 燈光音樂極具都會質感，行多兩步仲有 BACCARAT 同 GOT 掃場，10 人開 VIP 檯分帳抵玩又唔使長途搭車。"
            },
            {
              id: "d3_cor_palazzo",
              name: "Palazzo Club（東北大場再戰 · Alco 首戰必體驗）",
              tag: "4.8 分主場 · 開到 02:00",
              rating: "4.8",
              hours: "20:00–02:00",
              phone: "081 991 6597",
              address: "18, 15 Prasert-Manukit Rd, Nawamin, Bueng Kum, Bangkok 10240",
              mapUrl: "https://maps.google.com/maps?cid=10440065088360945263",
              budgetThb: [5000, 15000],
              budgetUnit: "人均預算",
              bestTime: "21:30–01:00（Live Band 與本地歌手駐唱高峰，適合帶 1/13 加入嘅 Alco 一齊體驗）",
              trafficTip: "20:30 後經 Chalong Rat 高速公路直上東北面；10 人強烈建議包車待機至 02:00 接返大本營",
              features: "大舞台 Live Band＋大螢幕 VIP KTV 包廂＋DARTSLIVE2 飛鏢機，Day 1 玩得過癮或想帶 Alco 朝聖首選",
              mustTry: "10 人大 VIP 包廂威士忌開瓶套餐（落單前講清開瓶價與入房人數，每轉核單）",
              revolverScores: [
                { label: "服務", score: 5 },
                { label: "硬件", score: 5 },
                { label: "性價比", score: 4 },
                { label: "順路度", score: 3 },
                { label: "氣氛", score: 5 }
              ],
              reviewSummary: "曼谷北面新派旗艦大場，金色燈幕主舞台配 Live Band 現場感炸裂，VIP 房大螢幕 KTV 連飛鏢機齊全。帶 1/13 先到步嘅 Alco 一齊十虎齊腳開大房最夠氣勢。"
            },
            {
              id: "d3_cor_houseparty",
              name: "Thonglor 大本營 House Party（十虎齊腳豪宅終極夜）",
              tag: "零塞車 · 10 人包場狂歡",
              rating: "HQ",
              hours: "20:00–無時限",
              phone: "大本營自訂外燴／DJ",
              address: "Thonglor 9 獨立房泳池＋KTV＋桌球 Party House",
              mapUrl: "https://maps.google.com/?q=Thonglor+Bangkok",
              budgetThb: [1500, 4000],
              budgetUnit: "人均（酒水＋外燴／DJ 分攤）",
              bestTime: "20:00–深夜（食完 24 BLVD 返大本營續攤，或者全日直接喺屋企開 Party）",
              trafficTip: "零塞車、零散場煩惱！飲大咗行兩步直接返自己獨立房瞓，最啱 10 人齊腳最後一晚盡興吹水",
              features: "私人泳池夜間派對＋10 人美式桌球大賽＋獨立隔音 KTV 任唱，可加購私廚海鮮 BBQ、駐場調酒師或 DJ（23:00 配合宵禁收細聲量）",
              mustTry: "自購免稅威士忌／香檳＋泰式燒烤海鮮到會＋10 人桌球終極彩池淘汰賽",
              revolverScores: [
                { label: "服務", score: 4 },
                { label: "硬件", score: 5 },
                { label: "性價比", score: 5 },
                { label: "順路度", score: 5 },
                { label: "氣氛", score: 5 }
              ],
              reviewSummary: "十虎齊腳最後一晚返大本營自己主場最自由！泳池、桌球、KTV 一應俱全，酒水自己買平過出面大場幾倍，唔使趕關門亦唔怕塞車，飲到幾夜都零壓力。"
            },
            {
              id: "d3_cor_a",
              name: "走廊 A（東北大場終極夜）：Pracha Uthit 晚餐 → THE PIMP CLUB BANGKOK",
              tag: "開到 03:00 巨場",
              rating: "4.4",
              hours: "20:00–03:00",
              phone: "087 360 3666",
              address: "496 Soi Rotchanamin, Wang Thonglang, Bangkok",
              mapUrl: "https://maps.google.com/maps?cid=17270372873839396802",
              budgetThb: [6000, 18000],
              budgetUnit: "人均預算",
              bestTime: "21:30–02:30（每晚 3 隊 Live Band 輪唱，開到凌晨 3 點終極場）",
              trafficTip: "同走廊先於 Pracha Uthit 區食晚飯再順路轉場，20:00 後走高速往東北線，杜絕跨區折返塞車",
              features: "全曼谷殿堂級巨場：每晚 3 隊 Live Band＋16 間主題 VIP／DJ 派對房／室內泳池房",
              mustTry: "預訂 VIP DJ 派對房或室內泳池房開瓶狂歡，感受十虎齊腳最後一晚終極氣場",
              revolverScores: [
                { label: "服務", score: 4 },
                { label: "硬件", score: 5 },
                { label: "性價比", score: 3 },
                { label: "順路度", score: 3 },
                { label: "氣氛", score: 5 }
              ],
              reviewSummary: "全城殿堂級終極大場，每晚 3 隊 Live Band 輪番炸場兼開到凌晨 3 點，16+ 間主題 VIP 房連室內泳池區最適合 10 人男團包房玩盡。消費屬曼谷頂級，落單講清套餐價可免超支。"
            },
            {
              id: "d3_cor_b",
              name: "走廊 B（Thonglor–RCA 潮人電音線）：Thonglor 晚餐 → Spaceplus Bangkok (RCA)",
              tag: "百大電音 · 開到 04:00",
              rating: "4.5",
              hours: "21:00–04:00",
              phone: "098 222 6978",
              address: "31/10 3rd Floor, RCA Plaza, Soi Phetchaburi 47, Huai Khwang, Bangkok",
              mapUrl: "https://maps.google.com/maps?cid=12200658260674221740",
              budgetThb: [2500, 6000],
              budgetUnit: "人均 VIP 檯分帳",
              bestTime: "19:30 Thonglor / 24 BLVD 晚餐 → 22:30–03:30 Spaceplus Bangkok (RCA) 電音高峰",
              trafficTip: "22:30 後 Phetchaburi 路路面暢通，由 Thonglor／Phrom Phong 順路北上 RCA 僅約 10–15 分鐘車程（已移除永久結業嘅 Status Thonglor）",
              features: "DJ Mag 百大級電音 Superclub：太空科幻主廳、L-Acoustics 頂尖音響、360 度燈光及超大型 VIP KTV 派對房",
              mustTry: "提前預約主廳前排 VIP 檯威士忌／香檳開瓶套組，亦設獨立 20–30 人大型 KTV 房",
              revolverScores: [
                { label: "服務", score: 4 },
                { label: "硬件", score: 5 },
                { label: "性價比", score: 4 },
                { label: "順路度", score: 4 },
                { label: "氣氛", score: 5 }
              ],
              reviewSummary: "DJ Mag 百大電音場，太空裝潢配 L-Acoustics 音響與 360 度燈光，開到凌晨 4 點愈夜愈癲。22:30 後由 Thonglor 去 RCA 僅 10 分鐘，開 VIP 檯最爽。"
            },
            {
              id: "d3_cor_c",
              name: "走廊 C（Sukhumvit 沿線經典紅燈區）：Soi 11 晚餐 → Nana Plaza／Soi Cowboy",
              tag: "BTS 零塞車經典線",
              rating: "4.5",
              hours: "20:00–02:00",
              phone: "現場即興免預約",
              mapUrl: "https://maps.google.com/?q=Nana+Plaza+Bangkok",
              budgetThb: [1500, 4000],
              budgetUnit: "人均預算",
              bestTime: "21:00–01:00（霓虹燈全亮、場內氣氛最高漲時段）",
              trafficTip: "由 Thonglor／Phrom Phong 搭 BTS 直出 Nana／Asok，再步行或搭 BTS 一站往返 Soi 11、Nana Plaza 及 Soi Cowboy，徹底避開 Sukhumvit 路面死塞",
              features: "Sukhumvit Soi 11 國際餐酒館微醺＋曼谷最具代表性三層霓虹 Nana Plaza 與 Soi Cowboy 步行街",
              mustTry: "Soi 11 高空酒吧／泰西融合晚餐墊胃，再輕鬆掃場經典 Go-Go Bar 暢飲",
              revolverScores: [
                { label: "服務", score: 4 },
                { label: "硬件", score: 3 },
                { label: "性價比", score: 5 },
                { label: "順路度", score: 5 },
                { label: "氣氛", score: 5 }
              ],
              reviewSummary: "曼谷最經典不敗紅燈區動線，Soi 11 醫肚微醺後步行或 BTS 一站掃場 Nana Plaza 同 Soi Cowboy，100% 無視地面塞車，入場彈性大、豐儉由人，勝在即興零壓力。"
            }
          ]
        },
        {
          id: "d3_transport",
          dayNum: 3,
          time: "DAY 3 交通",
          title: "Day 3 交通方案（10 人出行）",
          icon: "horseshoe",
          type: "transport",
          mode: "single",
          subtitle: "留空自選｜去 THE PIMP / Palazzo 建議包車待機；去 24 BLVD / RCA 適用 Grab 或 BTS",
          options: [
            {
              id: "d3_tr_van",
              name: "10 座包車待機（或 13 座大 Van）",
              tag: "PIMP / Palazzo 必備",
              budgetThb: [3800, 5000],
              budgetUnit: "全晚待機參考",
              desc: "10 人直上東北面＋待機至 03:00 安全接返大本營"
            },
            {
              id: "d3_tr_grab",
              name: "兩至三架 Grab",
              tag: "24 BLVD / RCA 適用",
              budgetThb: [800, 1400],
              budgetUnit: "來回總計參考",
              desc: "Thonglor 去 24 BLVD 或 RCA 僅 8–12 分鐘，分車即叫即走"
            },
            {
              id: "d3_tr_bts",
              name: "BTS＋步行（或留守大本營零車費）",
              tag: "24 巷 / 紅燈區 / House Party",
              budgetThb: [70, 100],
              budgetUnit: "人均來回車費",
              desc: "Thonglor 站 1 站即達 Phrom Phong (24 BLVD) 或直出 Asok/Nana，無視塞車"
            }
          ]
        }
      ]
    },

    {
      id: "day4",
      dayNum: 4,
      code: "DAY 4",
      date: "1/14（星期四）",
      theme: "退房 → Thonglor 早午餐＋手信 → 機場返港",
      icon: "horseshoe",
      summaryTag: "11:00 Check-out · 提早 3 小時出發避開午後市區車龍",
      blocks: [
        {
          id: "d4_checkout",
          dayNum: 4,
          time: "11:00",
          title: "退房整裝 → 早午餐＋手信 → 機場返港",
          icon: "horseshoe",
          type: "info",
          venue: {
            name: "Thonglor Check-out → Suvarnabhumi Airport (BKK)",
            rating: "DEPART",
            hours: "11:00 Check-out",
            phone: "02 132 1888（BKK 機場熱線）",
            mapUrl: "https://maps.google.com/?q=Suvarnabhumi+Airport+Bangkok",
            budgetThb: [600, 1200],
            budgetUnit: "早午餐人均參考",
            bestTime: "11:00 準時 Check-out → 11:30–13:30 Thonglor 早午餐＋買手信 → 起飛前 3 小時出發往機場",
            trafficTip: "提早 3 小時由 Thonglor 上 Motorway 直往機場，避開午後市區突發車龍及機場出境排隊高峰",
            features: "退房前核對護照、充電線、泳褲及押金退還；10 人行李按回程航班統一安排機場車",
            mustTry: "Thonglor 精品咖啡早午餐（Roast / Toby’s 等）、Big C／Tops 掃貨手信（手標茶、芒果乾、鼻通、冬陰功醬）"
          }
        },
        {
          id: "d4_transport",
          dayNum: 4,
          time: "DAY 4 交通",
          title: "Day 4 回程機場交通方案（10 人連行李）",
          icon: "horseshoe",
          type: "transport",
          mode: "single",
          subtitle: "留空自選｜回程手信行李增加，務必預留足夠行李空間",
          options: [
            {
              id: "d4_tr_van",
              name: "10–13 座機場專車＋行李車",
              tag: "最穩陣",
              budgetThb: [2800, 4200],
              budgetUnit: "總車資參考",
              desc: "10 人＋滿載手信大喼一車過直達離境大堂"
            },
            {
              id: "d4_tr_two7",
              name: "兩至三架 7 座車（按航班分批）",
              tag: "彈性分車",
              budgetThb: [2400, 3800],
              budgetUnit: "總車資參考",
              desc: "如各人航班時間不同可分批先後出發往機場"
            },
            {
              id: "d4_tr_custom",
              name: "自由填寫",
              tag: "自訂方案",
              isCustom: true,
              placeholder: "輸入回程交通／航班分工備註..."
            }
          ]
        }
      ]
    }
  ],

  intelAlerts: {
    verifiedDate: "2026 年 12 月核實",
    closedVenues: [
      { name: "Status Thonglor", status: "已永久結業", note: "切勿前往，Day 3 走廊 B 已更新改去 Spaceplus Bangkok (RCA)" },
      { name: "M Club", status: "已結業", note: "切勿前往，免白行浪費黃金夜場時間" },
      { name: "The Harem", status: "已結業", note: "切勿前往，網上舊攻略已過時" },
      { name: "The Play", status: "已結業", note: "切勿前往，現場已停止營業" },
      { name: "Dubai Luxury Club", status: "已結業", note: "切勿前往，已結業" }
    ],
    closedDays: [
      {
        name: "CZECH Club (Ekkamai)",
        status: "逢星期一公休",
        note: "Day 1（1/11 星期一）唔適用，如想加插只限 Day 2 或 Day 3"
      }
    ]
  },

  youtuberRefs: [
    {
      creator: "桑尼",
      tag: "曼谷夜生活實測",
      title: "桑尼｜曼谷夜生活與泰式娛樂實測合集",
      desc: "出發前參考真實場內氣氛、消費預算與避坑心得（YouTube 實測搜尋直達）",
      url: "https://www.youtube.com/results?search_query=%E6%A1%91%E5%B0%BC+%E6%9B%BC%E8%B0%B7+%E5%A4%9C%E7%94%9F%E6%B4%BB"
    },
    {
      creator: "S教練",
      tag: "老司機攻略 · Soi 11",
      title: "S教練夜生活指南｜曼谷素坤逸 11 巷與夜場深度攻略",
      desc: "實拍 Sukhumvit 11 巷夜生活街區與曼谷玩法拆解，走廊 C 出發前必睇",
      url: "https://www.youtube.com/watch?v=-_hXprEwLrY",
      channelUrl: "https://www.youtube.com/@S%E6%95%99%E7%BB%83%E7%9A%84%E5%A4%9C%E7%94%9F%E6%B4%BB%E6%8C%87%E5%8D%97"
    },
    {
      creator: "小黃Tim-Huang",
      tag: "RCA · THE PIMP 實拍",
      title: "小黃Tim-Huang｜曼谷本地 KTV、RCA 夜店與 PIMP 夜總會攻略",
      desc: "一條片睇晒本地 KTV、RCA 潮人夜場同 THE PIMP 真實玩法與開支",
      url: "https://www.youtube.com/watch?v=edFVtKr8jGE",
      channelUrl: "https://www.youtube.com/@Tim-Huang91/videos"
    },
    {
      creator: "高哥遊世界",
      tag: "曼谷現場實景",
      title: "高哥遊世界 Mr. Gao Travels｜曼谷旅居實況與現場紀錄",
      desc: "一鏡到底直擊曼谷市區人流與夜間實景氛圍，掌握現場節奏",
      url: "https://www.youtube.com/@%E9%AB%98%E5%93%A5%E9%81%8A%E4%B8%96%E7%95%8CMr.GaoTravels"
    },
    {
      creator: "SaWaDiKaBonJour",
      tag: "Sukhumvit 夜間實走",
      title: "SaWaDiKaBonJour｜曼谷晚上 10 點後 Sukhumvit 街頭實景",
      desc: "實拍晚間 10 點後素坤逸沿線真實人潮、酒吧氣場與步行街動線",
      url: "https://www.youtube.com/watch?v=eexgOLDtivA",
      channelUrl: "https://www.youtube.com/@SaWaDiKaBonJour/videos"
    },
    {
      creator: "THE PIMP 官方實景",
      tag: "官方 VIP 場內直擊",
      title: "THE PIMP® CLUB BANGKOK｜官方 VIP 包廂、舞台與消費全揭秘",
      desc: "官方直拍大舞台 Live Band、16 間主題 VIP 房、泳池派對區與消費分級",
      url: "https://www.youtube.com/watch?v=0e9FETC7S9w",
      channelUrl: "https://www.youtube.com/c/ThePimpBangkok/shorts"
    }
  ]
};
