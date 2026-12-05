/* ==========================================================================
   宝くじ完全図鑑（Takarakuji Almanac 2026）— 検証済み公式データセット
   データ基準：宝くじ公式サイト・みずほ銀行・総務省・スポーツくじ公式サイト（2026年時点）
   ========================================================================== */

window.TAKARAKUJI_DATA = (function () {
  "use strict";

  const CATEGORIES = [
    { id: "all", label: "すべて", color: "#162133" },
    { id: "jumbo", label: "ジャンボ・普通くじ", color: "#C63527" },
    { id: "number", label: "数字選択式（ロト・ビンゴ・ナンバーズ）", color: "#1F4E79" },
    { id: "instant", label: "即時抽せん（スクラッチ・クイックワン）", color: "#1E6F5C" },
    { id: "sports", label: "スポーツくじ（比較参考）", color: "#9E621C" },
    { id: "archive", label: "販売終了アーカイブ", color: "#5E6775" }
  ];

  const LOTTERIES = [
    /* --------------------------------------------------------------------
       1. ジャンボ宝くじ・普通くじ（当せん金付証票法）
       -------------------------------------------------------------------- */
    {
      id: "nenmatsu-jumbo",
      name: "年末ジャンボ宝くじ",
      englishName: "Nenmatsu Jumbo (2026 / 第1134回)",
      category: "jumbo",
      categoryLabel: "ジャンボ・普通くじ",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 300,
      priceLabel: "1枚 300円",
      maxPrize: 1000000000,
      maxPrizeLabel: "10億円",
      maxPrizeNote: "1等7億円＋前後賞各1.5億円",
      firstPrize: 700000000,
      firstProbDenom: 20000000,
      firstProbLabel: "1 / 20,000,000",
      firstProbPercent: "0.000005%",
      anyWinProbLabel: "約 1 / 8.8（約11.3%）",
      expectedValue: 150.0,
      payoutRate: "約50.0%（理論上限設計）",
      schedule: "毎年11月下旬〜12月下旬発売・12月31日抽せん",
      carryover: false,
      chooseNumbers: false,
      instantResult: false,
      simSupported: true,
      summary:
        "日本最大の季節ジャンボ宝くじ。1等7億円・前後賞合わせて10億円の夢が年末の風物詩。2026年（第1134回）は2等1億円に加え、4等100万円が前年比1.5倍の1,380本へと大幅増額されました。",
      mechanics:
        "「01組〜200組」×「100000番〜199999番」の2,000万枚を1ユニットとして発売（2026年は23ユニット・4億6,000万枚予定）。1等前後賞まで一括で狙うなら番号が続く『連番』、1枚ずつ開封のワクワクを楽しむなら『バラ』、両方の良さを合わせた『3連バラ』『福連100』などの買い方があります。",
      analogy:
        "1等単独の確率（1/2,000万）は、満員の東京ドーム（約55,000人）を約364個並べて、その中からたった1人を選ぶ確率に相当します。",
      suitableFor: ["一年の締めくくりに最高10億円の夢を買いたい", "連番で前後賞込みの超高額を狙いたい", "100万円クラスの中額当せん本数増も楽しみたい"],
      tiers: [
        { grade: "1等", prize: 700000000, prizeLabel: "7億円", condition: "組・6ケタ番号完全一致", probLabel: "1 / 20,000,000", prob: 1 / 20000000 },
        { grade: "1等の前後賞", prize: 150000000, prizeLabel: "1億5,000万円", condition: "1等と同組で前後1番違い", probLabel: "1 / 10,000,000", prob: 2 / 20000000 },
        { grade: "1等の組違い賞", prize: 100000, prizeLabel: "10万円", condition: "1等と組違い・同番号", probLabel: "約 1 / 100,503", prob: 199 / 20000000 },
        { grade: "2等", prize: 100000000, prizeLabel: "1億円", condition: "組・6ケタ番号一致", probLabel: "1 / 20,000,000", prob: 1 / 20000000 },
        { grade: "3等", prize: 10000000, prizeLabel: "1,000万円", condition: "組・6ケタ番号一致（2本/U）", probLabel: "1 / 10,000,000", prob: 2 / 20000000 },
        { grade: "4等", prize: 1000000, prizeLabel: "100万円", condition: "組下1ケタ・6ケタ一致（60本/U）", probLabel: "約 1 / 333,333", prob: 60 / 20000000 },
        { grade: "5等", prize: 10000, prizeLabel: "1万円", condition: "下3ケタ一致（3本）", probLabel: "約 1 / 333", prob: 60000 / 20000000 },
        { grade: "6等", prize: 3000, prizeLabel: "3,000円", condition: "下2ケタ一致", probLabel: "1 / 100", prob: 200000 / 20000000 },
        { grade: "7等", prize: 300, prizeLabel: "300円", condition: "下1ケタ一致", probLabel: "1 / 10", prob: 2000000 / 20000000 }
      ]
    },
    {
      id: "nenmatsu-mini",
      name: "年末ジャンボミニ",
      englishName: "Nenmatsu Jumbo Mini (2026 / 第1135回)",
      category: "jumbo",
      categoryLabel: "ジャンボ・普通くじ",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 300,
      priceLabel: "1枚 300円",
      maxPrize: 50000000,
      maxPrizeLabel: "5,000万円",
      maxPrizeNote: "1等3,000万円＋前後賞各1,000万円",
      firstPrize: 30000000,
      firstProbDenom: 1000000,
      firstProbLabel: "1 / 1,000,000",
      firstProbPercent: "0.0001%",
      anyWinProbLabel: "約 1 / 8.8（約11.3%）",
      expectedValue: 150.0,
      payoutRate: "約50.0%（理論上限設計）",
      schedule: "毎年11月下旬〜12月下旬発売・12月31日抽せん",
      carryover: false,
      chooseNumbers: false,
      instantResult: false,
      simSupported: true,
      summary:
        "年末ジャンボと同時発売される現実派モデル。1等の確率は年末ジャンボの20倍（1/100万）！2026年は1等3,000万円が150本（15ユニット）、前後賞込みで最高5,000万円を狙えます。",
      mechanics:
        "1ユニット1,000万枚の中に1等が10本配置される高確率設計（2026年は15ユニット・1億5,000万枚予定）。1等前後賞や3万円・1万円の当せん本数が手厚く、1枚あたりの理論期待値も本家と同水準の約150円です。",
      analogy:
        "1等確率（1/100万）は満員の東京ドーム約18杯分から1人。本家年末ジャンボのちょうど20倍当たりやすい計算です。",
      suitableFor: ["10億円より『現実的に当たる数千万円』を重視したい", "年末ジャンボと予算を半分ずつ分けて買いたい"],
      tiers: [
        { grade: "1等", prize: 30000000, prizeLabel: "3,000万円", condition: "組下1ケタ・6ケタ一致（10本/U）", probLabel: "1 / 1,000,000", prob: 10 / 10000000 },
        { grade: "1等の前後賞", prize: 10000000, prizeLabel: "1,000万円", condition: "1等と同組で前後1番違い", probLabel: "1 / 500,000", prob: 20 / 10000000 },
        { grade: "2等", prize: 1000000, prizeLabel: "100万円", condition: "組下1ケタ・6ケタ一致（10本/U）", probLabel: "1 / 1,000,000", prob: 10 / 10000000 },
        { grade: "3等", prize: 30000, prizeLabel: "3万円", condition: "下4ケタ一致（3本）", probLabel: "約 1 / 3,333", prob: 3000 / 10000000 },
        { grade: "4等", prize: 10000, prizeLabel: "1万円", condition: "下3ケタ一致（3本）", probLabel: "約 1 / 333", prob: 30000 / 10000000 },
        { grade: "5等", prize: 3000, prizeLabel: "3,000円", condition: "下2ケタ一致", probLabel: "1 / 100", prob: 100000 / 10000000 },
        { grade: "6等", prize: 300, prizeLabel: "300円", condition: "下1ケタ一致", probLabel: "1 / 10", prob: 1000000 / 10000000 }
      ]
    },
    {
      id: "summer-premium",
      name: "サマージャンボプレミアム",
      englishName: "Summer Jumbo Premium (2026新登場 / 第1114回)",
      category: "jumbo",
      categoryLabel: "ジャンボ・普通くじ",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 500,
      priceLabel: "1枚 500円",
      maxPrize: 1200000000,
      maxPrizeLabel: "12億円",
      maxPrizeNote: "ジャンボ史上最高・1等8億＋前後賞各2億",
      firstPrize: 800000000,
      firstProbDenom: 10000000,
      firstProbLabel: "1 / 10,000,000",
      firstProbPercent: "0.00001%",
      anyWinProbLabel: "約 1 / 9.1（約11.0%）",
      expectedValue: 244.95,
      payoutRate: "約49.0%",
      schedule: "2026年6月下旬〜7月末発売・8月中旬抽せん",
      carryover: false,
      chooseNumbers: false,
      instantResult: false,
      simSupported: true,
      summary:
        "2026年夏に初登場した1枚500円の超大型ジャンボ！1等8億円・前後賞各2億円でジャンボ宝くじ史上最高の12億円を実現。しかも1ユニット1,000万枚なので1等確率は年末ジャンボの2倍です。",
      mechanics:
        "1枚500円と単価が高い分、1等8億円・前後賞2億円・2等1億円（1/500万）・組違い賞50万円と上位賞金が極めて豪華。下位等級も3等5,000円（1/100）・4等500円（1/10）の潔い6等級構成です。",
      analogy:
        "1等1/1,000万は年末ジャンボの2倍当たりやすく、さらに2等1億円も1/500万で配置された超高額特化設計です。",
      suitableFor: ["ジャンボ史上最高12億円を狙いたい", "単価500円でも確率1/1,000万の好条件で勝負したい"],
      tiers: [
        { grade: "1等", prize: 800000000, prizeLabel: "8億円", condition: "組・6ケタ番号完全一致", probLabel: "1 / 10,000,000", prob: 1 / 10000000 },
        { grade: "1等の前後賞", prize: 200000000, prizeLabel: "2億円", condition: "1等と同組で前後1番違い", probLabel: "1 / 5,000,000", prob: 2 / 10000000 },
        { grade: "1等の組違い賞", prize: 500000, prizeLabel: "50万円", condition: "1等と組違い・同番号", probLabel: "約 1 / 101,010", prob: 99 / 10000000 },
        { grade: "2等", prize: 100000000, prizeLabel: "1億円", condition: "組・6ケタ一致（2本/U）", probLabel: "1 / 5,000,000", prob: 2 / 10000000 },
        { grade: "3等", prize: 5000, prizeLabel: "5,000円", condition: "下2ケタ一致", probLabel: "1 / 100", prob: 100000 / 10000000 },
        { grade: "4等", prize: 500, prizeLabel: "500円", condition: "下1ケタ一致", probLabel: "1 / 10", prob: 1000000 / 10000000 }
      ]
    },
    {
      id: "summer-jumbo",
      name: "サマージャンボ宝くじ",
      englishName: "Summer Jumbo (2026 / 第1115回)",
      category: "jumbo",
      categoryLabel: "ジャンボ・普通くじ",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 300,
      priceLabel: "1枚 300円",
      maxPrize: 700000000,
      maxPrizeLabel: "7億円",
      maxPrizeNote: "1等5億円＋前後賞各1億円",
      firstPrize: 500000000,
      firstProbDenom: 10000000,
      firstProbLabel: "1 / 10,000,000",
      firstProbPercent: "0.00001%",
      anyWinProbLabel: "約 1 / 9.0（約11.1%）",
      expectedValue: 141.99,
      payoutRate: "約47.3%",
      schedule: "毎年7月頃発売・8月中旬抽せん",
      carryover: false,
      chooseNumbers: false,
      instantResult: false,
      simSupported: true,
      summary:
        "1979年（昭和54年）に『ジャンボ』の愛称を生んだ元祖ジャンボ宝くじ。1枚300円で1等5億円・前後賞合わせて7億円。1ユニット1,000万枚のため、年末ジャンボより1等確率が2倍高いのが特徴です。",
      mechanics:
        "1ユニット1,000万枚（2026年は20ユニット・発売総額600億円）。収益金は全国の市町村振興事業（防災・地域活性化・公共施設整備など）に充てられます。同時発売の『サマージャンボミニ』は最高5,000万円（1等確率1/100万）です。",
      analogy:
        "1等確率は1/1,000万（満員の東京ドーム約182杯分から1人）。年末ジャンボの2倍の確率で億万長者を狙えます。",
      suitableFor: ["300円券で高額7億円と1/1,000万のバランスを重視したい", "夏の定番イベントとして楽しみたい"],
      tiers: [
        { grade: "1等", prize: 500000000, prizeLabel: "5億円", condition: "組・6ケタ完全一致", probLabel: "1 / 10,000,000", prob: 1 / 10000000 },
        { grade: "1等の前後賞", prize: 100000000, prizeLabel: "1億円", condition: "1等と同組で前後1番違い", probLabel: "1 / 5,000,000", prob: 2 / 10000000 },
        { grade: "1等の組違い賞", prize: 100000, prizeLabel: "10万円", condition: "1等と組違い・同番号", probLabel: "約 1 / 101,010", prob: 99 / 10000000 },
        { grade: "2等", prize: 1000000, prizeLabel: "100万円", condition: "組下1ケタ・6ケタ一致（10本/U）", probLabel: "1 / 1,000,000", prob: 10 / 10000000 },
        { grade: "3等", prize: 10000, prizeLabel: "1万円", condition: "下3ケタ一致", probLabel: "1 / 1,000", prob: 10000 / 10000000 },
        { grade: "4等", prize: 3000, prizeLabel: "3,000円", condition: "下2ケタ一致", probLabel: "1 / 100", prob: 100000 / 10000000 },
        { grade: "5等", prize: 300, prizeLabel: "300円", condition: "下1ケタ一致", probLabel: "1 / 10", prob: 1000000 / 10000000 }
      ]
    },
    {
      id: "summer-mini",
      name: "サマージャンボミニ",
      englishName: "Summer Jumbo Mini (2026 / 第1116回)",
      category: "jumbo",
      categoryLabel: "ジャンボ・普通くじ",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 300,
      priceLabel: "1枚 300円",
      maxPrize: 50000000,
      maxPrizeLabel: "5,000万円",
      maxPrizeNote: "1等3,000万円＋前後賞各1,000万円",
      firstPrize: 30000000,
      firstProbDenom: 1000000,
      firstProbLabel: "1 / 1,000,000",
      firstProbPercent: "0.0001%",
      anyWinProbLabel: "約 1 / 8.9（約11.2%）",
      expectedValue: 130.0,
      payoutRate: "約43.3%",
      schedule: "毎年7月頃発売・8月中旬抽せん",
      carryover: false,
      chooseNumbers: false,
      instantResult: false,
      simSupported: false,
      summary:
        "サマージャンボと同時発売される1等確率1/100万のミニ版。2026年は2等1万円の本数が大幅強化（1/500）され、身近な当せんを実感しやすいシンプルな等級構成になりました。",
      mechanics:
        "1ユニット1,000万枚に1等3,000万円が10本、前後賞1,000万円が20本（2026年は6ユニット発売）。中間の100万円等級を省き、1等・前後賞と1万円に配分を集中させています。",
      analogy:
        "1等確率はサマージャンボ本家の10倍（1/100万）。2等1万円は500枚に1本の割合です。",
      suitableFor: ["夏のジャンボを当たりやすさ重視で選びたい", "1万円の当せんチャンスを増やしたい"],
      tiers: [
        { grade: "1等", prize: 30000000, prizeLabel: "3,000万円", condition: "組下1ケタ・6ケタ一致（10本/U）", probLabel: "1 / 1,000,000", prob: 10 / 10000000 },
        { grade: "1等の前後賞", prize: 10000000, prizeLabel: "1,000万円", condition: "1等と同組で前後1番違い", probLabel: "1 / 500,000", prob: 20 / 10000000 },
        { grade: "2等", prize: 10000, prizeLabel: "1万円", condition: "下3ケタ一致（2本）", probLabel: "1 / 500", prob: 20000 / 10000000 },
        { grade: "3等", prize: 3000, prizeLabel: "3,000円", condition: "下2ケタ一致", probLabel: "1 / 100", prob: 100000 / 10000000 },
        { grade: "4等", prize: 300, prizeLabel: "300円", condition: "下1ケタ一致", probLabel: "1 / 10", prob: 1000000 / 10000000 }
      ]
    },
    {
      id: "dream-jumbo",
      name: "ドリームジャンボ宝くじ",
      englishName: "Dream Jumbo (2026 / 第1106回)",
      category: "jumbo",
      categoryLabel: "ジャンボ・普通くじ",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 300,
      priceLabel: "1枚 300円",
      maxPrize: 500000000,
      maxPrizeLabel: "5億円",
      maxPrizeNote: "1等3億円＋前後賞各1億円（2等も1億円）",
      firstPrize: 300000000,
      firstProbDenom: 10000000,
      firstProbLabel: "1 / 10,000,000",
      firstProbPercent: "0.00001%",
      anyWinProbLabel: "約 1 / 9.0（約11.1%）",
      expectedValue: 142.0,
      payoutRate: "約47.3%",
      schedule: "毎年5月発売・6月上旬〜中旬抽せん",
      carryover: false,
      chooseNumbers: false,
      instantResult: false,
      simSupported: false,
      summary:
        "ゴールデンウィーク前後に発売される春の大型ジャンボ。1等3億円・前後賞合わせて5億円に加え、2等にも1億円が設定されるため、『1億円以上の億万長者』が生まれやすい設計です。",
      mechanics:
        "1ユニット1,000万枚（2026年は12ユニット・発売総額360億円）。1等・前後賞・2等すべてが1億円以上で、1枚あたりの『1億円以上当せん確率』は1/250万！同時発売のドリームジャンボミニ（2026年）も1等前後賞合わせて1億円に増額されました。",
      analogy:
        "1等単独は1/1,000万ですが、前後賞・2等を含めた『1億円以上』は1ユニットあたり4本＝1/250万と、年末ジャンボ（1/500万）の2倍の確率です。",
      suitableFor: ["とにかく1億円以上の億万長者になる確率を高めたい", "春の運試しをしたい"],
      tiers: [
        { grade: "1等", prize: 300000000, prizeLabel: "3億円", condition: "組・6ケタ完全一致", probLabel: "1 / 10,000,000", prob: 1 / 10000000 },
        { grade: "1等の前後賞", prize: 100000000, prizeLabel: "1億円", condition: "1等と同組で前後1番違い", probLabel: "1 / 5,000,000", prob: 2 / 10000000 },
        { grade: "1等の組違い賞", prize: 100000, prizeLabel: "10万円", condition: "1等と組違い・同番号", probLabel: "約 1 / 101,010", prob: 99 / 10000000 },
        { grade: "2等", prize: 100000000, prizeLabel: "1億円", condition: "組・6ケタ完全一致（1本/U）", probLabel: "1 / 10,000,000", prob: 1 / 10000000 },
        { grade: "3等（目安）", prize: 1000000, prizeLabel: "100万円", condition: "組下1ケタ・6ケタ一致（回により変動）", probLabel: "約 1 / 1,000,000", prob: 10 / 10000000 },
        { grade: "下位等級", prize: 3000, prizeLabel: "1万円 / 3,000円", condition: "下3ケタ / 下2ケタ一致", probLabel: "約 1 / 100〜1,000", prob: 100000 / 10000000 },
        { grade: "末等", prize: 300, prizeLabel: "300円", condition: "下1ケタ一致", probLabel: "1 / 10", prob: 1000000 / 10000000 }
      ]
    },
    {
      id: "halloween-jumbo",
      name: "ハロウィンジャンボ宝くじ",
      englishName: "Halloween Jumbo (2026 / 秋のジャンボ)",
      category: "jumbo",
      categoryLabel: "ジャンボ・普通くじ",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 300,
      priceLabel: "1枚 300円",
      maxPrize: 400000000,
      maxPrizeLabel: "4億円",
      maxPrizeNote: "2026年は1等2億＋前後賞各1億・2等1億が倍増",
      firstPrize: 200000000,
      firstProbDenom: 10000000,
      firstProbLabel: "1 / 10,000,000",
      firstProbPercent: "0.00001%",
      anyWinProbLabel: "約 1 / 8.9（約11.2%）",
      expectedValue: 141.99,
      payoutRate: "約47.3%",
      schedule: "毎年9月中旬〜10月中旬発売・10月下旬抽せん",
      carryover: false,
      chooseNumbers: false,
      instantResult: false,
      simSupported: false,
      summary:
        "旧『オータムジャンボ』から2017年に改称された秋のジャンボ。2026年は1等2億円・前後賞合わせて4億円に抑える代わりに2等1億円を前年比2倍へ拡大し、1億円以上の当せん確率が全300円ジャンボ最高クラス（1/200万）になりました。",
      mechanics:
        "1ユニット1,000万枚（2026年は12ユニット発売）の中に、1等2億円が1本、前後賞1億円が2本、2等1億円が2本の計5本もの『1億円以上』を配置。同時発売のハロウィンジャンボミニは最高4,000万円（1等2,000万円・1/100万）です。",
      analogy:
        "2026年版は『1億円以上の当たりやすさ』が1/200万！年末ジャンボ（1/500万）の2.5倍という隠れた高効率ジャンボです。",
      suitableFor: ["1億円以上の当せん確率を最大化したい", "年末ジャンボの前に秋の実力を試したい"],
      tiers: [
        { grade: "1等", prize: 200000000, prizeLabel: "2億円", condition: "組・6ケタ完全一致", probLabel: "1 / 10,000,000", prob: 1 / 10000000 },
        { grade: "1等の前後賞", prize: 100000000, prizeLabel: "1億円", condition: "1等と同組で前後1番違い", probLabel: "1 / 5,000,000", prob: 2 / 10000000 },
        { grade: "1等の組違い賞", prize: 100000, prizeLabel: "10万円", condition: "1等と組違い・同番号", probLabel: "約 1 / 101,010", prob: 99 / 10000000 },
        { grade: "2等", prize: 100000000, prizeLabel: "1億円", condition: "組・6ケタ完全一致（2本/U）", probLabel: "1 / 5,000,000", prob: 2 / 10000000 },
        { grade: "3等", prize: 1000000, prizeLabel: "100万円", condition: "組下1ケタ・6ケタ一致（10本/U）", probLabel: "1 / 1,000,000", prob: 10 / 10000000 },
        { grade: "4等", prize: 10000, prizeLabel: "1万円", condition: "下3ケタ一致（2本）", probLabel: "1 / 500", prob: 20000 / 10000000 },
        { grade: "5等", prize: 3000, prizeLabel: "3,000円", condition: "下2ケタ一致", probLabel: "1 / 100", prob: 100000 / 10000000 },
        { grade: "6等", prize: 300, prizeLabel: "300円", condition: "下1ケタ一致", probLabel: "1 / 10", prob: 1000000 / 10000000 }
      ]
    },
    {
      id: "valentine-jumbo",
      name: "バレンタインジャンボ宝くじ",
      englishName: "Valentine Jumbo (2026 / 第1092回)",
      category: "jumbo",
      categoryLabel: "ジャンボ・普通くじ",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 300,
      priceLabel: "1枚 300円",
      maxPrize: 300000000,
      maxPrizeLabel: "3億円",
      maxPrizeNote: "1等2億円＋前後賞各5,000万円・2等1億円",
      firstPrize: 200000000,
      firstProbDenom: 10000000,
      firstProbLabel: "1 / 10,000,000",
      firstProbPercent: "0.00001%",
      anyWinProbLabel: "約 1 / 8.9（約11.2%）",
      expectedValue: 146.99,
      payoutRate: "約49.0%",
      schedule: "毎年2月上旬〜3月上旬発売・3月中旬抽せん",
      carryover: false,
      chooseNumbers: false,
      instantResult: false,
      simSupported: false,
      summary:
        "旧『グリーンジャンボ』から2018年に改称された、1年で最初のジャンボ宝くじ。2026年は2等1億円＆4等5万円の本数を大幅拡充し、公式サイトのネット販売で史上初の完売を記録しました。",
      mechanics:
        "1ユニット1,000万枚（2026年は11ユニット）。4等5万円が77,000本（約1/1,429）と手厚く、1枚あたりの理論還元率は約49.0%と5大ジャンボの中でも高水準です。同時発売のミニは前後賞合わせて3,000万円。",
      analogy:
        "1等2億円（1/1,000万）に加えて4等5万円が約1/1,429で狙えるため、中額当せんの満足度が高い設計です。",
      suitableFor: ["年初の運試しをしたい", "5万円クラスの中額当せんも狙いたい"],
      tiers: [
        { grade: "1等", prize: 200000000, prizeLabel: "2億円", condition: "組・6ケタ完全一致", probLabel: "1 / 10,000,000", prob: 1 / 10000000 },
        { grade: "1等の前後賞", prize: 50000000, prizeLabel: "5,000万円", condition: "1等と同組で前後1番違い", probLabel: "1 / 5,000,000", prob: 2 / 10000000 },
        { grade: "1等の組違い賞", prize: 100000, prizeLabel: "10万円", condition: "1等と組違い・同番号", probLabel: "約 1 / 101,010", prob: 99 / 10000000 },
        { grade: "2等", prize: 100000000, prizeLabel: "1億円", condition: "組・6ケタ完全一致（1本/U）", probLabel: "1 / 10,000,000", prob: 1 / 10000000 },
        { grade: "3等", prize: 1000000, prizeLabel: "100万円", condition: "組下1ケタ・6ケタ一致（10本/U）", probLabel: "1 / 1,000,000", prob: 10 / 10000000 },
        { grade: "4等", prize: 50000, prizeLabel: "5万円", condition: "下4ケタ等（7,000本/U）", probLabel: "約 1 / 1,429", prob: 7000 / 10000000 },
        { grade: "5等", prize: 10000, prizeLabel: "1万円", condition: "下3ケタ一致", probLabel: "1 / 1,000", prob: 10000 / 10000000 },
        { grade: "6等", prize: 3000, prizeLabel: "3,000円", condition: "下2ケタ一致", probLabel: "1 / 100", prob: 100000 / 10000000 },
        { grade: "7等", prize: 300, prizeLabel: "300円", condition: "下1ケタ一致", probLabel: "1 / 10", prob: 1000000 / 10000000 }
      ]
    },
    {
      id: "tsujyo-block",
      name: "全国通常・ブロック宝くじ",
      englishName: "National Regular & Regional Block Lotteries",
      category: "jumbo",
      categoryLabel: "ジャンボ・普通くじ",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 200,
      priceLabel: "1枚 100円〜200円（一部300円）",
      maxPrize: 200000000,
      maxPrizeLabel: "1,500万〜2億円",
      maxPrizeNote: "例：初夢宝くじ前後賞2億円／100円くじ1,500万円",
      firstPrize: 50000000,
      firstProbDenom: 2000000,
      firstProbLabel: "約 1 / 100万〜500万",
      firstProbPercent: "0.00002%〜0.0001%",
      anyWinProbLabel: "約 1 / 9（約11%）",
      expectedValue: 93.0,
      payoutRate: "約45%〜47%",
      schedule: "通年・毎月各種発売",
      carryover: false,
      chooseNumbers: false,
      instantResult: false,
      simSupported: false,
      summary:
        "ジャンボ以外の普通くじ総称。全国統一条件の『全国通常宝くじ』（初夢宝くじ・宝くじの日記念・実りの秋くじ等）と、4エリア別『ブロック宝くじ』（東京都・関東中部東北自治・近畿・西日本）および『レインボーくじ』があります。",
      mechanics:
        "1枚100円や200円の手頃な価格が中心で、発売枚数（ユニット規模）がジャンボより小さいため1等当せん確率は1/100万〜1/500万と高め。地域ならではの図柄や記念イベント協賛くじが年間を通じて入れ替わり発売されます。",
      analogy:
        "200円ブロックくじ（1等3,000万円・1/200万など）は、年末ジャンボの10倍の確率で数千万円が狙える穴場的存在です。",
      suitableFor: ["100円・200円で気軽に普通くじを楽しみたい", "ジャンボ発売期間外にも紙くじを買いたい"],
      tiers: [
        { grade: "1等（200円くじ代表例）", prize: 30000000, prizeLabel: "3,000万〜1.5億円", condition: "組・6ケタ一致（商品により異なる）", probLabel: "約 1 / 2,000,000", prob: 1 / 2000000 },
        { grade: "1等の前後賞", prize: 10000000, prizeLabel: "500万〜2,500万円", condition: "1等と同組で前後1番違い", probLabel: "約 1 / 1,000,000", prob: 2 / 2000000 },
        { grade: "2等・3等クラス", prize: 1000000, prizeLabel: "10万〜100万円", condition: "各回号の当せん条件に準拠", probLabel: "約 1 / 10万〜50万", prob: 1 / 200000 },
        { grade: "下位等級", prize: 2000, prizeLabel: "1,000円〜1万円", condition: "下2ケタ〜下3ケタ一致", probLabel: "1 / 100〜1 / 1,000", prob: 1 / 100 },
        { grade: "末等", prize: 200, prizeLabel: "100円〜200円", condition: "下1ケタ一致（購入額と同額）", probLabel: "1 / 10", prob: 1 / 10 }
      ]
    },

    /* --------------------------------------------------------------------
       2. 数字選択式宝くじ（ロト・ビンゴ5・ナンバーズ）
       -------------------------------------------------------------------- */
    {
      id: "loto7",
      name: "ロト7（LOTO 7）",
      englishName: "LOTO 7 — 1〜37から7個選択",
      category: "number",
      categoryLabel: "数字選択式",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 300,
      priceLabel: "1口 300円",
      maxPrize: 1200000000,
      maxPrizeLabel: "12億円",
      maxPrizeNote: "通常7億円・キャリーオーバー時最高12億円",
      firstPrize: 700000000,
      firstProbDenom: 10295472,
      firstProbLabel: "1 / 10,295,472",
      firstProbPercent: "0.0000097%",
      anyWinProbLabel: "約 1 / 25.8（約3.88%）",
      expectedValue: 135.0,
      payoutRate: "約45%（売上・口数で変動）",
      schedule: "通年販売・毎週金曜日 抽せん",
      carryover: true,
      chooseNumbers: true,
      instantResult: false,
      simSupported: true,
      summary:
        "数字選択式宝くじの最高峰。1〜37から異なる7個を選ぶだけで、通常1等7億円・キャリーオーバー発生時は日本宝くじ最高額タイとなる『1等12億円』を狙えます（2025年の改定で6億/10億から大幅増額）。",
      mechanics:
        "抽せんで本数字7個とボーナス数字2個が決定（ボーナス数字は2等・6等のみ使用）。全組み合わせは 37C7 = 10,295,472通り。数字をコンピュータに任せる『クイックピック』や継続購入も利用できます。",
      analogy:
        "1等確率（約1/1,030万）は年末ジャンボの約2倍当たりやすく、キャリーオーバー発生時は1口300円で12億円という圧倒的夢を誇ります。",
      suitableFor: ["毎週金曜に最高12億円のビッグドリームを追いかけたい", "キャリーオーバー発生時を狙い撃ちしたい"],
      tiers: [
        { grade: "1等", prize: 700000000, prizeLabel: "7億円（CO時最高12億円）", condition: "本数字7個すべて一致", probLabel: "1 / 10,295,472", prob: 1 / 10295472 },
        { grade: "2等", prize: 6100000, prizeLabel: "約610万円（理論値）", condition: "本数字6個＋ボーナス数字1個一致", probLabel: "約 1 / 735,391", prob: 14 / 10295472 },
        { grade: "3等", prize: 500000, prizeLabel: "50万円（理論値）", condition: "本数字6個一致", probLabel: "約 1 / 52,528", prob: 196 / 10295472 },
        { grade: "4等", prize: 6500, prizeLabel: "6,500円（理論値）", condition: "本数字5個一致", probLabel: "約 1 / 1,127", prob: 9135 / 10295472 },
        { grade: "5等", prize: 1400, prizeLabel: "1,400円（理論値）", condition: "本数字4個一致", probLabel: "約 1 / 72", prob: 142100 / 10295472 },
        { grade: "6等", prize: 1000, prizeLabel: "1,000円（理論値）", condition: "本数字3個＋ボーナス1〜2個一致", probLabel: "約 1 / 42", prob: 242550 / 10295472 }
      ]
    },
    {
      id: "loto6",
      name: "ロト6（LOTO 6）",
      englishName: "LOTO 6 — 1〜43から6個選択",
      category: "number",
      categoryLabel: "数字選択式",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 200,
      priceLabel: "1口 200円",
      maxPrize: 600000000,
      maxPrizeLabel: "6億円",
      maxPrizeNote: "通常2億円・キャリーオーバー時最高6億円",
      firstPrize: 200000000,
      firstProbDenom: 6096454,
      firstProbLabel: "1 / 6,096,454",
      firstProbPercent: "0.0000164%",
      anyWinProbLabel: "約 1 / 36.6（約2.73%）",
      expectedValue: 90.0,
      payoutRate: "約45%（売上・口数で変動）",
      schedule: "通年販売・毎週月・木曜日 抽せん（週2回）",
      carryover: true,
      chooseNumbers: true,
      instantResult: false,
      simSupported: true,
      summary:
        "日本で初めてキャリーオーバー制を導入した国民的数字選択式宝くじ。1口200円と手頃ながら、毎週月・木の週2回抽せんで、通常1等2億円・キャリーオーバー時最高6億円を狙えます。",
      mechanics:
        "1〜43から異なる6個を選択。抽せんで本数字6個＋ボーナス数字1個（2等判定用）が決まります。全組み合わせは 43C6 = 6,096,454通り。5等は原則固定1,000円です。",
      analogy:
        "1等確率（約1/610万）は年末ジャンボの約3.3倍当たりやすく、毎週2回のチャンスがあるため年間の1億円誕生口数が非常に多いのが特徴です。",
      suitableFor: ["200円で億万長者を週2回狙いたい", "好きな誕生日や過去出現データをもとに数字を選びたい"],
      tiers: [
        { grade: "1等", prize: 200000000, prizeLabel: "2億円（CO時最高6億円）", condition: "本数字6個すべて一致", probLabel: "1 / 6,096,454", prob: 1 / 6096454 },
        { grade: "2等", prize: 10000000, prizeLabel: "約1,000万円（理論値）", condition: "本数字5個＋ボーナス数字1個一致", probLabel: "約 1 / 1,016,076", prob: 6 / 6096454 },
        { grade: "3等", prize: 300000, prizeLabel: "30万円（理論値）", condition: "本数字5個一致", probLabel: "約 1 / 28,224", prob: 216 / 6096454 },
        { grade: "4等", prize: 6800, prizeLabel: "6,800円（理論値）", condition: "本数字4個一致", probLabel: "約 1 / 610", prob: 9990 / 6096454 },
        { grade: "5等", prize: 1000, prizeLabel: "1,000円（原則固定）", condition: "本数字3個一致", probLabel: "約 1 / 39", prob: 155400 / 6096454 }
      ]
    },
    {
      id: "miniloto",
      name: "ミニロト（MINI LOTO）",
      englishName: "MINI LOTO — 1〜31から5個選択",
      category: "number",
      categoryLabel: "数字選択式",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 200,
      priceLabel: "1口 200円",
      maxPrize: 40000000,
      maxPrizeLabel: "約1,000万円",
      maxPrizeNote: "理論値約1,000万円（法律上限4,000万円・COなし）",
      firstPrize: 10000000,
      firstProbDenom: 169911,
      firstProbLabel: "1 / 169,911",
      firstProbPercent: "0.000589%",
      anyWinProbLabel: "約 1 / 49.9（約2.00%）",
      expectedValue: 90.0,
      payoutRate: "約45%（売上・口数で変動）",
      schedule: "通年販売・毎週火曜日 抽せん",
      carryover: false,
      chooseNumbers: true,
      instantResult: false,
      simSupported: true,
      summary:
        "1〜31の数字（ちょうど1ヶ月の日付と同じ！）から5個を選ぶ、ロト系で最も1等が当たりやすい宝くじ。1等理論値は約1,000万円ですが、確率は約1/17万とロト6の約36倍も現実的です。",
      mechanics:
        "全組み合わせは 31C5 = 169,911通り。キャリーオーバーはありませんが、上位等級に当せん者がいない場合や上限4,000万円を超えた超過額は、その回の他の当せん口数がある最上位等級へ上乗せされます。",
      analogy:
        "1/169,911は満員の東京ドーム約3杯分から1人！ロト7の約60倍、年末ジャンボの約118倍という高い確率で1,000万円クラスが狙えます。",
      suitableFor: ["億より『実際に当たりそうな1,000万円』を狙いたい", "1〜31のカレンダー日付で数字を選びたい"],
      tiers: [
        { grade: "1等", prize: 10000000, prizeLabel: "約1,000万円（上限4,000万円）", condition: "本数字5個すべて一致", probLabel: "1 / 169,911", prob: 1 / 169911 },
        { grade: "2等", prize: 150000, prizeLabel: "約15万円（理論値）", condition: "本数字4個＋ボーナス数字1個一致", probLabel: "約 1 / 33,982", prob: 5 / 169911 },
        { grade: "3等", prize: 10000, prizeLabel: "1万円（理論値）", condition: "本数字4個一致", probLabel: "約 1 / 1,359", prob: 125 / 169911 },
        { grade: "4等", prize: 1000, prizeLabel: "1,000円（理論値）", condition: "本数字3個一致", probLabel: "約 1 / 52", prob: 3250 / 169911 }
      ]
    },
    {
      id: "bingo5",
      name: "ビンゴ5（BINGO 5）",
      englishName: "BINGO 5 — 3×3マスのビンゴ形式",
      category: "number",
      categoryLabel: "数字選択式",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 200,
      priceLabel: "1口 200円",
      maxPrize: 30000000,
      maxPrizeLabel: "約555万円",
      maxPrizeNote: "理論値約555万円（上限3,000万円・COなし）",
      firstPrize: 5550000,
      firstProbDenom: 390625,
      firstProbLabel: "1 / 390,625",
      firstProbPercent: "0.000256%",
      anyWinProbLabel: "約 1 / 6.0（約16.7%）",
      expectedValue: 90.0,
      payoutRate: "約45%（売上・口数で変動）",
      schedule: "通年販売・毎週水曜日 抽せん",
      carryover: false,
      chooseNumbers: true,
      instantResult: false,
      simSupported: true,
      summary:
        "縦横3×3マス（中央FREE）の残り8マスに割り当てられた各5数字から1個ずつ選び、タテ・ヨコ・ナナメの成立ライン数で賞金が決まるゲーム性豊かな数字選択式宝くじ。7等200円は約1/7の高確率！",
      mechanics:
        "全組み合わせは 5^8 = 390,625通り。1ライン成立（7等200円）から全8ライン成立（1等約555万円）まで7段階（※構造上7ラインのみ成立は不可能）。全体当せん確率が約1/6と高く、初心者でも当たりを実感しやすい設計です。",
      analogy:
        "7等（1ライン成立）は約7口に1口の確率！全体の約6回に1回は何らかの等級に当たるため、ロト系で最も手応えを感じやすい宝くじです。",
      suitableFor: ["ビンゴ感覚で楽しく数字を選びたい", "ハズレ続きになりにくい宝くじで遊びたい"],
      tiers: [
        { grade: "1等", prize: 5550000, prizeLabel: "約555万円（理論値）", condition: "8ライン成立（全8マス一致）", probLabel: "1 / 390,625", prob: 1 / 390625 },
        { grade: "2等", prize: 300000, prizeLabel: "30万円（理論値）", condition: "6ライン成立", probLabel: "約 1 / 24,414", prob: 16 / 390625 },
        { grade: "3等", prize: 45000, prizeLabel: "45,000円（理論値）", condition: "5ライン成立", probLabel: "約 1 / 8,138", prob: 48 / 390625 },
        { grade: "4等", prize: 18200, prizeLabel: "18,200円（理論値）", condition: "4ライン成立", probLabel: "約 1 / 2,035", prob: 192 / 390625 },
        { grade: "5等", prize: 2500, prizeLabel: "2,500円（理論値）", condition: "3ライン成立", probLabel: "約 1 / 313", prob: 1248 / 390625 },
        { grade: "6等", prize: 700, prizeLabel: "700円（理論値）", condition: "2ライン成立", probLabel: "約 1 / 59", prob: 6656 / 390625 },
        { grade: "7等", prize: 200, prizeLabel: "200円（原則固定）", condition: "1ライン成立", probLabel: "約 1 / 7", prob: 56832 / 390625 }
      ]
    },
    {
      id: "numbers4",
      name: "ナンバーズ4（NUMBERS 4）",
      englishName: "NUMBERS 4 — 4ケタの数字選択",
      category: "number",
      categoryLabel: "数字選択式",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 200,
      priceLabel: "1口 200円",
      maxPrize: 20000000,
      maxPrizeLabel: "約90万円",
      maxPrizeNote: "ストレート理論値90万円（法律上限2,000万円）",
      firstPrize: 900000,
      firstProbDenom: 10000,
      firstProbLabel: "1 / 10,000",
      firstProbPercent: "0.01%",
      anyWinProbLabel: "1 / 417（ボックス4異）〜 1 / 10,000",
      expectedValue: 90.0,
      payoutRate: "約45%（売上・口数で変動）",
      schedule: "通年販売・毎週月〜金曜日 抽せん（週5回）",
      carryover: false,
      chooseNumbers: true,
      instantResult: false,
      simSupported: true,
      summary:
        "0000〜9999の好きな4ケタの数字を選ぶ平日毎日抽せんの宝くじ。並び順までピタリと当てる『ストレート』（1/10,000・理論値90万円）に加え、順不同の『ボックス』や両方狙う『セット』を選べます。",
      mechanics:
        "同じ数字の重複も可（例：7712）。ただし『1111』など4桁すべて同一数字はストレート専用となり、ボックス・セット申込不可。ボックスは選ぶ数字の重複パターン（4異＝24通り／1組重複＝12通り／2組重複＝6通り／3個重複＝4通り）で確率と理論賞金が変動します。",
      analogy:
        "ストレート1/10,000は、人気数字（誕生日やゾロ目）を避けて購入すると当せん口数が減り、100万円超の配当になることもあります。",
      suitableFor: ["平日毎日ワクワクしたい", "100万円前後を現実的な確率（1/10,000）で狙いたい"],
      tiers: [
        { grade: "ストレート", prize: 900000, prizeLabel: "900,000円（理論値）", condition: "4ケタの数字と並び順が完全一致", probLabel: "1 / 10,000", prob: 1 / 10000 },
        { grade: "ボックス（4桁全異）", prize: 37500, prizeLabel: "37,500円（理論値）", condition: "4ケタの数字一致・順不同（24通り）", probLabel: "約 1 / 417", prob: 24 / 10000 },
        { grade: "セット（ストレート）", prize: 468700, prizeLabel: "468,700円（理論値）", condition: "ストレート＆ボックス半分ずつ・順一致", probLabel: "1 / 10,000", prob: 1 / 10000 },
        { grade: "セット（ボックス）", prize: 18700, prizeLabel: "18,700円（理論値）", condition: "セット申込でボックスのみ一致（23通り）", probLabel: "約 1 / 435", prob: 23 / 10000 }
      ]
    },
    {
      id: "numbers3",
      name: "ナンバーズ3（NUMBERS 3）",
      englishName: "NUMBERS 3 — 3ケタの数字選択",
      category: "number",
      categoryLabel: "数字選択式",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 200,
      priceLabel: "1口 200円",
      maxPrize: 90000,
      maxPrizeLabel: "約9万円",
      maxPrizeNote: "ストレート理論値9万円（ミニは1/100で9,000円）",
      firstPrize: 90000,
      firstProbDenom: 1000,
      firstProbLabel: "1 / 1,000",
      firstProbPercent: "0.1%",
      anyWinProbLabel: "1 / 100（ミニ）〜 1 / 1,000（ストレート）",
      expectedValue: 90.0,
      payoutRate: "約45%（売上・口数で変動）",
      schedule: "通年販売・毎週月〜金曜日 抽せん（週5回）",
      carryover: false,
      chooseNumbers: true,
      instantResult: false,
      simSupported: true,
      summary:
        "000〜999の3ケタを選ぶ、現行宝くじ屈指の手堅さを誇る数字選択式宝くじ。ストレートでも1/1,000（約9万円）、下2ケタだけを当てる『ミニ』なら1/100（約9,000円）と抜群の当たりやすさです。",
      mechanics:
        "申込タイプはストレート・ボックス・セット・ミニの4種類。平日月〜金に毎日抽せんが行われ、宝くじ公式サイト・売り場・コンビニ・銀行ATMから手軽に購入できます（『111』等ゾロ目はボックス・セット不可）。",
      analogy:
        "『ミニ』の1/100は1%！100回買えば理論上1回当たる計算で、コツコツ当てて楽しみたい理論派に根強い人気があります。",
      suitableFor: ["とにかく当てやすい現行宝くじを探している", "お小遣い稼ぎ感覚で毎日予想を楽しみたい"],
      tiers: [
        { grade: "ストレート", prize: 90000, prizeLabel: "90,000円（理論値）", condition: "3ケタの数字と並び順が完全一致", probLabel: "1 / 1,000", prob: 1 / 1000 },
        { grade: "ボックス（3桁全異）", prize: 15000, prizeLabel: "15,000円（理論値）", condition: "3ケタの数字一致・順不同（6通り）", probLabel: "約 1 / 167", prob: 6 / 1000 },
        { grade: "セット（ストレート）", prize: 52500, prizeLabel: "52,500円（理論値）", condition: "セット申込でストレート一致", probLabel: "1 / 1,000", prob: 1 / 1000 },
        { grade: "セット（ボックス）", prize: 7500, prizeLabel: "7,500円（理論値）", condition: "セット申込でボックスのみ一致（5通り）", probLabel: "1 / 200", prob: 5 / 1000 },
        { grade: "ミニ", prize: 9000, prizeLabel: "9,000円（理論値）", condition: "下2ケタの数字と並び順が一致", probLabel: "1 / 100", prob: 10 / 1000 }
      ]
    },

    /* --------------------------------------------------------------------
       3. 即時抽せん・ネット専用宝くじ（スクラッチ・クイックワン）
       -------------------------------------------------------------------- */
    {
      id: "scratch",
      name: "スクラッチ（SCRATCH）",
      englishName: "Instant Scratch Tickets",
      category: "instant",
      categoryLabel: "即時抽せん",
      legalType: "自治宝くじ（当せん金付証票法）",
      status: "active",
      price: 200,
      priceLabel: "1枚 100円・200円・300円",
      maxPrize: 5000000,
      maxPrizeLabel: "100万〜500万円",
      maxPrizeNote: "定番200円券は1等100万〜300万円（特別回は最高5,000万円）",
      firstPrize: 1000000,
      firstProbDenom: 100000,
      firstProbLabel: "約 1 / 10万〜50万",
      firstProbPercent: "0.0002%〜0.001%",
      anyWinProbLabel: "約 1 / 4〜1 / 8（商品別）",
      expectedValue: 92.0,
      payoutRate: "約45%〜47%",
      schedule: "通年・宝くじ売り場で随時発売（ネット販売なし）",
      carryover: false,
      chooseNumbers: false,
      instantResult: true,
      simSupported: false,
      summary:
        "券面の銀色の部分をコインで削ったその場で当たりがわかる即時抽せん宝くじ。アニメコラボ（ワンピース、薬屋のひとりごと等）や『トリプルマッチ』『タテ・ヨコ・ナナメ』『ハッピーカウント』など多彩なゲームルールが魅力です。",
      mechanics:
        "全国の宝くじ売り場限定（インターネット購入非対応）。価格は200円が主力で、100円・300円券も登場します。1等金額と本数は回号ごとに異なり、定番の200円・1等100万円クラスでは1等約1/10万〜1/20万、末等200円が1/5〜1/10程度の設計が多く見られます。",
      analogy:
        "抽せん日を待つ必要がなく、5万円以下の当せん金ならその場で売り場にて換金可能。パーティーやちょっとした手土産にも人気です。",
      suitableFor: ["削る手触りとその場でわかるスリルを楽しみたい", "人気キャラクターコラボ券を集めたい"],
      tiers: [
        { grade: "1等（200円・100万円回代表例）", prize: 1000000, prizeLabel: "100万円（商品により10万〜5,000万円）", condition: "指定絵柄が条件数そろう", probLabel: "約 1 / 100,000〜200,000", prob: 1 / 150000 },
        { grade: "2等クラス", prize: 100000, prizeLabel: "5万〜10万円", condition: "上位絵柄がそろう", probLabel: "約 1 / 10,000〜50,000", prob: 1 / 25000 },
        { grade: "3等・4等クラス", prize: 10000, prizeLabel: "1,000円〜1万円", condition: "中位絵柄がそろう", probLabel: "約 1 / 100〜1 / 1,000", prob: 1 / 500 },
        { grade: "末等（Wチャンス含む）", prize: 200, prizeLabel: "200円（購入額と同額）", condition: "末等絵柄一致", probLabel: "約 1 / 5〜1 / 10", prob: 1 / 8 }
      ]
    },
    {
      id: "quickone",
      name: "クイックワン（Quick One）",
      englishName: "Quick One — ネット専用即時ゲームくじ",
      category: "instant",
      categoryLabel: "即時抽せん",
      legalType: "自治宝くじ（当せん金付証票法・ネット専用）",
      status: "active",
      price: 300,
      priceLabel: "1枚 100円・200円・300円・500円",
      maxPrize: 50000000,
      maxPrizeLabel: "30万〜5,000万円",
      maxPrizeNote: "価格帯別・特別回では1等1億円も登場",
      firstPrize: 30000000,
      firstProbDenom: 1000000,
      firstProbLabel: "約 1 / 20万〜100万",
      firstProbPercent: "0.0001%〜0.0005%",
      anyWinProbLabel: "約 1 / 4〜1 / 5（末等1/5が多い）",
      expectedValue: 138.0,
      payoutRate: "約45%〜47%",
      schedule: "宝くじ公式サイト限定・原則24時間いつでも購入＆即結果",
      carryover: false,
      chooseNumbers: false,
      instantResult: true,
      simSupported: false,
      summary:
        "宝くじ公式サイト限定のインターネット専用即時くじ。スマホやPCから購入直後にミニゲーム（ピンボール、PK対決、カプセルトイ等）に挑戦してその場で結果が判明します。100円〜500円まで複数タイトルが毎月入れ替わります。",
      mechanics:
        "当せん結果は購入時に決定されており、ゲームの腕前では変わりません。商品ごとに設計が大きく異なり、例えば2026年10月回では『300円・1等3,000万円（1/100万）』から『300円・3等1万円が1/250で当たる特化型』まで多彩。末等（購入額同額）は1/5（20%）設定が定番です。",
      analogy:
        "スクラッチのデジタル版とも言える存在。深夜やスキマ時間でも24時間チャレンジでき、当せん金は登録口座へ自動振込されます。",
      suitableFor: ["売り場に行かずスマホで今すぐ結果を知りたい", "毎月の回号から確率の良いゲームを選んで遊びたい"],
      tiers: [
        { grade: "1等（300円高額回代表例）", prize: 30000000, prizeLabel: "3,000万円（500円回は5,000万〜1億円も）", condition: "ゲーム演出で1等確定", probLabel: "1 / 1,000,000", prob: 1 / 1000000 },
        { grade: "2等（同代表例）", prize: 1000000, prizeLabel: "100万円", condition: "ゲーム演出で2等確定", probLabel: "1 / 100,000", prob: 1 / 100000 },
        { grade: "3等（同代表例）", prize: 10000, prizeLabel: "1万円", condition: "ゲーム演出で3等確定（特化回では1/250も）", probLabel: "約 1 / 9,091（回により1/250）", prob: 1 / 9091 },
        { grade: "中位等級", prize: 1000, prizeLabel: "500円〜3,000円", condition: "4等〜8等相当", probLabel: "約 1 / 25〜1 / 2,500", prob: 1 / 25 },
        { grade: "末等", prize: 300, prizeLabel: "100円〜500円（購入額同額）", condition: "末等当せん", probLabel: "1 / 5（20%）", prob: 1 / 5 }
      ]
    },

    /* --------------------------------------------------------------------
       4. 販売終了アーカイブ（2026年最新ステータス反映）
       -------------------------------------------------------------------- */
    {
      id: "kisekae-qoochan",
      name: "着せかえクーちゃん（販売終了）",
      englishName: "Kisekae Qoochan — 2026年4月13日販売終了",
      category: "archive",
      categoryLabel: "販売終了アーカイブ",
      legalType: "自治宝くじ（ネット専用・販売終了）",
      status: "discontinued",
      price: 100,
      priceLabel: "1口 100円（終了）",
      maxPrize: 10500,
      maxPrizeLabel: "約10,500円",
      maxPrizeNote: "理論値・2026年4月13日をもって販売終了",
      firstPrize: 10500,
      firstProbDenom: 625,
      firstProbLabel: "1 / 625",
      firstProbPercent: "0.16%",
      anyWinProbLabel: "約 1 / 5.5（約18.1%）",
      expectedValue: 45.0,
      payoutRate: "約45%（理論値）",
      schedule: "※2026年4月13日販売終了（旧：毎週月〜金抽せん）",
      carryover: false,
      chooseNumbers: true,
      instantResult: false,
      simSupported: false,
      summary:
        "5種類のフルーツ絵柄から4個を選ぶ、宝くじ公式サイト専用の絵柄選択式宝くじ。全625通りという圧倒的な1等確率（1/625）で親しまれましたが、2026年4月13日をもって販売終了となりました。",
      mechanics:
        "全組み合わせは 5^4 = 625通り。1口100円で1等理論値10,500円（4絵柄完全一致）、2等500円（3絵柄一致・16/625）、3等100円（2絵柄一致・96/625）。購入済み分の抽せん結果照会は販売終了後も確認可能です。",
      analogy:
        "歴代日本の宝くじの中で最も1等が当たりやすい（0.16%）くじとして知られていました。現行で当たりやすさを求めるなら『ナンバーズ3（ミニ：1/100）』や『ビンゴ5（7等：約1/7）』が後継候補になります。",
      suitableFor: ["歴代宝くじの確率データを比較研究したい", "過去の絵柄選択式くじの仕組みを知りたい"],
      tiers: [
        { grade: "1等", prize: 10500, prizeLabel: "10,500円（理論値）", condition: "4個すべての絵柄と順序が一致", probLabel: "1 / 625", prob: 1 / 625 },
        { grade: "2等", prize: 500, prizeLabel: "500円（理論値）", condition: "3個の絵柄と位置が一致", probLabel: "約 1 / 39（16/625）", prob: 16 / 625 },
        { grade: "3等", prize: 100, prizeLabel: "100円（理論値）", condition: "2個の絵柄と位置が一致", probLabel: "約 1 / 6.5（96/625）", prob: 96 / 625 }
      ]
    },

    /* --------------------------------------------------------------------
       5. スポーツくじ（スポーツ振興投票法・JSC管轄 — 比較参考）
       -------------------------------------------------------------------- */
    {
      id: "mega-big",
      name: "MEGA BIG（メガビッグ）",
      englishName: "Sports Lottery MEGA BIG — スポーツくじ",
      category: "sports",
      categoryLabel: "スポーツくじ（比較）",
      legalType: "スポーツ振興くじ（スポーツ振興投票法・19歳未満禁止）",
      status: "active",
      price: 300,
      priceLabel: "1口 300円",
      maxPrize: 1200000000,
      maxPrizeLabel: "12億円",
      maxPrizeNote: "通常最高7億円・CO時最高12億円（非課税）",
      firstPrize: 700000000,
      firstProbDenom: 16777216,
      firstProbLabel: "1 / 16,777,216",
      firstProbPercent: "0.00000596%",
      anyWinProbLabel: "約 1 / 71（理論値）",
      expectedValue: 150.0,
      payoutRate: "50.0%（売上金額の50%を配分）",
      schedule: "サッカー開催節ごと（概ね週1回）",
      carryover: true,
      chooseNumbers: false,
      instantResult: false,
      simSupported: false,
      summary:
        "日本スポーツ振興センター（JSC）が運営する最高12億円のスポーツくじ。指定サッカー12試合の合計得点数（4択）をコンピュータが完全ランダム選択するため、サッカー知識は一切不要です。",
      mechanics:
        "自治宝くじとは法律が異なり『スポーツ振興投票法』に基づくため、19歳未満は購入不可。一方で当せん金は同じく非課税、払戻率は50%と自治宝くじ（約46.5%）よりわずかに高めです。全組み合わせは 4^12 = 16,777,216通り（試合中止時は成立条件により確率が変動）。",
      analogy:
        "理論確率1/1,678万はロト7より厳しいものの、試合中止が起きた開催回では実質確率が大幅に上がる特殊な性質があります。",
      suitableFor: ["予想不要で最高12億円を狙いたい", "払戻率50%＆スポーツ振興への貢献に共感する"],
      tiers: [
        { grade: "1等", prize: 700000000, prizeLabel: "最高7億円（CO時最高12億円）", condition: "12試合すべて一致（配分70%）", probLabel: "1 / 16,777,216", prob: 1 / 16777216 },
        { grade: "2等", prize: 5000000, prizeLabel: "売上・口数変動（配分14%）", condition: "1試合はずれ", probLabel: "約 1 / 466,034", prob: 36 / 16777216 },
        { grade: "3等", prize: 40000, prizeLabel: "売上・口数変動（配分2%）", condition: "2試合はずれ", probLabel: "約 1 / 28,244", prob: 594 / 16777216 },
        { grade: "4等", prize: 6000, prizeLabel: "売上・口数変動（配分3%）", condition: "3試合はずれ", probLabel: "約 1 / 2,824", prob: 5940 / 16777216 },
        { grade: "5等", prize: 1500, prizeLabel: "売上・口数変動（配分5%）", condition: "4試合はずれ", probLabel: "約 1 / 418", prob: 40095 / 16777216 },
        { grade: "6等", prize: 400, prizeLabel: "売上・口数変動（配分6%）", condition: "5試合はずれ", probLabel: "約 1 / 87", prob: 192456 / 16777216 }
      ]
    },
    {
      id: "big",
      name: "BIG（ビッグ）",
      englishName: "Sports Lottery BIG — 14試合×3択",
      category: "sports",
      categoryLabel: "スポーツくじ（比較）",
      legalType: "スポーツ振興くじ（スポーツ振興投票法・19歳未満禁止）",
      status: "active",
      price: 300,
      priceLabel: "1口 300円",
      maxPrize: 600000000,
      maxPrizeLabel: "6億円",
      maxPrizeNote: "通常最高3億円・CO時最高6億円（非課税）",
      firstPrize: 300000000,
      firstProbDenom: 4782969,
      firstProbLabel: "1 / 4,782,969",
      firstProbPercent: "0.0000209%",
      anyWinProbLabel: "約 1 / 59（理論値）",
      expectedValue: 150.0,
      payoutRate: "50.0%（売上金額の50%を配分）",
      schedule: "サッカー開催節ごと（概ね週1回）",
      carryover: true,
      chooseNumbers: false,
      instantResult: false,
      simSupported: false,
      summary:
        "指定サッカー14試合の90分間結果（勝ち・負け・その他）をコンピュータがランダム選択する定番スポーツくじ。1等理論確率は約1/478万とロト6（約1/610万）よりも高く、キャリーオーバー時は最高6億円です。",
      mechanics:
        "全組み合わせは 3^14 = 4,782,969通り。当せん金配分の80%が1等に集中するトップヘビー構造で、年間数十本もの億万長者が誕生します（2025年実績：1等25本）。19歳未満は購入禁止。",
      analogy:
        "6億円が狙えるくじの中では1等確率約1/478万と最良クラス！ロト6より約1.27倍当たりやすい計算です。",
      suitableFor: ["予想なしで最高6億円を効率よく狙いたい", "ロト6より少し確率の良い高額くじを探している"],
      tiers: [
        { grade: "1等", prize: 300000000, prizeLabel: "最高3億円（CO時最高6億円）", condition: "14試合すべて一致（配分80%）", probLabel: "1 / 4,782,969", prob: 1 / 4782969 },
        { grade: "2等", prize: 1500000, prizeLabel: "売上・口数変動（配分7%）", condition: "1試合はずれ", probLabel: "約 1 / 170,820", prob: 28 / 4782969 },
        { grade: "3等", prize: 30000, prizeLabel: "売上・口数変動（配分2%）", condition: "2試合はずれ", probLabel: "約 1 / 13,140", prob: 364 / 4782969 },
        { grade: "4等", prize: 6000, prizeLabel: "売上・口数変動（配分3%）", condition: "3試合はずれ", probLabel: "約 1 / 1,643", prob: 2912 / 4782969 },
        { grade: "5等", prize: 1200, prizeLabel: "売上・口数変動（配分3%）", condition: "4試合はずれ", probLabel: "約 1 / 299", prob: 16016 / 4782969 },
        { grade: "6等", prize: 500, prizeLabel: "売上・口数変動（配分5%）", condition: "5試合はずれ", probLabel: "約 1 / 75", prob: 64064 / 4782969 }
      ]
    },
    {
      id: "big-series",
      name: "100円BIG / BIG1000 / mini BIG",
      englishName: "Other BIG Lineup & toto / WINNER / DUNK",
      category: "sports",
      categoryLabel: "スポーツくじ（比較）",
      legalType: "スポーツ振興くじ（スポーツ振興投票法・19歳未満禁止）",
      status: "active",
      price: 100,
      priceLabel: "1口 100円〜200円",
      maxPrize: 200000000,
      maxPrizeLabel: "100万〜2億円",
      maxPrizeNote: "100円BIG最高2億／BIG1000約1千万／mini BIG約100万",
      firstPrize: 10000000,
      firstProbDenom: 177147,
      firstProbLabel: "1 / 19,683〜1 / 478万",
      firstProbPercent: "0.00002%〜0.0051%",
      anyWinProbLabel: "約 1 / 121（mini BIG）",
      expectedValue: 100.0,
      payoutRate: "50.0%",
      schedule: "サッカー・バスケ開催節ごと",
      carryover: true,
      chooseNumbers: false,
      instantResult: false,
      simSupported: false,
      summary:
        "予算や確率に合わせて選べるスポーツくじの姉妹ラインナップ。100円で最高2億円の『100円BIG』、約1/17.7万で1,000万円の『BIG1000』、約1/2万で100万円の『mini BIG』のほか、自分で予想する『toto』『WINNER』やバスケくじ『DUNK』もあります。",
      mechanics:
        "いずれも払戻率50%・当せん金非課税・19歳未満購入禁止。mini BIGは9試合（3^9 = 19,683通り）で年間1,800本以上の1等当せんが生まれる高確率くじです。",
      analogy:
        "mini BIGの1等1/19,683（約100万円）は、ナンバーズ4ストレート（1/10,000・約90万円）とほぼ同レンジの現実的な確率です。",
      suitableFor: ["100円から気軽に億を狙いたい（100円BIG）", "100万円〜1,000万円を高い確率で狙いたい（mini BIG / BIG1000）"],
      tiers: [
        { grade: "100円BIG 1等（1口100円）", prize: 200000000, prizeLabel: "最高1億円（CO時最高2億円）", condition: "14試合すべて一致（配分76%）", probLabel: "1 / 4,782,969", prob: 1 / 4782969 },
        { grade: "BIG1000 1等（1口200円）", prize: 10000000, prizeLabel: "約1,000万円（理論値）", condition: "11試合すべて一致（配分60%）", probLabel: "1 / 177,147", prob: 1 / 177147 },
        { grade: "mini BIG 1等（1口200円）", prize: 1000000, prizeLabel: "約100万円（理論値）", condition: "9試合すべて一致（配分50%）", probLabel: "1 / 19,683", prob: 1 / 19683 },
        { grade: "mini BIG 2等 / 3等", prize: 15000, prizeLabel: "変動配当（2等20% / 3等30%）", condition: "1〜2試合はずれ", probLabel: "約 1 / 1,094・1 / 137", prob: 1 / 137 }
      ]
    }
  ];

  // 令和6年度 宝くじ売上（販売実績額 7,598億円）の配分内訳（宝くじ公式サイト公表値）
  const REVENUE_BREAKDOWN = [
    { label: "当せん金（購入者への払戻）", percent: 46.5, amount: "3,529億円", color: "#C63527" },
    { label: "収益金（都道府県・20指定都市の公共事業等）", percent: 36.2, amount: "2,750億円", color: "#1F4E79" },
    { label: "印刷経費・売りさばき手数料など", percent: 16.0, amount: "1,218億円", color: "#B5892E" },
    { label: "社会貢献広報費", percent: 1.3, amount: "101億円", color: "#5E6775" }
  ];

  // 公営競技・くじの払戻率（還元率）比較
  const PAYOUT_COMPARISON = [
    { name: "自治宝くじ（ジャンボ・ロト・スクラッチ等）", rate: 46.5, note: "令和6年度実績・非課税", color: "#C63527" },
    { name: "スポーツくじ（BIG・toto・WINNER）", rate: 50.0, note: "法定50%・非課税", color: "#9E621C" },
    { name: "オートレース", rate: 70.0, note: "一時所得として課税対象", color: "#5E6775" },
    { name: "競馬（JRA）・競輪・ボートレース", rate: 75.0, note: "券種により70〜80%・課税対象", color: "#1F4E79" }
  ];

  // よくある質問 FAQ
  const FAQS = [
    {
      q: "宝くじの当せん金に税金（所得税・住民税）はかかりますか？",
      a: "かかりません。当せん金付証票法第13条により、日本国内で発売される宝くじ（およびスポーツくじ）の当せん金は所得税・住民税が非課税で、確定申告も不要です。ただし、受け取った当せん金を家族や友人に分け与えると「贈与税」の対象となるため、複数人で共同購入する場合は必ず全員で銀行窓口へ行き、持分に応じた『当せん証明書』を発行してもらうのが安全です。"
    },
    {
      q: "「連番」と「バラ」ではどちらが当たりやすいですか？",
      a: "1枚あたりの1等当せん確率はどちらも完全に同じです。違いは『前後賞の狙い方』にあります。連番は1等と前後賞（計10億円など）を同時に狙える爆発力が魅力ですが、1等の番号と大きく外れると一瞬で結果がわかってしまいます。バラは前後賞と1等の同時当せんはできませんが、10枚すべて番号が異なるため1枚ずつ確認するワクワク感が長続きします。"
    },
    {
      q: "当せん金の受け取り期限（時効）はいつまでですか？",
      a: "支払開始日（通常は抽せん日の数日後）から「1年間」です。1年を1日でも過ぎると時効となり、受け取れなくなります。実際、令和7年度には約85億円もの当せん金が換金されないまま時効を迎えています。公式サイトのネット購入を利用すれば自動で登録口座へ振り込まれるため、換金忘れを防げます。"
    },
    {
      q: "宝くじ売り場で現金受取できる上限額はいくらですか？",
      a: "1当せん金（1口）あたり5万円以下なら全国の宝くじ売り場でその場で受け取れます（『5万円マーク』または『10万円マーク』のある売り場では10万円以下まで対応）。5万円（または10万円）を超える場合はみずほ銀行の本支店窓口での手続きとなり、100万円超は印鑑、200万円超は運転免許証などの本人確認書類が必要です（高額の場合は確認手続きに1週間前後かかります）。"
    },
    {
      q: "「理論値」と実際の当せん金額が違うのはなぜですか？",
      a: "ロト・ビンゴ5・ナンバーズなどの数字選択式宝くじは、その回の売上金額から当せん金総額を算出し、各等級の当せん口数で均等割りする仕組みです。理論値は『すべての数字が均等に買われた場合』の計算値のため、誕生日（1〜31）やゾロ目など人気数字が抽せんされると当せん口数が増えて配当は低く、逆に不人気数字が出ると理論値を大きく上回る配当になります。"
    },
    {
      q: "自治宝くじ（ジャンボ・ロト等）とスポーツくじ（BIG・toto等）の違いは何ですか？",
      a: "根拠となる法律と管轄が異なります。自治宝くじは『当せん金付証票法』（総務省・全国都道府県及び20指定都市発売）で年齢制限がなく、収益金は自治体の公共事業に使われます。一方、スポーツくじは『スポーツ振興投票法』（文部科学省・JSC運営）で19歳未満の購入が法律で禁じられており、収益金はスポーツ施設の整備や選手育成に充てられます。"
    }
  ];

  return {
    CATEGORIES,
    LOTTERIES,
    REVENUE_BREAKDOWN,
    PAYOUT_COMPARISON,
    FAQS
  };
})();
