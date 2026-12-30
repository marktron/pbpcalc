import type { LocaleFile } from "../types";

// Plain, friendly Thai with no gendered particles (ครับ/ค่ะ). Controls are "CP",
// as Thai audax riders say and write; units are km/h and ชม.; Western digits.
const th: LocaleFile = {
  code: "th",
  name: "ไทย",
  ogLocale: "th_TH",
  script: "thai",
  // Five stripes in 1:1:2:1:1; the flag is already 3:2.
  flag: `<rect width="60" height="40" fill="#a51931"/><rect y="6.667" width="60" height="26.667" fill="#f4f5f8"/><rect y="13.333" width="60" height="13.333" fill="#2d2a4a"/>`,
  strings: {
    meta: {
      title: "โปรแกรมคำนวณเวลาปั่น Paris–Brest–Paris {year}",
      description:
        "วางแผนการผจญภัยปั่นออแดกซ์ Paris-Brest-Paris {year} ของคุณด้วยโปรแกรมคำนวณเวลาปั่น PBP (ที่ไม่เป็นทางการเลยสักนิด) จัดตารางเวลาให้ลงตัว วางกลยุทธ์ และปั่นให้ทันกำหนดเวลาเสมอ",
      keywords:
        "Paris-Brest-Paris, PBP, PBP {year}, ออแดกซ์, Audax, BRM, Brevet, งานปั่นจักรยาน, คำนวณเวลาปั่น, วางแผนปั่น BRM, ติดตามความคืบหน้า, ปั่นทางไกล, นักปั่นออแดกซ์",
    },
    header: {
      unofficial: "(ไม่เป็นทางการเลยสักนิด)",
      title: "โปรแกรมคำนวณเวลาปั่น Paris–Brest–Paris {year}",
    },
    footer: {
      madeBy: "ทำในแคนาดาโดย",
    },
    nav: {
      language: "ภาษา",
      about: "เกี่ยวกับ",
      close: "ปิด",
    },
    provisional:
      "ข้อมูลชั่วคราว: ACP ยังไม่ได้ประกาศเส้นทางปี {year} ฉบับเต็ม ระยะทางที่มีเครื่องหมาย ≈ เป็นค่าสมมติไว้ก่อน เวลาปิด CP ที่มีเครื่องหมาย ≈ ประมาณจากเวลาของปี 2023 และกลุ่มปล่อยตัวจะแสดงตามเวลาปล่อยตัวไปจนกว่าจะมีการกำหนดตัวอักษรประจำกลุ่ม",
    summary: {
      label: "แผนของคุณ",
      finish: "เข้าเส้นชัย",
      elapsed: "เวลาที่ใช้",
      inHand: "เวลาเหลือ",
    },
    chart: {
      xAxisLabel: "กิโลเมตร",
      yAxisLabel: "ชั่วโมง",
      night: "กลางคืน",
      arrivalTime: "เวลาถึง",
      departureTime: "เวลาออก",
      controlCloses: "CP ปิด:",
      timeInHand: "เวลาเหลือ",
      distanceTo: "ระยะทางถึง",
      projectedTime: "เวลาที่คาดไว้",
      projectedFinishTime: "เวลาเข้าเส้นชัยที่คาดไว้",
      limitAverage: "ค่าเฉลี่ย {0} ชั่วโมง",
      closingLine: "เวลาปิด CP",
      fieldBand: "ผู้เข้าร่วมปี {0} (กลุ่มกลาง 50% และ 80%)",
      label: "กราฟเวลาที่คาดว่าจะใช้เทียบกับระยะทาง",
    },
    instructions:
      "วิธีใช้: เริ่มจากเลือกกลุ่มปล่อยตัว ความเร็วเฉลี่ย และเวลาหยุดที่ CP จากนั้นปรับค่าของแต่ละช่วงของการปั่นตามต้องการ เลื่อนเมาส์ไปที่จุดบนกราฟด้านบนเพื่อดูข้อมูลเพิ่มเติมของแต่ละ CP",
    settings: {
      generalSettings: "ตั้งค่าทั่วไป",
      startingWave: "กลุ่มปล่อยตัว",
      speed: "ความเร็ว (km/h)",
      timeAtCtrl: "เวลาหยุดที่ CP (ชม.)",
      hoursGroup: "{0} ชั่วโมง",
      waveSpecial: "จักรยานพิเศษ",
      waveWomen: "กลุ่มผู้หญิง",
      waveAll: "จักรยานทุกแบบ",
      nightSlowdown: "ปั่นช้าลงตอนกลางคืน",
      nightSlowdownAbout: "เกี่ยวกับการปั่นช้าลงตอนกลางคืน",
      nightSlowdownHint:
        "จากข้อมูลผู้เข้าร่วม PBP 2023: คืนที่สองช้าลง {0}% คืนที่สาม {1}% และคืนที่สี่ {2}% คืนแรกและช่วงที่ตั้งความเร็วเองจะไม่เปลี่ยน",
    },
    timeTable: {
      distance: "ระยะทาง",
      speed: "ความเร็ว",
      speedUnit: "ความเร็ว (km/h)",
      elapsedTime: "เวลาที่ใช้",
      control: "CP",
      controlClosed: "CP ปิดไปแล้วเมื่อ {0}",
      overLimit: "เกินกำหนดเวลา {0} ชั่วโมง",
      arrival: "ถึง",
      arrivalTime: "เวลาถึง",
      timeInHand: "เวลาเหลือ",
      hoursAtCtrl: "ชม. ที่ CP",
      departure: "ออก",
      departureTime: "เวลาออก",
      controlPoint: "จุด CP",
      foodOnly: "มีแค่อาหารและบริการ ไม่ใช่จุด CP",
      startFinish: "จุดปล่อยตัวและเส้นชัย",
      estimated: "ระยะทางสมมติ ACP ยังไม่ประกาศ",
      speedTo: "ความเร็วไป {0} (km/h)",
      hoursAt: "ชม. ที่ {0}",
    },
    about: {
      title: "เกี่ยวกับเว็บนี้",
      aboutCopy:
        "โปรแกรมคำนวณนี้ทำมาเพื่อช่วยวางแผนการใช้เวลาใน {0} ปี {year} ของคุณ ควรปั่นเร็วแค่ไหน? ควรแวะนอนที่ไหน? มีเวลานั่งกินขนมอบที่จุด CP ได้นานเท่าไร? ลองปรับตัวเลือกต่าง ๆ เล่นดู เพื่อทดสอบหลาย ๆ สถานการณ์{1}นอกจากตั้งค่าเฉลี่ยรวมของความเร็วและเวลาหยุดที่ CP แล้ว คุณยังปรับค่าเหล่านี้แยกเป็นรายช่วงได้ด้วย{1}เคล็ดลับ: เลื่อนเมาส์ไปที่จุด CP บนกราฟ เพื่อดูรายละเอียดเวลาเหลือและระยะทางถึง CP ถัดไป",
      factorsTitle: "เรื่องสำคัญที่ควรคิดเผื่อไว้",
      factorsStart: "คุณน่าจะออกตัวเร็วกว่าที่ตั้งใจไว้",
      factorsNight: "ตอนกลางคืนคุณจะปั่นช้าลง",
      factorsWeather:
        "สภาพอากาศจะมีผลต่อความเร็วและเวลาที่คุณใช้ที่ CP",
      factorsPrepared:
        "ตลอด 1200 กม. จะมีอะไรเกิดขึ้นมากมาย โปรแกรมคำนวณนี้ช่วยวางแผนการปั่นได้ก็จริง แต่ต้องพร้อมปรับแผนหน้างานเมื่อสถานการณ์เปลี่ยน",
      questionsTitle: "คำถามและข้อเสนอแนะ",
      questionsCopy:
        "ข้อสมมติบางอย่างในนี้อาจผิดไปเลยก็ได้! ถ้าเจอบั๊ก ช่วยแจ้งที่ {0} ส่วนข้อเสนอแนะอื่น ๆ ส่งมาได้เลยตามช่องทางด้านล่าง",
      signOff: "แล้วเจอกันบนถนน!{0}Mark Allen",
    },
    notFound: {
      title: "ไม่พบหน้านี้",
      body: "ขออภัย เราหาสิ่งที่คุณต้องการไม่เจอ",
      home: "กลับหน้าแรก",
    },
  },
};

export default th;
