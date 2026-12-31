import type { LocaleFile } from "../types";

// Polite form (です・ます). Town names stay in Latin script, as on the road
// signs and the brevet card.
const ja: LocaleFile = {
  code: "ja",
  name: "日本語",
  ogLocale: "ja_JP",
  script: "cjk",
  flag: `<rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="12" fill="#bc002d"/>`,
  strings: {
    meta: {
      title: "パリ・ブレスト・パリ（PBP）{year} 走行計画ツール",
      description:
        "{year}年のパリ・ブレスト・パリを走る計画づくりに使える、（完全に非公式の）PBP走行計画ツールです。スケジュールを組み立て、作戦を練り、制限時間内に走りきりましょう。",
      keywords:
        "パリ・ブレスト・パリ, パリ〜ブレスト〜パリ, Paris-Brest-Paris, PBP, PBP {year}, ブルベ, ランドヌール, ランドネ, 走行計画, ロングライド, 自転車",
    },
    header: {
      unofficial: "（完全に非公式）",
      title: "パリ・ブレスト・パリ {year} 走行計画ツール",
    },
    footer: {
      madeBy: "カナダにて制作：",
    },
    nav: {
      language: "言語",
      about: "このサイトについて",
      close: "閉じる",
    },
    provisional:
      "暫定版：ACPは{year}年の全ルートをまだ公表していません。≈ の付いた距離は仮の値で、≈ の付いたコントロールのクローズ時刻は2023年の時刻から推定したものです。スタートウェーブは、ウェーブのアルファベットが割り当てられるまでスタート時刻で表示しています。",
    summary: {
      label: "あなたの計画",
      finish: "ゴール",
      elapsed: "経過時間",
      inHand: "余裕時間",
    },
    chart: {
      xAxisLabel: "キロメートル",
      yAxisLabel: "時間",
      night: "夜",
      arrivalTime: "到着時刻",
      departureTime: "出発時刻",
      controlCloses: "コントロールのクローズ：",
      timeInHand: "余裕時間",
      distanceTo: "次の地点",
      projectedTime: "予定時間",
      projectedFinishTime: "ゴール予定時刻",
      limitAverage: "{0}時間ペース",
      closingLine: "コントロールのクローズ時刻",
      bulge: "集団の位置（推定）",
      bulgeAbout: "集団の位置について",
      bulgeInfo:
        "PBP {0}の到着時刻をもとに、参加者の大半がいると見込まれる位置です。各コントロールで、薄い帯は参加者の半数が到着した最も短い時間帯、濃い帯は5人に1人が到着した最も短い時間帯を示します。コースは大会ごとに変わるため、目安としてご覧ください。",
      label: "距離に対する予定経過時間のグラフ",
    },
    instructions:
      "使い方：まずスタートウェーブ、平均速度、コントロールでの滞在時間を選びます。次に、区間ごとの設定を調整してください。上のグラフの点にマウスを合わせると、各コントロールの詳細が表示されます。",
    settings: {
      generalSettings: "基本設定",
      startingWave: "スタートウェーブ",
      speed: "速度 (km/h)",
      timeAtCtrl: "コントロール滞在時間 (時間)",
      hoursGroup: "{0}時間",
      waveSpecial: "スペシャルバイク",
      waveWomen: "女性ウェーブ",
      waveAll: "すべての自転車",
      nightSlowdown: "夜間はペースを落とす",
      nightSlowdownAbout: "夜間のペースについて",
      nightSlowdownHint:
        "PBP 2023の参加者の記録に基づき、2回目の夜は{0}%、3回目の夜は{1}%、4回目の夜は{2}%遅くします。最初の夜と、速度を個別に設定した区間は変わりません。",
    },
    timeTable: {
      distance: "距離",
      speed: "速度",
      speedUnit: "速度 (km/h)",
      elapsedTime: "経過時間",
      control: "コントロール",
      controlClosed: "コントロールは{0}にクローズ済み",
      overLimit: "制限時間の{0}時間を超過",
      arrival: "到着",
      arrivalTime: "到着時刻",
      timeInHand: "余裕時間",
      hoursAtCtrl: "滞在 (時間)",
      departure: "出発",
      departureTime: "出発時刻",
      controlPoint: "コントロール",
      foodOnly: "食事とサービスのみ（コントロールではありません）",
      startFinish: "スタート・ゴール",
      estimated: "仮の距離（ACP未公表）",
      speedTo: "{0}までの速度 (km/h)",
      hoursAt: "{0}での滞在時間",
    },
    about: {
      title: "このサイトについて",
      aboutCopy:
        "この計算ツールは、{year}年の{0}の時間配分を考えるためのものです。どのくらいの速さで走るか。どこで眠るか。コントロールでペストリーを食べる時間はどれだけ取れるか。設定を変えながら、いろいろなシナリオを試してみてください。{1}速度とコントロール滞在時間は、全体の平均に加えて区間ごとにも設定できます。{1}ヒント：グラフ上のコントロールの点にマウスを合わせると、余裕時間と次のコントロールまでの距離が表示されます。",
      factorsTitle: "考えておきたいこと",
      factorsStart: "スタート直後は、おそらく予定より速く走ってしまいます。",
      factorsNight: "夜は走るペースが落ちます。",
      factorsWeather: "天候は、速度にもコントロールでの滞在時間にも影響します。",
      factorsPrepared:
        "1200kmの間にはいろいろなことが起こります。このツールは計画の助けになりますが、状況が変わったらその場で対応できるようにしておきましょう。",
      questionsTitle: "質問とフィードバック",
      questionsCopy:
        "ここでの前提がまったく間違っているかもしれません。不具合は{0}で報告してください。そのほかのご意見は、下記のいずれかからお気軽にどうぞ。",
      signOff: "路上で会いましょう！{0}Mark Allen",
    },
    notFound: {
      title: "ページが見つかりません",
      body: "お探しのページは見つかりませんでした。",
      home: "ホームへ戻る",
    },
  },
};

export default ja;
