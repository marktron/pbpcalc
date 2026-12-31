import type { LocaleFile } from "../types";

// Polite 합니다/해요 register. Terms follow Korea Randonneurs (KoRa): 브레베,
// 란도너, 컨트롤, 제한 시간. Town names stay in Latin script.
const ko: LocaleFile = {
  code: "ko",
  name: "한국어",
  ogLocale: "ko_KR",
  script: "cjk",
  // Taegeukgi cropped to 3:2. The trigrams are drawn with thicker bars than the
  // official construction so they survive at 21 x 14 px.
  flag: `<rect width="60" height="40" fill="#fff"/><g transform="translate(30 20)"><g transform="rotate(33.69)"><circle r="10" fill="#cd2e3a"/><path d="M-10,0A10,10 0 0 0 10,0z" fill="#0047a0"/><circle cx="-5" r="5" fill="#cd2e3a"/><circle cx="5" r="5" fill="#0047a0"/></g><g transform="rotate(213.69)"><path d="M17.5,-5h2v10h-2zM20.5,-5h2v10h-2zM23.5,-5h2v10h-2z" fill="#000"/></g><g transform="rotate(33.69)"><path d="M17.5,-5h2v10h-2zM20.5,-5h2v10h-2zM23.5,-5h2v10h-2z" fill="#000"/><rect x="17" y="-0.8" width="9" height="1.6" fill="#fff"/></g><g transform="rotate(-33.69)"><path d="M17.5,-5h2v10h-2zM20.5,-5h2v10h-2zM23.5,-5h2v10h-2z" fill="#000"/><rect x="17" y="-0.8" width="3" height="1.6" fill="#fff"/><rect x="23" y="-0.8" width="3" height="1.6" fill="#fff"/></g><g transform="rotate(146.31)"><path d="M17.5,-5h2v10h-2zM20.5,-5h2v10h-2zM23.5,-5h2v10h-2z" fill="#000"/><rect x="20" y="-0.8" width="3" height="1.6" fill="#fff"/></g></g>`,
  strings: {
    meta: {
      title: "{year} 파리-브레스트-파리 라이딩 계산기",
      description:
        "(완전히 비공식인) 이 PBP 라이딩 계산기로 {year}년 파리-브레스트-파리 란도너링 모험을 계획해 보세요. 일정을 최적화하고, 전략을 세우고, 제한 시간보다 앞서 달리세요.",
      keywords:
        "파리-브레스트-파리, Paris-Brest-Paris, PBP, PBP {year}, 자전거 대회, 라이딩 계산기, 브레베 계획, 진행 상황 확인, 장거리 라이딩, 란도너링, 란도너, 랜도너스, 브레베",
    },
    header: {
      unofficial: "(완전히 비공식)",
      title: "{year} 파리-브레스트-파리 라이딩 계산기",
    },
    footer: {
      madeBy: "캐나다에서 만든 사람:",
    },
    nav: {
      language: "언어",
      about: "소개",
      close: "닫기",
    },
    provisional:
      "잠정판: ACP가 아직 {year}년 전체 코스를 발표하지 않았습니다. ≈ 표시가 있는 거리는 임시 값이고, ≈ 표시가 있는 컨트롤 마감 시간은 2023년 시간을 바탕으로 추정한 것이며, 출발 그룹은 그룹 문자가 배정될 때까지 출발 시간으로 표시합니다.",
    summary: {
      label: "나의 계획",
      finish: "완주",
      elapsed: "경과 시간",
      inHand: "여유 시간",
    },
    chart: {
      xAxisLabel: "킬로미터",
      yAxisLabel: "시간",
      night: "밤",
      arrivalTime: "도착 시간",
      departureTime: "출발 시간",
      controlCloses: "컨트롤 마감:",
      timeInHand: "여유 시간",
      distanceTo: "다음 지점",
      projectedTime: "예상 시간",
      projectedFinishTime: "예상 완주 시간",
      limitAverage: "{0}시간 평균",
      closingLine: "컨트롤 마감 시간",
      bulge: "메인 그룹 (추정)",
      bulgeAbout: "메인 그룹 안내",
      bulgeInfo:
        "PBP {0} 도착 시간을 바탕으로 참가자 대부분이 있을 것으로 보이는 위치입니다. 각 컨트롤에서 연한 띠는 참가자의 절반이 도착한 가장 짧은 시간대, 진한 띠는 5명 중 1명이 도착한 가장 짧은 시간대입니다. 코스는 대회마다 달라지므로 참고용으로만 보세요.",
      label: "거리에 따른 예상 경과 시간 그래프",
    },
    instructions:
      "사용법: 먼저 출발 그룹, 평균 속도, 컨트롤에서 보내는 시간을 고르세요. 그다음 라이딩의 구간별로 설정을 조정하세요. 위 그래프의 점에 마우스를 올리면 각 컨트롤에 대한 자세한 정보를 볼 수 있습니다.",
    settings: {
      generalSettings: "기본 설정",
      startingWave: "출발 그룹",
      speed: "속도 (km/h)",
      timeAtCtrl: "컨트롤 체류 (시간)",
      hoursGroup: "{0}시간",
      waveSpecial: "특수 자전거",
      waveWomen: "여성 그룹",
      waveAll: "모든 자전거",
      nightSlowdown: "밤에는 더 느리게 달리기",
      nightSlowdownAbout: "야간 감속 안내",
      nightSlowdownHint:
        "PBP 2023 참가자 데이터 기준: 둘째 밤 {0}%, 셋째 밤 {1}%, 넷째 밤 {2}% 느려집니다. 첫째 밤과 속도를 따로 정한 구간은 바뀌지 않습니다.",
    },
    timeTable: {
      distance: "거리",
      speed: "속도",
      speedUnit: "속도 (km/h)",
      elapsedTime: "경과 시간",
      control: "컨트롤",
      controlClosed: "컨트롤이 {0}에 마감됨",
      overLimit: "제한 시간 {0}시간 초과",
      arrival: "도착",
      arrivalTime: "도착 시간",
      timeInHand: "여유 시간",
      hoursAtCtrl: "체류 (시간)",
      departure: "출발",
      departureTime: "출발 시간",
      controlPoint: "컨트롤",
      foodOnly: "식사와 편의 시설만 있으며, 컨트롤이 아닙니다",
      startFinish: "출발 및 완주",
      estimated: "임시 거리, ACP가 아직 발표하지 않음",
      speedTo: "{0}까지 속도 (km/h)",
      hoursAt: "{0} 체류 (시간)",
    },
    about: {
      title: "이 사이트 소개",
      aboutCopy:
        "이 계산기는 {year}년 {0}의 시간 전략을 세우는 데 도움을 주려고 만들었습니다. 얼마나 빨리 달려야 할까요? 어디서 멈춰서 자야 할까요? 컨트롤에서 빵을 먹는 데 시간을 얼마나 써도 될까요? 옵션을 이리저리 바꿔 가며 여러 시나리오를 시험해 보세요.{1}속도와 컨트롤 체류 시간의 전체 평균을 정하는 것 외에, 구간마다 따로 설정할 수도 있습니다.{1}꿀팁: 그래프의 컨트롤 지점에 마우스를 올리면 여유 시간과 다음 컨트롤까지의 거리를 자세히 볼 수 있습니다.",
      factorsTitle: "고려해야 할 중요한 점 몇 가지",
      factorsStart: "아마 계획보다 빠르게 출발하게 될 것입니다.",
      factorsNight: "밤에는 더 느리게 달리게 됩니다.",
      factorsWeather:
        "날씨는 속도와 컨트롤에서 보내는 시간에 영향을 줍니다.",
      factorsPrepared:
        "1200km를 달리는 동안 많은 일이 일어납니다. 이 계산기가 라이딩 계획에 도움이 될 수는 있지만, 상황이 바뀌면 그때그때 맞춰 대응할 준비를 해 두세요.",
      questionsTitle: "질문과 피드백",
      questionsCopy:
        "여기에 깔린 가정 중에 완전히 틀린 것이 있을 수도 있습니다! 버그는 {0}에 알려 주세요. 그 밖의 피드백은 아래 플랫폼으로 편하게 보내 주세요.",
      signOff: "길 위에서 만나요!{0}Mark Allen",
    },
    notFound: {
      title: "페이지를 찾을 수 없습니다",
      body: "죄송합니다. 찾으시는 내용을 찾을 수 없습니다.",
      home: "홈으로 가기",
    },
  },
};

export default ko;
