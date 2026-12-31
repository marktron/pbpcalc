import type { LocaleFile } from "../types";

// Taiwan vocabulary and full-width punctuation, kept readable for Hong Kong
// riders: 檢查點 / 關門時間 as Audax Randonneurs Taiwan and Randonneurs Hong
// Kong write them. Addresses the rider as 你. Town names stay in Latin script.
const zhHant: LocaleFile = {
  code: "zh-Hant",
  name: "繁體中文",
  ogLocale: "zh_TW",
  script: "cjk",
  // A neutral badge: the language spans Taiwan, Hong Kong and Macau.
  flag: `<rect width="60" height="40" fill="#2f3957"/><text x="30" y="29" font-size="26" font-weight="700" text-anchor="middle" fill="#fff" font-family="system-ui, sans-serif">繁</text>`,
  strings: {
    meta: {
      title: "{year} Paris-Brest-Paris 騎乘計算機",
      description:
        "用這個（完全非官方的）PBP 騎乘計算機，規劃你的 {year} Paris-Brest-Paris 長途騎乘冒險。安排好時程、擬定策略，把時限甩在後頭。",
      keywords:
        "巴黎-布雷斯特-巴黎, Paris-Brest-Paris, PBP, PBP {year}, 自行車活動, 單車, 騎乘計算機, BRM, Brevet 規劃, 進度追蹤, 長途騎乘, 長距離自行車, Randonneur, Audax",
    },
    header: {
      unofficial: "（完全非官方）",
      title: "{year} Paris-Brest-Paris 騎乘計算機",
    },
    footer: {
      madeBy: "加拿大製作：",
    },
    nav: {
      language: "語言",
      about: "關於",
      close: "關閉",
    },
    provisional:
      "暫定版：ACP 尚未公布 {year} 年的完整路線。標有 ≈ 的距離是暫代數值，標有 ≈ 的檢查點關閉時間是依 2023 年的時間推估的；在梯次代號編定之前，出發梯次先以出發時間顯示。",
    summary: {
      label: "你的計畫",
      finish: "終點",
      elapsed: "經過時間",
      inHand: "餘裕時間",
    },
    chart: {
      xAxisLabel: "公里",
      yAxisLabel: "小時",
      night: "夜間",
      arrivalTime: "抵達時間",
      departureTime: "出發時間",
      controlCloses: "檢查點關閉：",
      timeInHand: "餘裕時間",
      distanceTo: "距離",
      projectedTime: "預計時間",
      projectedFinishTime: "預計完成時間",
      limitAverage: "{0} 小時均速",
      closingLine: "檢查點關閉時間",
      bulge: "大部隊（估計）",
      bulgeAbout: "關於大部隊",
      bulgeInfo:
        "根據 PBP {0} 的抵達時間，估計大多數參加者所在的位置。在每個檢查點，淺色帶是半數參加者抵達的最短時間段，深色帶是五分之一參加者抵達的最短時間段。每屆路線都有變化，僅供參考。",
      label: "預計經過時間與距離的對照圖",
    },
    instructions:
      "使用說明：先選擇你的出發梯次、平均速度和在檢查點停留的時間，再調整每個路段的設定。把滑鼠移到上方圖表的點上，就能看到各檢查點的更多資訊。",
    settings: {
      generalSettings: "一般設定",
      startingWave: "出發梯次",
      speed: "速度 (km/h)",
      timeAtCtrl: "檢查點停留時間（小時）",
      hoursGroup: "{0} 小時",
      waveSpecial: "特殊車種",
      waveWomen: "女子梯次",
      waveAll: "所有車種",
      nightSlowdown: "夜間放慢速度",
      nightSlowdownAbout: "關於夜間放慢速度",
      nightSlowdownHint:
        "根據 PBP 2023 參加者的資料：第二夜慢 {0}%，第三夜慢 {1}%，第四夜慢 {2}%。第一夜和另外設定速度的路段不變。",
    },
    timeTable: {
      distance: "距離",
      speed: "速度",
      speedUnit: "速度 (km/h)",
      elapsedTime: "經過時間",
      control: "檢查點",
      controlClosed: "檢查點已於 {0} 關閉",
      overLimit: "超過 {0} 小時時限",
      arrival: "抵達",
      arrivalTime: "抵達時間",
      timeInHand: "餘裕時間",
      hoursAtCtrl: "檢查點停留時數",
      departure: "出發",
      departureTime: "出發時間",
      controlPoint: "檢查點",
      foodOnly: "僅提供餐飲與服務，不是檢查點",
      startFinish: "起點與終點",
      estimated: "暫代距離，ACP 尚未公布",
      speedTo: "到 {0} 的速度 (km/h)",
      hoursAt: "在 {0} 停留時數",
    },
    about: {
      title: "關於本站",
      aboutCopy:
        "這個計算機是用來幫你規劃 {year} 年 {0} 的時間策略。該騎多快？該在哪裡停下來睡覺？你有多少時間可以花在檢查點吃糕點？試試各種選項，測試不同的情境。{1}除了設定整體的平均速度和檢查點停留時間，你也可以針對每個路段個別調整。{1}小訣竅：把滑鼠移到圖表上的檢查點，就能看到你的餘裕時間和到下一個檢查點的距離。",
      factorsTitle: "幾個需要考慮的重要因素",
      factorsStart: "你出發時很可能會騎得比預期快。",
      factorsNight: "夜裡你會騎得比較慢。",
      factorsWeather: "天氣會影響你的速度，以及你在檢查點停留多久。",
      factorsPrepared:
        "1200 公里的路上會發生很多事。這個計算機可以幫你規劃騎乘，但也請做好準備，隨著狀況變化臨機應變。",
      questionsTitle: "問題與意見回饋",
      questionsCopy:
        "這裡採用的假設有些可能完全是錯的！如果發現任何錯誤，請到 {0} 回報。其他意見也歡迎透過下方的平台告訴我。",
      signOff: "路上見！{0}Mark Allen",
    },
    notFound: {
      title: "找不到頁面",
      body: "抱歉，我們找不到你要找的內容。",
      home: "回首頁",
    },
  },
};

export default zhHant;
