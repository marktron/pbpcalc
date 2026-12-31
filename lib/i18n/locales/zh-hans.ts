import type { LocaleFile } from "../types";

// Mainland usage and full-width punctuation; informal 你, one rider to another.
// Town names stay in Latin script, as on the road signs and the brevet card.
const zhHans: LocaleFile = {
  code: "zh-Hans",
  name: "简体中文",
  ogLocale: "zh_CN",
  script: "cjk",
  // A neutral badge, not a flag: it pairs with the traditional-script page.
  flag: `<rect width="60" height="40" fill="#2f3957"/><text x="30" y="29" font-size="26" font-weight="700" text-anchor="middle" fill="#fff" font-family="system-ui, sans-serif">简</text>`,
  strings: {
    meta: {
      title: "{year}巴黎-布雷斯特-巴黎（PBP）骑行计算器",
      description:
        "用这个（纯属非官方的）PBP骑行计算器，规划你{year}年的巴黎-布雷斯特-巴黎不间断骑行之旅。优化时间表，定好策略，始终赶在关门时间之前。",
      keywords:
        "巴黎-布雷斯特-巴黎, Paris-Brest-Paris, PBP, PBP {year}, 自行车活动, 骑行计算器, BRM, 不间断骑行挑战赛, 骑行计划, 进度追踪, 长途骑行, 不间断骑行, Brevet, Randonneur",
    },
    header: {
      unofficial: "（纯属非官方）",
      title: "{year}巴黎-布雷斯特-巴黎骑行计算器",
    },
    footer: {
      madeBy: "加拿大制作，作者：",
    },
    nav: {
      language: "语言",
      about: "关于",
      close: "关闭",
    },
    provisional:
      "暂定版：ACP尚未公布{year}年的完整路线。标有 ≈ 的距离为占位数值，标有 ≈ 的检查点关门时间是根据2023年的时间估算的；在出发组字母分配之前，出发组按出发时间显示。",
    summary: {
      label: "你的计划",
      finish: "完赛",
      elapsed: "用时",
      inHand: "富余时间",
    },
    chart: {
      xAxisLabel: "公里",
      yAxisLabel: "小时",
      night: "夜间",
      arrivalTime: "到达时间",
      departureTime: "出发时间",
      controlCloses: "检查点关门：",
      timeInHand: "富余时间",
      distanceTo: "距",
      projectedTime: "预计用时",
      projectedFinishTime: "预计完赛时间",
      limitAverage: "{0}小时均速",
      closingLine: "检查点关门时间",
      bulge: "大部队（估计）",
      bulgeAbout: "关于大部队",
      bulgeInfo:
        "根据 PBP {0} 的到达时间，估计大多数参加者所在的位置。在每个检查点，浅色带是半数参加者到达的最短时间段，深色带是五分之一参加者到达的最短时间段。每届路线都有变化，仅供参考。",
      label: "预计用时与距离的关系图",
    },
    instructions:
      "使用说明：先选择你的出发组、平均速度和在检查点停留的时间，然后为每个路段单独调整设置。把鼠标移到上方图表的点上，可以查看每个检查点的更多信息。",
    settings: {
      generalSettings: "总体设置",
      startingWave: "出发组",
      speed: "速度（km/h）",
      timeAtCtrl: "检查点停留（小时）",
      hoursGroup: "{0}小时",
      waveSpecial: "特殊车辆",
      waveWomen: "女子组",
      waveAll: "所有车型",
      nightSlowdown: "夜间放慢速度",
      nightSlowdownAbout: "关于夜间放慢速度",
      nightSlowdownHint:
        "根据 PBP 2023 参加者的数据：第二夜慢 {0}%，第三夜慢 {1}%，第四夜慢 {2}%。第一夜和单独设置了速度的路段不变。",
    },
    timeTable: {
      distance: "距离",
      speed: "速度",
      speedUnit: "速度（km/h）",
      elapsedTime: "用时",
      control: "检查点",
      controlClosed: "检查点已于{0}关门",
      overLimit: "超出{0}小时时限",
      arrival: "到达",
      arrivalTime: "到达时间",
      timeInHand: "富余时间",
      hoursAtCtrl: "停留（小时）",
      departure: "出发",
      departureTime: "出发时间",
      controlPoint: "检查点",
      foodOnly: "仅提供餐饮和服务，不是检查点",
      startFinish: "起点和终点",
      estimated: "占位距离，ACP尚未公布",
      speedTo: "到{0}的速度（km/h）",
      hoursAt: "在{0}停留（小时）",
    },
    about: {
      title: "关于本站",
      aboutCopy:
        "这个计算器用来帮你规划{year}年{0}的时间策略。该骑多快？在哪里停下来睡觉？在检查点吃糕点能花多少时间？随意调整各个选项，试试不同的方案。{1}除了设置总体的平均速度和检查点停留时间，你还可以为每个路段单独设置。{1}小技巧：把鼠标移到图表上的检查点，可以看到你的富余时间和到下一个检查点的距离。",
      factorsTitle: "几个需要考虑的重要因素",
      factorsStart: "你出发时多半会比计划的骑得快。",
      factorsNight: "夜里你会骑得慢一些。",
      factorsWeather: "天气会影响你的速度，也会影响你在检查点停留的时间。",
      factorsPrepared:
        "1200公里的路上会发生很多事。这个计算器可以帮你做计划，但也要做好准备，随着情况变化临场应变。",
      questionsTitle: "问题与反馈",
      questionsCopy:
        "这里的一些假设可能完全是错的！发现bug请到{0}上报告。其他反馈也欢迎通过下面的平台发给我。",
      signOff: "路上见！{0}Mark Allen",
    },
    notFound: {
      title: "页面未找到",
      body: "抱歉，没有找到你要找的内容。",
      home: "返回首页",
    },
  },
};

export default zhHans;
