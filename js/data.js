/* ==========================================================================
   Insight Nepal Travels, Treks and Expedition — Multi-Page Multilingual Data
   Sections:
     1. himalayan        -> himalayan-expeditions.html
     2. inside-kathmandu -> inside-kathmandu.html
     3. outside-kathmandu-> outside-kathmandu.html
   Languages: English (en), Japanese (ja), Nepali (ne)
   ========================================================================== */

const CURRENCY_RATES = {
  USD: { symbol: "$", rate: 1, code: "USD" },
  NPR: { symbol: "रू ", rate: 135, code: "NPR" },
  JPY: { symbol: "¥", rate: 152, code: "JPY" }
};

const TRIPS = [
  /* ===================== 1. HIMALAYAN RANGES EXPEDITIONS ===================== */
  {
    id: "everest-expedition",
    slug: "tour-everest-expedition.html",
    section: "himalayan",
    range: "khumbu",
    image: "assets/images/everest-expedition.jpg",
    budgetUsd: 44500,
    days: 60,
    elevationM: 8848,
    difficultyKey: "extreme",
    featured: true,
    title: {
      en: "Mt. Everest South Col Expedition (8,848.86m)",
      ja: "エベレスト南東稜遠征隊 (8,848.86m)",
      ne: "सगरमाथा दक्षिणी मोहडा आरोहण अभियान (८,८४८.८६ मि.)"
    },
    rangeLabel: {
      en: "Mahalangur / Khumbu Range",
      ja: "マハラングル・クンブ山群",
      ne: "महालङ्गुर / खुम्बु हिमशृङ्खला"
    },
    location: {
      en: "Sagarmatha, Khumbu Icefall",
      ja: "サガルマータ・クンブ氷河",
      ne: "सगरमाथा, खुम्बु आइसफल"
    },
    bestTime: {
      en: "Apr–May (Spring Window)",
      ja: "4月〜5月（春季）",
      ne: "चैत–जेठ (वसन्त ऋतु)"
    },
    summary: {
      en: "Stand atop Earth's highest summit along the historic South Col route, guided 1:1 by multi-time Everest summiteer Sherpas with heated Base Camp, precision weather routing, and comprehensive high-altitude logistics.",
      ja: "歴史あるサウスコル・ルートから地球最高峰へ。複数回の登頂実績を持つシェルパが1対1で支え、暖房完備のベースキャンプと精密気象予報で安全第一の遠征をご案内します。",
      ne: "अनुभवी सगरमाथा आरोही शेर्पाहरूको १:१ साथ, तातो आधार शिविर र सटीक मौसम पूर्वानुमानसहित ऐतिहासिक दक्षिणी मोहडाबाट विश्वको सर्वोच्च शिखर पुग्ने अभियान।"
    },
    highlights: {
      en: ["1:1 IFMGA / UIAGM Sherpa support", "Heated dining & medical tent at EBC", "Precision Himalayan weather forecasting", "Helicopter contingency coordination"],
      ja: ["1対1の専属クライミングシェルパ", "暖房完備のEBCダイニング＆医療テント", "精密ヒマラヤ気象予報連携", "緊急ヘリレスキュー手配"],
      ne: ["१:१ दक्ष आरोहण शेर्पा सहयोग", "तातो डाइनिङ र मेडिकल टेन्ट सुविधा", "हिमाली मौसम पूर्वानुमान समन्वय", "आकस्मिक हेलिकप्टर उद्धार व्यवस्था"]
    },
    itinerary: {
      en: [
        "Day 1–12: Kathmandu permit briefing, Lukla flight & acclimatization trek to Everest Base Camp (5,364m)",
        "Day 13–24: Traditional Puja ceremony, Khumbu Icefall ladder training & Rotation 1 to Camp I & II",
        "Day 25–38: Acclimatization Rotation 2 to Camp III (7,200m) & Namche valley recovery",
        "Day 39–54: Summit push via Camp IV South Col (7,906m) to Mt. Everest Summit (8,848.86m)",
        "Day 55–60: Safe descent to Base Camp, Lukla return flight & celebration dinner in Kathmandu"
      ],
      ja: [
        "1〜12日目: カトマンズでの許可手続き、ルクラ経由EBC(5,364m)到着",
        "13〜24日目: プジャ祈祷式、クンブ氷河訓練、第1次順応(C1・C2)",
        "25〜38日目: 第2次順応(C3: 7,200m)＆ナムチェでの休養リカバリー",
        "39〜54日目: サウスコルC4(7,906m)を経てエベレスト山頂(8,848.86m)アタック",
        "55〜60日目: EBCへ無事帰還、ルクラ空路移動＆カトマンズ祝賀会"
      ],
      ne: [
        "दिन १–१२: काठमाडौं अनुमति प्रक्रिया, लुक्ला उडान र आधार शिविर (५,३६४ मि.)",
        "दिन १३–२४: पूजा समारोह, आइसफल अभ्यास र क्याम्प १–२ रोटेसन",
        "दिन २५–३८: क्याम्प ३ (७,२०० मि.) उचाइ अनुकूलन र नाम्चे विश्राम",
        "दिन ३९–५४: साउथ कोल क्याम्प ४ (७,९०६ मि.) हुँदै सगरमाथा शिखर (८,८४८.८६ मि.)",
        "दिन ५५–६०: आधार शिविर फिर्ती, लुक्ला उडान र काठमाडौंमा सम्मान रात्रिभोज"
      ]
    },
    inclusions: {
      en: ["8,000m double mountaineering boots, crampons, ice axe & harness", "Expedition down suit, Gore-Tex shell, thermal layers & -20°C sleeping bag", "High-altitude rescue & helicopter evacuation insurance (up to 8,850m)", "International flights, Nepal tourist visa & personal medical clearance", "Glacier UV goggles, summit energy gels & personal headlamp"],
      ja: ["8,000m対応二重登山靴・アイゼン・ピッケル・ハーネス一式", "高所用ダウンウェア・ゴアテックス外着・-20℃対応寝袋", "標高8,850mまでカバーする海外山岳救助・ヘリ保険", "国際線航空券・ネパール観光ビザ・事前健康診断書", "雪山用UVゴーグル・行動食ジェル・予備ヘッドランプ"],
      ne: ["८,००० मि. उपयुक्त डबल बुट, क्र्याम्पन, आइस बञ्चरो र हार्नेस", "हिमाली डाउन सुट, वाटरप्रुफ ज्याकेट र -२०°C स्लिपिङ ब्याग", "८,८५० मि. सम्म समेट्ने उच्च हिमाली हेलिकप्टर उद्धार बीमा", "अन्तर्राष्ट्रिय हवाई टिकट, नेपाल भिसा र स्वास्थ्य प्रमाणपत्र", "हिमाली UV चश्मा, व्यक्तिगत औषधि र हेडल्याम्प"]
    }
  },
  {
    id: "ama-dablam",
    slug: "tour-ama-dablam.html",
    section: "himalayan",
    range: "khumbu",
    image: "assets/images/ama-dablam.jpg",
    budgetUsd: 6800,
    days: 28,
    elevationM: 6812,
    difficultyKey: "extreme",
    featured: true,
    title: {
      en: "Mt. Ama Dablam Technical Climb (6,812m)",
      ja: "アマ・ダブラム技術登攀遠征 (6,812m)",
      ne: "आमा दब्लम प्राविधिक हिमाल आरोहण (६,८१२ मि.)"
    },
    rangeLabel: {
      en: "Mahalangur / Khumbu Range",
      ja: "マハラングル・クンブ山群",
      ne: "महालङ्गुर / खुम्बु हिमशृङ्खला"
    },
    location: {
      en: "Pangboche, Khumbu Valley",
      ja: "パンボチェ・クンブ渓谷",
      ne: "पाङ्बोचे, खुम्बु उपत्यका"
    },
    bestTime: {
      en: "Oct–Nov & Apr–May",
      ja: "10月〜11月・4月〜5月",
      ne: "असोज–मंसिर र चैत–जेठ"
    },
    summary: {
      en: "Revered as the 'Matterhorn of the Himalayas', Ama Dablam rewards experienced alpinists with dramatic granite ridge climbing, the iconic Yellow Tower, and sweeping views across Everest and Lhotse.",
      ja: "「ヒマラヤのマッターホルン」と称される美峰。イエロートワーや花崗岩の急峻な稜線を熟練シェルパ隊と共に登攀し、エベレストとローツェの大パノラマを望みます。",
      ne: "'हिमालयको म्याटरहर्न' भनिने आमा दब्लमको ग्रेनाइट धार, येल्लो टावर र हिमशिखर अनुभवी शेर्पा टोलीसँग आरोहण गर्ने रोमाञ्चक अभियान।"
    },
    highlights: {
      en: ["Iconic Southwest Ridge route", "Camp I & II perched granite ledges", "High-altitude Sherpa ratio 1:1", "Kala Patthar acclimatization"],
      ja: ["象徴的な南西稜ルート", "花崗岩の尾根に設営されたC1・C2", "1対1のシェルパサポート", "カラパタールでの事前順応"],
      ne: ["प्रसिद्ध दक्षिण–पश्चिम धार मार्ग", "क्याम्प १ र २ को अनुपम हिम दृश्य", "१:१ उच्च हिमाली शेर्पा सहयोग", "कालापत्थर उचाइ अनुकूलन"]
    },
    itinerary: {
      en: [
        "Day 1–8: Fly to Lukla, acclimatize via Namche, Pangboche & Lobuche ridge",
        "Day 9–14: Establish Ama Dablam Base Camp (4,600m) & fixed-line technical drills",
        "Day 15–23: Ascend Camp I (5,700m), Yellow Tower, Camp II (6,000m) & Summit (6,812m)",
        "Day 24–28: Return trek to Lukla & Kathmandu farewell celebration"
      ],
      ja: [
        "1〜8日目: ルクラへ空路、ナムチェ・パンボチェ経由で順応トレッキング",
        "9〜14日目: アマ・ダブラムBC(4,600m)設営＆固定ロープ技術訓練",
        "15〜23日目: C1(5,700m)〜イエロートワー〜C2(6,000m)経由で登頂(6,812m)",
        "24〜28日目: ルクラへ下山しカトマンズでフェアウェルディナー"
      ],
      ne: [
        "दिन १–८: लुक्ला उडान, नाम्चे, पाङ्बोचे र लोबुचे हुँदै उचाइ अनुकूलन",
        "दिन ९–१४: आमा दब्लम आधार शिविर (४,६०० मि.) स्थापना र प्राविधिक अभ्यास",
        "दिन १५–२३: क्याम्प १ (५,७०० मि.), येल्लो टावर हुँदै क्याम्प २ र शिखर (६,८१२ मि.)",
        "दिन २४–२८: लुक्ला फिर्ती पदयात्रा र काठमाडौंमा बिदाइ रात्रिभोज"
      ]
    },
    inclusions: {
      en: ["Technical 6,000m+ mountaineering boots, crampons, harness & ascender", "Warm down parka, hardshell jacket, insulated gloves & four-season sleeping bag", "Mountain climbing insurance covering technical peaks & helicopter rescue", "International flights, Nepal visa & personal summit trail snacks", "Glacier sunglasses, high-SPF lip balm & personal altitude medication"],
      ja: ["6,000m峰対応登山靴・アイゼン・ハーネス・アッセンダー", "防寒ダウンジャケット・ハードシェル・冬用寝袋", "技術登攀・ヘリ救助対応の山岳保険", "国際線航空券・ネパールビザ・個人用行動食", "雪山用サングラス・高SPF日焼け止め・個人用高山病対策薬"],
      ne: ["६,००० मि. उपयुक्त आरोहण बुट, क्र्याम्पन र हार्नेस सामग्री", "न्यानो डाउन ज्याकेट, पञ्जा र चार-मौसमी स्लिपिङ ब्याग", "प्राविधिक आरोहण र हेलिकप्टर उद्धार समेट्ने यात्रा बीमा", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र व्यक्तिगत खाजा", "हिमाली चश्मा, सनस्क्रिन र प्राथमिक औषधि"]
    }
  },
  {
    id: "everest-base-camp",
    slug: "tour-everest-base-camp.html",
    section: "himalayan",
    range: "khumbu",
    image: "assets/images/ebc-trek.jpg",
    budgetUsd: 1490,
    days: 14,
    elevationM: 5545,
    difficultyKey: "challenging",
    featured: true,
    title: {
      en: "Everest Base Camp & Kala Patthar Trek",
      ja: "エベレスト・ベースキャンプ＆カラパタール・トレッキング",
      ne: "सगरमाथा आधार शिविर र कालापत्थर पदयात्रा"
    },
    rangeLabel: {
      en: "Mahalangur / Khumbu Range",
      ja: "マハラングル・クンブ山群",
      ne: "महालङ्गुर / खुम्बु हिमशृङ्खला"
    },
    location: {
      en: "Khumbu Region, Solukhumbu",
      ja: "クンブ地方・ソルクンブ",
      ne: "खुम्बु क्षेत्र, सोलुखुम्बु"
    },
    bestTime: {
      en: "Mar–May & Sep–Nov",
      ja: "3月〜5月・9月〜11月",
      ne: "चैत–जेठ र भदौ–मंसिर"
    },
    summary: {
      en: "Follow the timeless Sherpa trail from Lukla through Namche Bazaar and Tengboche Monastery to stand at the foot of the Khumbu Icefall and watch dawn break across Mt. Everest.",
      ja: "ルクラからナムチェバザール、タンボチェ僧院を経て、クンブ氷河の麓とエベレストの黄金のご来光に出会う王道シェルパ・トレイル。",
      ne: "लुक्लाबाट नाम्चे बजार र त्याङ्बोचे गुम्बा हुँदै खुम्बु हिमपहिरो र सगरमाथाको सूर्योदय नियाल्ने ऐतिहासिक शेर्पा पदमार्ग।"
    },
    highlights: {
      en: ["Scenic Lukla mountain flight", "Namche Bazaar acclimatization", "Tengboche Monastery spiritual stop", "Kala Patthar (5,545m) sunrise"],
      ja: ["ルクラへの遊覧フライト", "ナムチェバザールでの高度順応", "タンボチェ僧院訪問", "カラパタール(5,545m)のご来光"],
      ne: ["लुक्लाको रोमाञ्चक उडान", "नाम्चे बजारमा उचाइ अनुकूलन", "त्याङ्बोचे गुम्बा दर्शन", "कालापत्थर (५,५४५ मि.) सूर्योदय"]
    },
    itinerary: {
      en: [
        "Day 1–2: Kathmandu briefing, scenic flight to Lukla (2,860m) & trek to Phakding",
        "Day 3–4: Ascend to Namche Bazaar (3,440m) & acclimatization hike to Everest View Hotel",
        "Day 5–7: Trek past Tengboche Monastery (3,860m) to Dingboche alpine valley",
        "Day 8–10: Lobuche to Gorakshep, visit Everest Base Camp (5,364m) & Kala Patthar (5,545m)",
        "Day 11–14: Descend through Pheriche and Lukla, return flight to Kathmandu"
      ],
      ja: [
        "1〜2日目: カトマンズ出発、ルクラ(2,860m)へ空路移動しパクディンへ",
        "3〜4日目: ナムチェバザール(3,440m)到着、エベレストビューホテルで高度順応",
        "5〜7日目: タンボチェ僧院(3,860m)を経てディンボチェ(4,410m)へ",
        "8〜10日目: ロブチェ経由ゴラクシェプ、エベレストBC(5,364m)＆カラパタール(5,545m)",
        "11〜14日目: ペリチェ・ルクラへ下山しカトマンズへ帰還"
      ],
      ne: [
        "दिन १–२: काठमाडौं जानकारी, लुक्ला (२,८६० मि.) उडान र फाक्दिङ पदयात्रा",
        "दिन ३–४: नाम्चे बजार (३,४४० मि.) प्रवेश र एभरेष्ट भ्यू होटल उचाइ अनुकूलन",
        "दिन ५–७: त्याङ्बोचे गुम्बा (३,८६० मि.) हुँदै दिङ्बोचे (४,४१० मि.) प्रस्थान",
        "दिन ८–१०: लोबुचे हुँदै गोरखशेप, सगरमाथा आधार शिविर (५,३६४ मि.) र कालापत्थर",
        "दिन ११–१४: फेरिचे र लुक्ला हुँदै काठमाडौं फिर्ती उडान"
      ]
    },
    inclusions: {
      en: ["Broken-in waterproof trekking boots, trekking poles & merino wool socks", "Layered thermal wear, fleece, warm down jacket & waterproof rain shell", "Travel insurance covering high-altitude trekking & emergency rescue (up to 6,000m)", "International airfare, Nepal entry visa & NPR cash for Wi-Fi/hot showers", "Reusable water bottle with purification tablets, headlamp & personal first-aid"],
      ja: ["履き慣れた防水トレッキングシューズ・ストック・厚手ウール靴下", "重ね着用インナー・フリース・ダウンジャケット・レインウェア", "標高6,000mまでの高所トレッキング対応旅行保険", "国際線航空券・ネパールビザ・山小屋の充電やWi-Fi用現金(NPR)", "浄水タブレット付きマイボトル・ヘッドランプ・常備薬"],
      ne: ["बलियो वाटरप्रुफ ट्रेकिङ जुत्ता, स्टिक र न्यानो मोजा", "तह-तह कपडा, फ्लिस, डाउन ज्याकेट र वर्षात ज्याकेट", "६,००० मि. सम्मको पदयात्रा र उद्धार समेट्ने यात्रा बीमा", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र तातो पानी/Wi-Fi को लागि नगद (NPR)", "पानी शुद्धीकरण चक्की, बोतल, हेडल्याम्प र व्यक्तिगत प्राथमिक उपचार"]
    }
  },
  {
    id: "gokyo-chola",
    slug: "tour-gokyo-chola.html",
    section: "himalayan",
    range: "khumbu",
    image: "assets/images/gokyo-lakes.jpg",
    budgetUsd: 1680,
    days: 16,
    elevationM: 5545,
    difficultyKey: "challenging",
    featured: false,
    title: {
      en: "Gokyo Turquoise Lakes & Cho La Pass",
      ja: "ゴキョ氷河湖群＆チョ・ラ峠トレック",
      ne: "गोक्यो हिमताल र चो ला भञ्ज्याङ पदयात्रा"
    },
    rangeLabel: {
      en: "Mahalangur / Khumbu Range",
      ja: "マハラングル・クンブ山群",
      ne: "महालङ्गुर / खुम्बु हिमशृङ्खला"
    },
    location: {
      en: "Gokyo Valley, Khumbu",
      ja: "ゴキョ谷・クンブ地方",
      ne: "गोक्यो उपत्यका, खुम्बु"
    },
    bestTime: {
      en: "Mar–May & Sep–Nov",
      ja: "3月〜5月・9月〜11月",
      ne: "चैत–जेठ र भदौ–मंसिर"
    },
    summary: {
      en: "Pair six sacred emerald glacial lakes and panoramic Gokyo Ri (5,357m) with an exhilarating high-pass crossing over Cho La straight into Everest Base Camp.",
      ja: "6つの神秘的なエメラルド氷河湖とゴキョ・リ(5,357m)の大展望に加え、チョ・ラ峠を越えてエベレストBCへ繋ぐ究極ルート。",
      ne: "छवटा पवित्र नीला हिमताल र गोक्यो री (५,३५७ मि.) को विशाल दृश्यसँगै चो ला भञ्ज्याङ पार गरी सगरमाथा आधार शिविर जोड्ने यात्रा।"
    },
    highlights: {
      en: ["6 sacred Gokyo glacial lakes", "Gokyo Ri (5,357m) 4-8,000m view", "Ngozumpa Glacier & Cho La Pass", "Everest Base Camp & Kala Patthar"],
      ja: ["6つの聖なるゴキョ氷河湖", "ゴキョ・リから4座の8,000m峰を望む", "ンゴズンパ氷河＆チョ・ラ峠", "エベレストBC＆カラパタール"],
      ne: ["छवटा पवित्र गोक्यो हिमताल", "गोक्यो रीबाट चार ८,००० मि. हिमाल दर्शन", "ङ्जोजुम्पा हिमनदी र चो ला भञ्ज्याङ", "सगरमाथा आधार शिविर र कालापत्थर"]
    },
    itinerary: {
      en: [
        "Day 1–5: Fly Lukla, trek via Namche Bazaar & Dole to Machhermo",
        "Day 6–8: Explore Gokyo Lakes (4,790m) & sunrise climb up Gokyo Ri (5,357m)",
        "Day 9–12: Cross Cho La Pass (5,420m) to Lobuche, Everest Base Camp & Kala Patthar",
        "Day 13–16: Descend via Pangboche & Lukla, fly back to Kathmandu"
      ],
      ja: [
        "1〜5日目: ルクラへ空路、ナムチェ・ドレ経由でマチェルモへ",
        "6〜8日目: ゴキョ湖畔(4,790m)滞在、ゴキョ・リ(5,357m)登頂",
        "9〜12日目: チョ・ラ峠(5,420m)を越えロブチェ、EBC＆カラパタールへ",
        "13〜16日目: パンボチェ・ルクラへ下山しカトマンズへ帰還"
      ],
      ne: [
        "दिन १–५: लुक्ला उडान, नाम्चे र डोले हुँदै मच्छेर्मो पदयात्रा",
        "दिन ६–८: गोक्यो ताल (४,७९० मि.) र गोक्यो री (५,३५७ मि.) सूर्योदय आरोहण",
        "दिन ९–१२: चो ला भञ्ज्याङ (५,४२० मि.) पार गरी लोबुचे, आधार शिविर र कालापत्थर",
        "दिन १३–१६: पाङ्बोचे र लुक्ला झर्दै काठमाडौं फिर्ती उडान"
      ]
    },
    inclusions: {
      en: ["Broken-in waterproof trekking boots, trekking poles & merino wool socks", "Layered thermal wear, fleece, warm down jacket & waterproof rain shell", "Travel insurance covering high-altitude trekking & emergency rescue (up to 6,000m)", "International airfare, Nepal entry visa & NPR cash for Wi-Fi/hot showers", "Reusable water bottle with purification tablets, headlamp & personal first-aid"],
      ja: ["履き慣れた防水トレッキングシューズ・ストック・厚手ウール靴下", "重ね着用インナー・フリース・ダウンジャケット・レインウェア", "標高6,000mまでの高所トレッキング対応旅行保険", "国際線航空券・ネパールビザ・山小屋の充電やWi-Fi用現金(NPR)", "浄水タブレット付きマイボトル・ヘッドランプ・常備薬"],
      ne: ["बलियो वाटरप्रुफ ट्रेकिङ जुत्ता, स्टिक र न्यानो मोजा", "तह-तह कपडा, फ्लिस, डाउन ज्याकेट र वर्षात ज्याकेट", "६,००० मि. सम्मको पदयात्रा र उद्धार समेट्ने यात्रा बीमा", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र तातो पानी/Wi-Fi को लागि नगद (NPR)", "पानी शुद्धीकरण चक्की, बोतल, हेडल्याम्प र व्यक्तिगत प्राथमिक उपचार"]
    }
  },
  {
    id: "annapurna-circuit",
    slug: "tour-annapurna-circuit.html",
    section: "himalayan",
    range: "annapurna",
    image: "assets/images/annapurna-circuit.jpg",
    budgetUsd: 1350,
    days: 15,
    elevationM: 5416,
    difficultyKey: "challenging",
    featured: true,
    title: {
      en: "Annapurna Circuit & Thorong La Pass",
      ja: "アンナプルナ・サーキット＆トロン・ラ峠",
      ne: "अन्नपूर्ण चक्रपथ र थोरोङ ला भञ्ज्याङ"
    },
    rangeLabel: {
      en: "Annapurna & Dhaulagiri Range",
      ja: "アンナプルナ＆ダウラギリ山群",
      ne: "अन्नपूर्ण र धवलागिरि हिमशृङ्खला"
    },
    location: {
      en: "Manang & Mustang, Annapurna",
      ja: "マナン＆ムスタン・アンナプルナ",
      ne: "मनाङ र मुस्ताङ, अन्नपूर्ण क्षेत्र"
    },
    bestTime: {
      en: "Mar–May & Oct–Nov",
      ja: "3月〜5月・10月〜11月",
      ne: "चैत–जेठ र असोज–मंसिर"
    },
    summary: {
      en: "Cross dramatic climate zones from subtropical Marsyangdi waterfalls to the high Tibetan plateau of Manang, culminating over 5,416m Thorong La Pass into sacred Muktinath.",
      ja: "亜熱帯のマルシャンディ渓谷からチベット文化息づくマナン高原へ。標高5,416mのトロン・ラ峠を越え聖地ムクティナートへと至る大縦走。",
      ne: "मर्स्याङ्दी खोँचदेखि मनाङका तिब्बती बौद्ध गाउँ हुँदै ५,४१६ मि. अग्लो थोरोङ ला भञ्ज्याङ पार गरी पवित्र मुक्तिनाथ पुग्ने महायात्रा।"
    },
    highlights: {
      en: ["Manang alpine plateau", "Thorong La Pass (5,416m)", "Sacred Muktinath pilgrimage site", "Pokhara lakeside recovery"],
      ja: ["マナン高山高原の絶景", "トロン・ラ峠(5,416m)踏破", "聖地ムクティナート寺院", "ポカラ湖畔での休息"],
      ne: ["मनाङको उच्च हिमाली पठार", "थोरोङ ला भञ्ज्याङ (५,४१६ मि.)", "पवित्र मुक्तिनाथ मन्दिर दर्शन", "पोखरा लेकसाइड विश्राम"]
    },
    itinerary: {
      en: [
        "Day 1–3: Drive Kathmandu to Jagat & trek through Dharapani to Chame (2,670m)",
        "Day 4–7: Pisang to Manang (3,540m) with Gangapurna & Ice Lake acclimatization",
        "Day 8–10: Yak Kharka to Thorong Phedi, cross Thorong La Pass (5,416m) to Muktinath",
        "Day 11–13: Descend via Jomsom & Marpha apple orchards to Tatopani hot springs",
        "Day 14–15: Travel via Pokhara back to Kathmandu"
      ],
      ja: [
        "1〜3日目: カトマンズからジャガットへ陸路移動、ダラパニ経由チャメ(2,670m)へ",
        "4〜7日目: ピサンからマナン(3,540m)へ、ガンガプルナ＆アイスレイクで高度順応",
        "8〜10日目: ヤクカルカ〜トロンペディ、トロン・ラ峠(5,416m)を越えてムクティナートへ",
        "11〜13日目: ジョムソン＆マルファのリンゴ園を経てタトパニ温泉へ",
        "14〜15日目: ポカラ経由でカトマンズへ帰還"
      ],
      ne: [
        "दिन १–३: काठमाडौंबाट जगत सवारी यात्रा, धारापानी हुँदै चामे (२,६७० मि.)",
        "दिन ४–७: पिसाङ हुँदै मनाङ (३,५४० मि.) र गंगापूर्ण तालमा उचाइ अनुकूलन",
        "दिन ८–१०: याक खर्क–थोरोङ फेदी, थोरोङ ला भञ्ज्याङ (५,४१६ मि.) पार गरी मुक्तिनाथ",
        "दिन ११–१३: जोमसोम र मार्फा स्याउ बगैंचा हुँदै तातोपानी प्राकृतिक कुण्ड",
        "दिन १४–१५: पोखरा हुँदै काठमाडौं फिर्ती यात्रा"
      ]
    },
    inclusions: {
      en: ["Broken-in waterproof trekking boots, trekking poles & merino wool socks", "Layered thermal wear, fleece, warm down jacket & waterproof rain shell", "Travel insurance covering high-altitude trekking & emergency rescue (up to 6,000m)", "International airfare, Nepal entry visa & NPR cash for Wi-Fi/hot showers", "Reusable water bottle with purification tablets, headlamp & personal first-aid"],
      ja: ["履き慣れた防水トレッキングシューズ・ストック・厚手ウール靴下", "重ね着用インナー・フリース・ダウンジャケット・レインウェア", "標高6,000mまでの高所トレッキング対応旅行保険", "国際線航空券・ネパールビザ・山小屋の充電やWi-Fi用現金(NPR)", "浄水タブレット付きマイボトル・ヘッドランプ・常備薬"],
      ne: ["बलियो वाटरप्रुफ ट्रेकिङ जुत्ता, स्टिक र न्यानो मोजा", "तह-तह कपडा, फ्लिस, डाउन ज्याकेट र वर्षात ज्याकेट", "६,००० मि. सम्मको पदयात्रा र उद्धार समेट्ने यात्रा बीमा", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र तातो पानी/Wi-Fi को लागि नगद (NPR)", "पानी शुद्धीकरण चक्की, बोतल, हेडल्याम्प र व्यक्तिगत प्राथमिक उपचार"]
    }
  },
  {
    id: "annapurna-base-camp",
    slug: "tour-annapurna-base-camp.html",
    section: "himalayan",
    range: "annapurna",
    image: "assets/images/annapurna-bc.jpg",
    budgetUsd: 920,
    days: 10,
    elevationM: 4130,
    difficultyKey: "moderate",
    featured: false,
    title: {
      en: "Annapurna Sanctuary (Base Camp) Trek",
      ja: "アンナプルナ・サンクチュアリ（ベースキャンプ）",
      ne: "अन्नपूर्ण आधार शिविर (अभयारण्य) पदयात्रा"
    },
    rangeLabel: {
      en: "Annapurna & Dhaulagiri Range",
      ja: "アンナプルナ＆ダウラギリ山群",
      ne: "अन्नपूर्ण र धवलागिरि हिमशृङ्खला"
    },
    location: {
      en: "Kaski District, Annapurna",
      ja: "カスキ郡・アンナプルナ",
      ne: "कास्की जिल्ला, अन्नपूर्ण"
    },
    bestTime: {
      en: "Feb–May & Sep–Dec",
      ja: "2月〜5月・9月〜12月",
      ne: "फागुन–जेठ र भदौ–पुस"
    },
    summary: {
      en: "Step inside a natural 360-degree amphitheater ringed by Annapurna I, Machapuchare, and Hiunchuli—blending Gurung villages, rhododendron forests, and natural Jhinu hot springs.",
      ja: "アンナプルナI峰とマチャプチャレに囲まれた360度の氷雪の円形劇場へ。グルン族の村々、シャクナゲの森、ジヌ天然温泉を巡る名コース。",
      ne: "लालीगुराँसको जंगल र झिनुको तातोपानी हुँदै अन्नपूर्ण प्रथम र माछापुच्छ्रेको ३६० डिग्री हिमशृङ्खलाको काखमा पुग्ने यात्रा।"
    },
    highlights: {
      en: ["360° Himalayan amphitheater", "Machapuchare Base Camp", "Jhinu Danda natural hot springs", "Pokhara Phewa Lake stay"],
      ja: ["360度ヒマラヤ大パノラマ", "マチャプチャレBC滞在", "ジヌダンダ天然温泉", "ポカラ・ペワ湖畔滞在"],
      ne: ["३६० डिग्री हिमाली दृश्य", "माछापुच्छ्रे आधार शिविर", "झिनु डाँडा प्राकृतिक तातोपानी", "पोखरा फेवाताल बसाइ"]
    },
    itinerary: {
      en: [
        "Day 1–2: Kathmandu to Pokhara by scenic flight, drive to Nayapul & trek to Ulleri",
        "Day 3–5: Ghorepani Poon Hill sunrise, continue through Chhomrong to Bamboo",
        "Day 6–7: Ascend past Machapuchare BC to Annapurna Base Camp (4,130m)",
        "Day 8–10: Descend to Jhinu hot springs, return to Pokhara & Kathmandu"
      ],
      ja: [
        "1〜2日目: カトマンズからポカラへ空路、ナヤプル経由ウレリへ",
        "3〜5日目: ゴレパニ・プーンヒルの朝日、チョムロンを経てバンブーへ",
        "6〜7日目: マチャプチャレBCを経てアンナプルナBC(4,130m)到達",
        "8〜10日目: ジヌ温泉へ下山、ポカラ経由カトマンズへ"
      ],
      ne: [
        "दिन १–२: काठमाडौंबाट पोखरा उडान, नयापुल हुँदै उल्लेरी पदयात्रा",
        "दिन ३–५: घोरेपानी पुनहिल सूर्योदय, छोम्रोङ हुँदै बम्बु",
        "दिन ६–७: माछापुच्छ्रे आधार शिविर हुँदै अन्नपूर्ण आधार शिविर (४,१३० मि.)",
        "दिन ८–१०: झिनु तातोपानी झर्दै पोखरा र काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Broken-in waterproof trekking boots, trekking poles & merino wool socks", "Layered thermal wear, fleece, warm down jacket & waterproof rain shell", "Travel insurance covering high-altitude trekking & emergency rescue (up to 6,000m)", "International airfare, Nepal entry visa & NPR cash for Wi-Fi/hot showers", "Reusable water bottle with purification tablets, headlamp & personal first-aid"],
      ja: ["履き慣れた防水トレッキングシューズ・ストック・厚手ウール靴下", "重ね着用インナー・フリース・ダウンジャケット・レインウェア", "標高6,000mまでの高所トレッキング対応旅行保険", "国際線航空券・ネパールビザ・山小屋の充電やWi-Fi用現金(NPR)", "浄水タブレット付きマイボトル・ヘッドランプ・常備薬"],
      ne: ["बलियो वाटरप्रुफ ट्रेकिङ जुत्ता, स्टिक र न्यानो मोजा", "तह-तह कपडा, फ्लिस, डाउन ज्याकेट र वर्षात ज्याकेट", "६,००० मि. सम्मको पदयात्रा र उद्धार समेट्ने यात्रा बीमा", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र तातो पानी/Wi-Fi को लागि नगद (NPR)", "पानी शुद्धीकरण चक्की, बोतल, हेडल्याम्प र व्यक्तिगत प्राथमिक उपचार"]
    }
  },
  {
    id: "manaslu-circuit",
    slug: "tour-manaslu-circuit.html",
    section: "himalayan",
    range: "manaslu-langtang",
    image: "assets/images/manaslu-circuit.jpg",
    budgetUsd: 1620,
    days: 16,
    elevationM: 5106,
    difficultyKey: "challenging",
    featured: false,
    title: {
      en: "Manaslu Circuit & Larkya La Pass",
      ja: "マナスル・サーキット＆ラルキャ・ラ峠",
      ne: "मनास्लु चक्रपथ र लार्के ला भञ्ज्याङ"
    },
    rangeLabel: {
      en: "Manaslu & Langtang Range",
      ja: "マナスル＆ランタン山群",
      ne: "मनास्लु र लाङटाङ हिमशृङ्खला"
    },
    location: {
      en: "Gorkha District, Manaslu",
      ja: "ゴルカ郡・マナスル山群",
      ne: "गोरखा जिल्ला, मनास्लु क्षेत्र"
    },
    bestTime: {
      en: "Mar–May & Sep–Nov",
      ja: "3月〜5月・9月〜11月",
      ne: "चैत–जेठ र भदौ–मंसिर"
    },
    summary: {
      en: "Circle the world's eighth-highest mountain—celebrated for the historic 1956 Japanese first ascent—through secluded Nubri monasteries and across 5,106m Larkya La Pass.",
      ja: "1956年に日本隊が初登頂を果たした世界第8位の名峰マナスル(8,163m)を一周。静かなヌブリ谷の僧院とラルキャ・ラ峠を踏破する極上ルート。",
      ne: "विश्वको आठौं अग्लो मनास्लु हिमाल (८,१६३ मि.) परिक्रमा गर्दै नुब्री उपत्यका र ५,१०६ मि. लार्के ला भञ्ज्याङ पार गर्ने शान्त पदयात्रा।"
    },
    highlights: {
      en: ["Birendra Glacial Lake & Pungyen Gompa", "Manaslu Base Camp side hike", "Larkya La Pass (5,106m)", "Historic Japanese-ascent heritage"],
      ja: ["ビレンドラ氷河湖＆プンゲン・ゴンパ", "マナスルBC日帰りハイク", "ラルキャ・ラ峠(5,106m)縦走", "日本隊初登頂ゆかりの名峰"],
      ne: ["वीरेन्द्र हिमताल र पुङ्गेन गुम्बा", "मनास्लु आधार शिविर भ्रमण", "लार्के ला भञ्ज्याङ (५,१०६ मि.)", "कम भीडभाडयुक्त प्राचीन तिब्बती संस्कृति"]
    },
    itinerary: {
      en: [
        "Day 1–4: Drive Kathmandu to Machha Khola & trek Budhi Gandaki gorge to Deng",
        "Day 5–9: Ascend Nubri valley via Namrung & Lho to Samagaon (3,530m) + BC hike",
        "Day 10–13: Samdo, Dharmashala & cross Larkya La Pass (5,106m) to Bimthang",
        "Day 14–16: Descend to Dharapani, drive via Besisahar to Kathmandu"
      ],
      ja: [
        "1〜4日目: マチャコラへ陸路移動し、ブディ・ガンダキ渓谷を経てデンへ",
        "5〜9日目: ナムルン、ローを経てサマゴン(3,530m)へ、マナスルBC順応ハイク",
        "10〜13日目: サムド〜ダルマサラ、ラルキャ・ラ峠(5,106m)を越えてビムタンへ",
        "14〜16日目: ダラパニへ下山、ベシサハール経由でカトマンズへ帰還"
      ],
      ne: [
        "दिन १–४: काठमाडौंबाट माछाखोला सवारी र बूढीगण्डकी हुँदै देङ पदयात्रा",
        "दिन ५–९: नामरुङ र ल्हो हुँदै सामागाउँ (३,५३० मि.) र आधार शिविर हाइक",
        "दिन १०–१३: साम्दो, धर्मशाला र लार्के ला भञ्ज्याङ (५,१०६ मि.) पार गरी भिमथाङ",
        "दिन १४–१६: धारापानी झर्दै बेसीशहर हुँदै काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Broken-in waterproof trekking boots, trekking poles & merino wool socks", "Layered thermal wear, fleece, warm down jacket & waterproof rain shell", "Travel insurance covering high-altitude trekking & emergency rescue (up to 6,000m)", "International airfare, Nepal entry visa & NPR cash for Wi-Fi/hot showers", "Reusable water bottle with purification tablets, headlamp & personal first-aid"],
      ja: ["履き慣れた防水トレッキングシューズ・ストック・厚手ウール靴下", "重ね着用インナー・フリース・ダウンジャケット・レインウェア", "標高6,000mまでの高所トレッキング対応旅行保険", "国際線航空券・ネパールビザ・山小屋の充電やWi-Fi用現金(NPR)", "浄水タブレット付きマイボトル・ヘッドランプ・常備薬"],
      ne: ["बलियो वाटरप्रुफ ट्रेकिङ जुत्ता, स्टिक र न्यानो मोजा", "तह-तह कपडा, फ्लिस, डाउन ज्याकेट र वर्षात ज्याकेट", "६,००० मि. सम्मको पदयात्रा र उद्धार समेट्ने यात्रा बीमा", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र तातो पानी/Wi-Fi को लागि नगद (NPR)", "पानी शुद्धीकरण चक्की, बोतल, हेडल्याम्प र व्यक्तिगत प्राथमिक उपचार"]
    }
  },
  {
    id: "langtang-valley",
    slug: "tour-langtang-valley.html",
    section: "himalayan",
    range: "manaslu-langtang",
    image: "assets/images/langtang-valley.jpg",
    budgetUsd: 780,
    days: 9,
    elevationM: 4984,
    difficultyKey: "moderate",
    featured: false,
    title: {
      en: "Langtang Valley & Tserko Ri",
      ja: "ランタン谷＆ツェルコ・リ絶景トレック",
      ne: "लाङटाङ उपत्यका र चेर्को री पदयात्रा"
    },
    rangeLabel: {
      en: "Manaslu & Langtang Range",
      ja: "マナスル＆ランタン山群",
      ne: "मनास्लु र लाङटाङ हिमशृङ्खला"
    },
    location: {
      en: "Rasuwa District, Langtang",
      ja: "ラスワ郡・ランタン国立公園",
      ne: "रसुवा जिल्ला, लाङटाङ क्षेत्र"
    },
    bestTime: {
      en: "Feb–May & Sep–Dec",
      ja: "2月〜5月・9月〜12月",
      ne: "फागुन–जेठ र भदौ–पुस"
    },
    summary: {
      en: "Explore the 'Valley of Glaciers' directly north of Kathmandu—requiring zero domestic flights while offering yak pastures, Kyanjin Gompa cheese makers, and 4,984m Tserko Ri.",
      ja: "カトマンズから最も近い「氷河の谷」。国内線フライト不要でタマン族の村、キャンジン・ゴンパのヤクチーズ工房、ツェルコ・リ(4,984m)の絶景を満喫。",
      ne: "काठमाडौंबाट नजिकैको 'हिमनदीको उपत्यका'। आन्तरिक उडान बिना नै तामाङ संस्कृति, क्यान्जिन गुम्बा र चेर्को री (४,९८४ मि.) पुग्ने यात्रा।"
    },
    highlights: {
      en: ["No domestic flights required", "Kyanjin Gompa & yak cheese", "Tserko Ri (4,984m) panorama", "Tamang heritage hospitality"],
      ja: ["国内線フライト不要で安心", "キャンジン・ゴンパ＆ヤクチーズ", "ツェルコ・リ(4,984m)の大絶景", "温かいタマン族のおもてなし"],
      ne: ["हवाई उडान आवश्यक नपर्ने मार्ग", "क्यान्जिन गुम्बा र याक चिज उद्योग", "चेर्को री (४,९८४ मि.) हिमदृश्य", "तामाङ समुदायको आत्मीय आतिथ्य"]
    },
    itinerary: {
      en: [
        "Day 1–2: Scenic drive Kathmandu to Syabrubesi (1,550m) & trek to Lama Hotel",
        "Day 3–4: Ascend bamboo & rhododendron forests to Langtang Village & Kyanjin Gompa",
        "Day 5–6: Climb Tserko Ri (4,984m) or Kyanjin Ri (4,773m) & glacier walk",
        "Day 7–9: Return trek to Syabrubesi & drive back to Kathmandu"
      ],
      ja: [
        "1〜2日目: カトマンズからシャブルベシ(1,550m)へ陸路移動、ラマホテルへ",
        "3〜4日目: 竹林とシャクナゲの森を抜けランタン村・キャンジン・ゴンパへ",
        "5〜6日目: ツェルコ・リ(4,984m)登頂＆氷河散策",
        "7〜9日目: シャブルベシへ下山しカトマンズへ帰還"
      ],
      ne: [
        "दिन १–२: काठमाडौंबाट स्याफ्रुबेंसी (१,५५० मि.) सवारी र लामा होटल पदयात्रा",
        "दिन ३–४: निगालो र लालीगुराँस जंगल हुँदै लाङटाङ गाउँ र क्यान्जिन गुम्बा",
        "दिन ५–६: चेर्को री (४,९८४ मि.) वा क्यान्जिन री आरोहण र हिमनदी अवलोकन",
        "दिन ७–९: स्याफ्रुबेंसी झर्दै काठमाडौं फिर्ती यात्रा"
      ]
    },
    inclusions: {
      en: ["Broken-in waterproof trekking boots, trekking poles & merino wool socks", "Layered thermal wear, fleece, warm down jacket & waterproof rain shell", "Travel insurance covering high-altitude trekking & emergency rescue (up to 6,000m)", "International airfare, Nepal entry visa & NPR cash for Wi-Fi/hot showers", "Reusable water bottle with purification tablets, headlamp & personal first-aid"],
      ja: ["履き慣れた防水トレッキングシューズ・ストック・厚手ウール靴下", "重ね着用インナー・フリース・ダウンジャケット・レインウェア", "標高6,000mまでの高所トレッキング対応旅行保険", "国際線航空券・ネパールビザ・山小屋の充電やWi-Fi用現金(NPR)", "浄水タブレット付きマイボトル・ヘッドランプ・常備薬"],
      ne: ["बलियो वाटरप्रुफ ट्रेकिङ जुत्ता, स्टिक र न्यानो मोजा", "तह-तह कपडा, फ्लिस, डाउन ज्याकेट र वर्षात ज्याकेट", "६,००० मि. सम्मको पदयात्रा र उद्धार समेट्ने यात्रा बीमा", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र तातो पानी/Wi-Fi को लागि नगद (NPR)", "पानी शुद्धीकरण चक्की, बोतल, हेडल्याम्प र व्यक्तिगत प्राथमिक उपचार"]
    }
  },

  /* ===================== 2. INSIDE KATHMANDU VALLEY TOURS ===================== */
  {
    id: "kathmandu-heritage",
    slug: "tour-kathmandu-heritage.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-1.jpg",
    budgetUsd: 165,
    days: 2,
    elevationM: 1400,
    difficultyKey: "easy",
    featured: true,
    title: {
      en: "Kathmandu Durbar Square & Swoyambhunath Heritage",
      ja: "カトマンズ・ダルバール広場＆スワヤンブナート遺産巡り",
      ne: "काठमाडौं दरबार स्क्वायर र स्वयम्भूनाथ सम्पदा भ्रमण"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Central Kathmandu & Swoyambhu Hill",
      ja: "カトマンズ中心部＆スワヤンブ丘",
      ne: "मध्य काठमाडौं र स्वयम्भू डाँडा"
    },
    bestTime: {
      en: "Year-round (All Seasons)",
      ja: "通年ベスト（オールシーズン）",
      ne: "वर्षैभरि (सबै मौसम उपयुक्त)"
    },
    summary: {
      en: "Step into living Malla dynasty courtyards, carved wooden windows of Hanuman Dhoka, the Kumari Living Goddess residence, and the ancient hilltop stupa of Swoyambhunath overlooking the entire valley.",
      ja: "マッラ朝時代の壮麗な王宮中庭、生き神クマリが暮らす館、そして盆地全体を見渡す最古の仏塔スワヤンブナートを専門歴史ガイドと歩きます。",
      ne: "मल्लकालीन काष्ठकला, कुमारी घर, वसन्तपुर दरबार क्षेत्र र सम्पूर्ण उपत्यका नियाल्ने प्राचीन स्वयम्भूनाथ महाचैत्यको गहिरो सांस्कृतिक अध्ययन यात्रा।"
    },
    highlights: {
      en: ["Hanuman Dhoka royal courtyards", "Kumari Ghar living tradition", "Swoyambhunath hilltop panorama", "Asan spice market heritage walk"],
      ja: ["ハヌマン・ドカ王宮広場", "生き神クマリの館", "スワヤンブナートの絶景", "アサン旧市街スパイス市場散策"],
      ne: ["हनुमानढोका ऐतिहासिक दरबार", "जीवित देवी कुमारी घर दर्शन", "स्वयम्भूनाथबाट उपत्यका दृश्य", "असन र इन्द्रचोक पैदल भ्रमण"]
    },
    itinerary: {
      en: [
        "Day 1: Morning ascent to Swoyambhunath Stupa, artisan Thangka studio visit & Asan bazaar walk",
        "Day 2: Guided exploration of Kathmandu Durbar Square, Kumari Ghar & boutique Newari culinary tasting"
      ],
      ja: [
        "1日目: 早朝スワヤンブナート参拝、タンカ仏画工房見学、アサン旧市場散策",
        "2日目: カトマンズ・ダルバール広場、クマリの館、伝統ネワール料理テイスティング"
      ],
      ne: [
        "दिन १: बिहान स्वयम्भूनाथ दर्शन, थान्का चित्रकला अवलोकन र असन बजार भ्रमण",
        "दिन २: वसन्तपुर दरबार स्क्वायर, कुमारी घर र प्रामाणिक नेवारी भोजन स्वाद"
      ]
    },
    inclusions: {
      en: ["Comfortable walking shoes for brick courtyards, stone stairs & ridge paths", "Modest attire covering shoulders & knees for Hindu/Buddhist temples", "International flights, Nepal tourist visa & personal travel medical insurance", "Camera/phone power bank, sunscreen & small NPR cash for local crafts or tea", "Personal meals/drinks outside scheduled stops & hotel accommodation if day tour"],
      ja: ["石畳や寺院の階段を歩きやすいウォーキングシューズ", "寺院参拝に適した肩・膝を覆う服装と羽織もの", "国際線航空券・ネパール観光ビザ・海外旅行医療保険", "カメラ用モバイルバッテリー・日焼け止め・お土産用現金(NPR)", "ツアー外の個人飲食代および日帰りプラン時の宿泊手配"],
      ne: ["ढुंगे आँगन र सिँढी हिँड्न मिल्ने सहज जुत्ता", "मन्दिर तथा गुम्बा प्रवेशका लागि शालीन पहिरन र हल्का ज्याकेट", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र व्यक्तिगत यात्रा बीमा", "क्यामेरा/पावर बैंक, सनस्क्रिन र स्थानीय हस्तकलाका लागि नगद (NPR)", "एकदिने भ्रमणमा बास तथा अतिरिक्त खाजा-पेय पदार्थ"]
    }
  },
  {
    id: "bhaktapur-changu",
    slug: "tour-bhaktapur-changu.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-2.jpg",
    budgetUsd: 145,
    days: 1,
    elevationM: 1541,
    difficultyKey: "easy",
    featured: true,
    title: {
      en: "Bhaktapur Medieval City & Changu Narayan",
      ja: "古都バクタプル＆チャング・ナラヤン寺巡り",
      ne: "भक्तपुर मध्यकालीन नगरी र चाँगुनारायण भ्रमण"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Bhaktapur & Changu Ridge (East Valley)",
      ja: "バクタプル＆チャング丘（盆地東部）",
      ne: "भक्तपुर र चाँगु डाँडा (पूर्वी उपत्यका)"
    },
    bestTime: {
      en: "Year-round (Crisp Oct–Apr)",
      ja: "通年（特に10月〜4月が快晴）",
      ne: "वर्षैभरि (असोज–वैशाख झनै खुल्ला)"
    },
    summary: {
      en: "Wander brick-paved traffic-free lanes through Pottery Square, the five-tiered Nyatapola Pagoda, the 55-Window Palace, and Nepal's oldest Vishnu temple at Changu Narayan.",
      ja: "車両進入禁止の煉瓦舗装の路地を歩き、陶芸広場、五重塔ニャタポラ寺院、55窓の宮殿、そしてネパール最古のチャング・ナラヤン寺院を訪ねます。",
      ne: "माटोका भाँडा बनाउने पोटर स्क्वायर, पाँचतले न्यातपोल मन्दिर, पचपन्न झ्याले दरबार र नेपालकै प्राचीन चाँगुनारायण मन्दिरको जीवन्त भ्रमण।"
    },
    highlights: {
      en: ["55-Window Palace & Golden Gate", "Nyatapola 5-story pagoda", "Pottery Square wheel craft & Juju Dhau", "Changu Narayan 5th-century stone art"],
      ja: ["55窓の宮殿＆黄金の門", "五重塔ニャタポラ寺院", "陶芸広場＆名物ズーズーダウ(王様ヨーグルト)", "5世紀の石彫刻が残るチャング・ナラヤン"],
      ne: ["पचपन्न झ्याले दरबार र सुनको ढोका", "पाँचतले न्यातपोल मन्दिर", "पोटर स्क्वायर र जुजु धौ स्वाद", "चाँगुनारायण पाँचौं शताब्दीको शिल्पकला"]
    },
    itinerary: {
      en: [
        "Morning: Drive to Changu Narayan ridge temple & short panoramic countryside ridge walk",
        "Afternoon: Guided walk through Bhaktapur Durbar Square, Taumadhi, Dattatreya & Pottery Square"
      ],
      ja: [
        "午前: チャング・ナラヤン寺院参拝と田園風景のショート尾根ウォーク",
        "午後: バクタプル・ダルバール広場、タウマディ広場、ダッタトレヤ、陶芸広場を散策"
      ],
      ne: [
        "बिहान: चाँगुनारायण मन्दिर दर्शन र शान्त ग्रामीण डाँडामा छोटो पदयात्रा",
        "दिउँसो: भक्तपुर दरबार स्क्वायर, टौमढी, दत्तात्रेय र पोटर स्क्वायर भ्रमण"
      ]
    },
    inclusions: {
      en: ["Comfortable walking shoes for brick courtyards, stone stairs & ridge paths", "Modest attire covering shoulders & knees for Hindu/Buddhist temples", "International flights, Nepal tourist visa & personal travel medical insurance", "Camera/phone power bank, sunscreen & small NPR cash for local crafts or tea", "Personal meals/drinks outside scheduled stops & hotel accommodation if day tour"],
      ja: ["石畳や寺院の階段を歩きやすいウォーキングシューズ", "寺院参拝に適した肩・膝を覆う服装と羽織もの", "国際線航空券・ネパール観光ビザ・海外旅行医療保険", "カメラ用モバイルバッテリー・日焼け止め・お土産用現金(NPR)", "ツアー外の個人飲食代および日帰りプラン時の宿泊手配"],
      ne: ["ढुंगे आँगन र सिँढी हिँड्न मिल्ने सहज जुत्ता", "मन्दिर तथा गुम्बा प्रवेशका लागि शालीन पहिरन र हल्का ज्याकेट", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र व्यक्तिगत यात्रा बीमा", "क्यामेरा/पावर बैंक, सनस्क्रिन र स्थानीय हस्तकलाका लागि नगद (NPR)", "एकदिने भ्रमणमा बास तथा अतिरिक्त खाजा-पेय पदार्थ"]
    }
  },
  {
    id: "patan-boudhanath",
    slug: "tour-patan-boudhanath.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-3.jpg",
    budgetUsd: 155,
    days: 1,
    elevationM: 1350,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Patan Fine Arts, Pashupatinath & Boudhanath",
      ja: "パタン美術宮殿・パシュパティナート・ボダナート周遊",
      ne: "पाटन कला नगरी, पशुपतिनाथ र बौद्धनाथ दर्शन"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Lalitpur, Bagmati & Boudha",
      ja: "ラリトプル・バグマティ河畔・ボダ",
      ne: "ललितपुर, बागमती किनार र बौद्ध"
    },
    bestTime: {
      en: "Year-round (Evening Aarati)",
      ja: "通年（夕刻のアラティ儀式も必見）",
      ne: "वर्षैभरि (साँझको आरती सहित)"
    },
    summary: {
      en: "Experience the valley's spiritual crossroads—bronze metalwork courtyards of Patan Museum, sacred Bagmati rituals at Pashupatinath, and sunset butter lamps circling Boudhanath Stupa.",
      ja: "パタン博物館の精緻な金属工芸から聖なるバグマティ川沿いのパシュパティナート、夕暮れにバターランプが灯るボダナート大仏塔までを一日で巡ります。",
      ne: "पाटन संग्रहालयको धातु कला, पशुपतिनाथको पावन बागमती किनार र साँझ बौद्धनाथ स्तूप परिक्रमाको आध्यात्मिक र सांस्कृतिक संगम।"
    },
    highlights: {
      en: ["Patan Museum & Golden Temple", "Lost-wax bronze casting workshop", "Pashupatinath sacred Bagmati ghats", "Boudhanath evening kora & rooftop tea"],
      ja: ["パタン博物館＆ゴールデンテンプル", "伝統ロウ型鋳造工房の見学", "パシュパティナートの聖なる川岸", "ボダナート夕暮れのコラ＆屋上ティー"],
      ne: ["पाटन संग्रहालय र हिरण्यवर्ण महाविहार", "परम्परागत मूर्ति ढलाइ कला अवलोकन", "पशुपतिनाथ र बागमती आरती", "बौद्धनाथ साँझको कोरा परिक्रमा"]
    },
    itinerary: {
      en: [
        "Morning: Patan Durbar Square, Golden Temple & traditional Newar metal-craft studio",
        "Midday: Pashupatinath Temple eastern terrace & Bagmati spiritual heritage briefing",
        "Late Afternoon: Boudhanath Stupa kora walk, monastery blessing & rooftop sunset tea"
      ],
      ja: [
        "午前: パタン・ダルバール広場、ゴールデンテンプル、伝統鋳造工房見学",
        "昼: パシュパティナート寺院東岸テラスからの見学と宗教文化解説",
        "夕方: ボダナート大仏塔の巡礼ウォーク＆ルーフトップでのサンセットティー"
      ],
      ne: [
        "बिहान: पाटन दरबार स्क्वायर, गोल्डेन टेम्पल र हस्तकला स्टुडियो",
        "दिउँसो: पशुपतिनाथ मन्दिर परिसर र सांस्कृतिक व्याख्यान",
        "साँझ: बौद्धनाथ स्तूप परिक्रमा र छतबाट सूर्यास्त चिया अनुभव"
      ]
    },
    inclusions: {
      en: ["Comfortable walking shoes for brick courtyards, stone stairs & ridge paths", "Modest attire covering shoulders & knees for Hindu/Buddhist temples", "International flights, Nepal tourist visa & personal travel medical insurance", "Camera/phone power bank, sunscreen & small NPR cash for local crafts or tea", "Personal meals/drinks outside scheduled stops & hotel accommodation if day tour"],
      ja: ["石畳や寺院の階段を歩きやすいウォーキングシューズ", "寺院参拝に適した肩・膝を覆う服装と羽織もの", "国際線航空券・ネパール観光ビザ・海外旅行医療保険", "カメラ用モバイルバッテリー・日焼け止め・お土産用現金(NPR)", "ツアー外の個人飲食代および日帰りプラン時の宿泊手配"],
      ne: ["ढुंगे आँगन र सिँढी हिँड्न मिल्ने सहज जुत्ता", "मन्दिर तथा गुम्बा प्रवेशका लागि शालीन पहिरन र हल्का ज्याकेट", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र व्यक्तिगत यात्रा बीमा", "क्यामेरा/पावर बैंक, सनस्क्रिन र स्थानीय हस्तकलाका लागि नगद (NPR)", "एकदिने भ्रमणमा बास तथा अतिरिक्त खाजा-पेय पदार्थ"]
    }
  },
  {
    id: "nagarkot-sunrise",
    slug: "tour-nagarkot-sunrise.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-nagarkot.png",
    budgetUsd: 210,
    days: 2,
    elevationM: 2195,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Nagarkot & Dhulikhel Himalayan Sunrise Rim",
      ja: "ナガルコット＆ドゥリケル ヒマラヤご来光リム旅",
      ne: "नगरकोट र धुलिखेल हिमाली सूर्योदय यात्रा"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Nagarkot Ridge & Dhulikhel Rim",
      ja: "ナガルコット丘＆ドゥリケル尾根",
      ne: "नगरकोट र धुलिखेल डाँडा"
    },
    bestTime: {
      en: "Oct–Apr (Clear Mountain Horizon)",
      ja: "10月〜4月（澄み切った山岳視界）",
      ne: "असोज–वैशाख (सफा हिमाली दृश्य)"
    },
    summary: {
      en: "Escape the city bustle to the forested eastern rim of Kathmandu Valley—waking up to an unbroken Himalayan horizon stretching from Langtang and Dorje Lakpa to distant Everest.",
      ja: "カトマンズの喧騒を離れ、東の尾根ナガルコットへ。朝焼けに染まるランタン連峰から遠くエベレストまでの大パノラマと森のハイキングを堪能。",
      ne: "शहरको कोलाहलबाट टाढा उपत्यकाको पूर्वी डाँडामा बास बसी लाङटाङदेखि सगरमाथासम्मको सुनौलो हिमाली सूर्योदय र हरियाली पदयात्रा।"
    },
    highlights: {
      en: ["300km Himalayan sunrise panorama", "Pine forest hike to Changunarayan or Namo Buddha", "Boutique hilltop resort stay", "Sunset valley mist views"],
      ja: ["300kmに及ぶヒマラヤのご来光", "松林を抜ける絶景ハイキング", "丘の上のブティックリゾート滞在", "夕霧に浮かぶ盆地の絶景"],
      ne: ["फराकिलो हिमशृङ्खलामा सूर्योदय", "सल्लाको जंगल हुँदै शान्त हाइकिङ", "बुटिक हिलटप रिसोर्ट बसाइ", "सूर्यास्त र उपत्यका कुहिरो दृश्य"]
    },
    itinerary: {
      en: [
        "Day 1: Afternoon scenic drive from Kathmandu to Nagarkot (2,195m), sunset terrace & resort dinner",
        "Day 2: Early Himalayan sunrise, pine-ridge walk to Dhulikhel or Changu Narayan & Kathmandu return"
      ],
      ja: [
        "1日目: 午後カトマンズ発、ナガルコット(2,195m)へ移動、夕景鑑賞＆リゾートディナー",
        "2日目: 早朝ヒマラヤご来光、松林ハイク（ドゥリケルまたはチャング方面）後カトマンズ帰着"
      ],
      ne: [
        "दिन १: दिउँसो काठमाडौंबाट नगरकोट (२,१९५ मि.) सवारी, सूर्यास्त र रिसोर्ट रात्रिभोज",
        "दिन २: बिहानी हिमाली सूर्योदय, सल्लाको वन पदयात्रा हुँदै धुलिखेल र काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Comfortable walking shoes for brick courtyards, stone stairs & ridge paths", "Modest attire covering shoulders & knees for Hindu/Buddhist temples", "International flights, Nepal tourist visa & personal travel medical insurance", "Camera/phone power bank, sunscreen & small NPR cash for local crafts or tea", "Personal meals/drinks outside scheduled stops & hotel accommodation if day tour"],
      ja: ["石畳や寺院の階段を歩きやすいウォーキングシューズ", "寺院参拝に適した肩・膝を覆う服装と羽織もの", "国際線航空券・ネパール観光ビザ・海外旅行医療保険", "カメラ用モバイルバッテリー・日焼け止め・お土産用現金(NPR)", "ツアー外の個人飲食代および日帰りプラン時の宿泊手配"],
      ne: ["ढुंगे आँगन र सिँढी हिँड्न मिल्ने सहज जुत्ता", "मन्दिर तथा गुम्बा प्रवेशका लागि शालीन पहिरन र हल्का ज्याकेट", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र व्यक्तिगत यात्रा बीमा", "क्यामेरा/पावर बैंक, सनस्क्रिन र स्थानीय हस्तकलाका लागि नगद (NPR)", "एकदिने भ्रमणमा बास तथा अतिरिक्त खाजा-पेय पदार्थ"]
    }
  },

  /* ===================== 3. OUTSIDE KATHMANDU VALLEY TOURS ===================== */
  {
    id: "pokhara-sarangkot",
    slug: "tour-pokhara-sarangkot.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-pokhara-3.jpg",
    budgetUsd: 520,
    days: 4,
    elevationM: 1600,
    difficultyKey: "easy",
    featured: true,
    title: {
      en: "Pokhara Lakeside, Sarangkot & Annapurna Vista",
      ja: "ポカラ湖畔＆サランコット アンナプルナ展望の旅",
      ne: "पोखरा फेवाताल, सराङकोट र अन्नपूर्ण दृश्य भ्रमण"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Pokhara Valley, Gandaki",
      ja: "ポカラ渓谷・ガンダキ州",
      ne: "पोखरा उपत्यका, गण्डकी प्रदेश"
    },
    bestTime: {
      en: "Year-round (Peak Sep–May)",
      ja: "通年（ベスト：9月〜5月）",
      ne: "वर्षैभरि (भदौ–जेठ उत्कृष्ट)"
    },
    summary: {
      en: "Unwind beside serene Phewa Lake where Machapuchare's mirrored peak reflects on calm waters—featuring Sarangkot sunrise, World Peace Pagoda, Davis Falls, and optional paragliding.",
      ja: "霊峰マチャプチャレが静かに映り込むペワ湖畔で心ほどける休日。サランコットのご来光、日本山妙法寺平和パゴダ、デビスフォールを優雅に巡ります。",
      ne: "शान्त फेवातालमा माछापुच्छ्रेको छाया, सराङकोटबाट सुनौलो सूर्योदय, विश्व शान्ति स्तूप र डेभिस फल्सको आनन्दमय पोखरा यात्रा।"
    },
    highlights: {
      en: ["Sarangkot golden dawn over Annapurna", "Private wooden boat on Phewa Lake", "World Peace Pagoda ridge walk", "Optional ultralight or paragliding"],
      ja: ["サランコットからのアンナプルナ朝日", "ペワ湖の貸切木造ボート遊覧", "平和パゴダへの丘歩き", "パラグライダー等アクティビティ手配可"],
      ne: ["सराङकोटबाट अन्नपूर्ण सूर्योदय", "फेवातालमा निजी डुङ्गा सयर", "विश्व शान्ति स्तूप भ्रमण", "प्याराग्लाइडिङ वा जिपलाइन विकल्प"]
    },
    itinerary: {
      en: [
        "Day 1: 25-minute mountain flight to Pokhara, lakeside check-in & sunset Phewa boat cruise",
        "Day 2: Sarangkot sunrise over Dhaulagiri & Annapurna, Bindhyabasini, Davis Falls & Gupteshwor Cave",
        "Day 3: Hike or drive to World Peace Pagoda & International Mountain Museum",
        "Day 4: Relaxed lakeside morning & return flight or scenic drive to Kathmandu"
      ],
      ja: [
        "1日目: ポカラへ25分の絶景フライト、湖畔ホテルチェックイン＆ペワ湖サンセットボート",
        "2日目: サランコットご来光、ビンドゥヤバシニ寺院、デビスフォール＆グプテシュワール洞窟",
        "3日目: 日本山妙法寺平和パゴダ＆国際山岳博物館見学",
        "4日目: 湖畔での朝の自由時間の後、カトマンズへ空路または陸路帰還"
      ],
      ne: [
        "दिन १: २५ मिनेटको पोखरा उडान, लेकसाइड बसाइ र फेवाताल सूर्यास्त डुङ्गा सयर",
        "दिन २: सराङकोट सूर्योदय, विन्ध्यवासिनी मन्दिर, डेभिस फल्स र गुप्तेश्वर गुफा",
        "दिन ३: विश्व शान्ति स्तूप र अन्तर्राष्ट्रिय पर्वतीय संग्रहालय अवलोकन",
        "दिन ४: बिहानी विश्राम र काठमाडौं फिर्ती उडान वा सवारी यात्रा"
      ]
    },
    inclusions: {
      en: ["Comfortable walking shoes for brick courtyards, stone stairs & ridge paths", "Modest attire covering shoulders & knees for Hindu/Buddhist temples", "International flights, Nepal tourist visa & personal travel medical insurance", "Camera/phone power bank, sunscreen & small NPR cash for local crafts or tea", "Personal meals/drinks outside scheduled stops & hotel accommodation if day tour"],
      ja: ["石畳や寺院の階段を歩きやすいウォーキングシューズ", "寺院参拝に適した肩・膝を覆う服装と羽織もの", "国際線航空券・ネパール観光ビザ・海外旅行医療保険", "カメラ用モバイルバッテリー・日焼け止め・お土産用現金(NPR)", "ツアー外の個人飲食代および日帰りプラン時の宿泊手配"],
      ne: ["ढुंगे आँगन र सिँढी हिँड्न मिल्ने सहज जुत्ता", "मन्दिर तथा गुम्बा प्रवेशका लागि शालीन पहिरन र हल्का ज्याकेट", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र व्यक्तिगत यात्रा बीमा", "क्यामेरा/पावर बैंक, सनस्क्रिन र स्थानीय हस्तकलाका लागि नगद (NPR)", "एकदिने भ्रमणमा बास तथा अतिरिक्त खाजा-पेय पदार्थ"]
    }
  },
  {
    id: "chitwan-safari",
    slug: "tour-chitwan-safari.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-chitwan.jpg",
    budgetUsd: 590,
    days: 4,
    elevationM: 150,
    difficultyKey: "easy",
    featured: true,
    title: {
      en: "Chitwan Royal Jungle Wildlife Safari",
      ja: "チトワン国立公園 ロイヤル・ジャングルサファリ",
      ne: "चितवन राष्ट्रिय निकुञ्ज जंगल सफारी"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Chitwan UNESCO Park, Terai",
      ja: "チトワン世界自然遺産・タライ平原",
      ne: "चितवन युनेस्को निकुञ्ज, तराई"
    },
    bestTime: {
      en: "Oct–May (Dry Safari Season)",
      ja: "10月〜5月（動物観察ベスト）",
      ne: "असोज–जेठ (वन्यजन्तु अवलोकन उत्कृष्ट)"
    },
    summary: {
      en: "Venture into Nepal's subtropical UNESCO jungle along the Rapti River to spot the greater one-horned rhinoceros, Royal Bengal tiger, and gharial crocodiles from open 4x4 jeeps and dugout canoes.",
      ja: "世界自然遺産チトワンの亜熱帯ジャングルへ。ラプティ川の丸木舟クルーズと4WDオープンジープでインドサイやベンガルトラを探します。",
      ne: "दुर्लभ एकसिङ्गे गैंडा, पाटेबाघ र घडियाल गोही अवलोकनका लागि 4x4 जिप सफारी, राप्ती नदीमा डुङ्गा सयर र प्रिमियम जंगल रिसोर्ट बसाइ।"
    },
    highlights: {
      en: ["4x4 Open-top Jeep Safari", "Rapti River dugout canoeing", "Tharu cultural stick dance", "Guided naturalist birdwatching"],
      ja: ["4WDオープンジープ・サファリ", "ラプティ川丸木舟クルーズ", "タルー族伝統の棒踊り鑑賞", "専門ナチュラリスト同行ウォーク"],
      ne: ["4x4 खुल्ला जिप जंगल सफारी", "राप्ती नदीमा काठको डुङ्गा सयर", "थारू सांस्कृतिक लाठी नाच", "प्रकृतिविद्‌सँग चरा तथा वन्यजन्तु अवलोकन"]
    },
    itinerary: {
      en: [
        "Day 1: Fly/drive to Chitwan, sunset along Rapti River & Tharu village cultural walk",
        "Day 2: Morning dugout canoe ride, gharial breeding center & deep 4x4 jungle jeep safari",
        "Day 3: Dawn birdwatching walk, forest observation tower & Tharu cultural evening",
        "Day 4: Morning riverside nature walk & return flight/drive to Kathmandu or Pokhara"
      ],
      ja: [
        "1日目: チトワン到着後、ラプティ川の夕景＆タルー族の村散策",
        "2日目: 早朝カヌー遊覧、ワニ保護センター＆本格4WDジープサファリ",
        "3日目: バードウォッチング、ジャングルタワー観察＆タルー伝統舞踊",
        "4日目: 朝の自然散策後、カトマンズまたはポカラへ帰還"
      ],
      ne: [
        "दिन १: चितवन आगमन, राप्ती किनार सूर्यास्त र थारू गाउँ अवलोकन",
        "दिन २: बिहानी डुङ्गा सयर, घडियाल प्रजनन केन्द्र र गहिरो जंगल जिप सफारी",
        "दिन ३: बिहानी चराचुरुङ्गी अवलोकन, मचान निरीक्षण र थारू सांस्कृतिक कार्यक्रम",
        "दिन ४: बिहानी प्रकृति भ्रमण र काठमाडौं वा पोखरा फिर्ती"
      ]
    },
    inclusions: {
      en: ["Neutral or earth-toned breathable clothes for quiet wildlife viewing", "Sturdy closed walking shoes, sun hat, sunglasses & light fleece for dawn canoeing", "Insect repellent, binoculars & camera zoom lens for bird and rhino spotting", "Personal travel insurance, Nepal visa & domestic transport if joining locally", "Personal beverages, laundry & optional conservation donations"],
      ja: ["野生動物観察に適したアースカラー・ベージュ系の通気性の良い服装", "しっかりした歩きやすい靴・帽子・早朝カヌー用の薄手フリース", "虫除けスプレー・双眼鏡・野鳥やサイ観察用の望遠カメラ", "海外旅行保険・ネパールビザ（現地合流時の交通含む）", "個人のお飲み物代やランドリー等の個人費用"],
      ne: ["वन्यजन्तु अवलोकनका लागि हल्का खैरो/हरियो रंगको आरामदायी कपडा", "मजबुत जुत्ता, घाम टोपी र बिहानी डुङ्गा सयरका लागि हल्का ज्याकेट", "कीरा भगाउने क्रिम, दुरबिन (बाइनोकुलर) र जुम क्यामेरा", "व्यक्तिगत यात्रा बीमा, नेपाल भिसा र स्थानीय आवतजावत", "निजी पेय पदार्थ, लन्ड्री तथा अतिरिक्त खर्च"]
    }
  },
  {
    id: "upper-mustang",
    slug: "tour-upper-mustang.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/upper-mustang.jpg",
    budgetUsd: 2280,
    days: 14,
    elevationM: 3840,
    difficultyKey: "moderate",
    featured: true,
    title: {
      en: "Upper Mustang & Muktinath Trans-Himalayan Journey",
      ja: "アッパー・ムスタン禁断の王国＆ムクティナート旅",
      ne: "माथिल्लो मुस्ताङ र मुक्तिनाथ हिमालपारिको यात्रा"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Lo Manthang & Jomsom, Mustang",
      ja: "ローマンタン＆ジョムソン・ムスタン",
      ne: "लोमान्थाङ र जोमसोम, मुस्ताङ"
    },
    bestTime: {
      en: "Apr–Nov (Ideal in Monsoon!)",
      ja: "4月〜11月（雨季も晴天！）",
      ne: "वैशाख–मंसिर (वर्षायाममा पनि उपयुक्त)"
    },
    summary: {
      en: "Journey beyond the Himalayan rain shadow into ochre canyons, 2,500-year-old sky caves of Chhoser, and the 14th-century walled royal kingdom of Lo Manthang—available as trek or 4WD expedition.",
      ja: "ヒマラヤの雨陰に広がる神秘の砂漠地帯。チョセルの天空洞窟と14世紀の城壁都市ローマンタンを巡る旅（徒歩トレック・4WDジープ両対応）。",
      ne: "हिमालपारिको मरुभूमि, चट्टानी गुफा र १४औं शताब्दीको पर्खालले घेरिएको ऐतिहासिक लोमान्थाङ शहरको अद्वितीय यात्रा (पदयात्रा वा 4WD जिप विकल्प)।"
    },
    highlights: {
      en: ["Walled royal city of Lo Manthang", "Ancient Chhoser sky caves", "Muktinath & Kagbeni monasteries", "Monsoon-friendly desert climate"],
      ja: ["城壁都市ローマンタン王宮", "チョセル古代天空洞窟群", "ムクティナート＆カグベニ僧院", "雨季でも晴れ渡る乾燥気候"],
      ne: ["पर्खालभित्रको लोमान्थाङ शहर", "प्राचीन छोसेर आकाश गुफा", "मुक्तिनाथ र कागबेनी गुम्बा", "वर्षायाममा समेत सुख्खा मार्ग"]
    },
    itinerary: {
      en: [
        "Day 1–3: Kathmandu to Pokhara, fly to Jomsom (2,720m) & explore Kagbeni gateway",
        "Day 4–7: Cross Kali Gandaki canyons through Chele, Syangboche & Tsarang monastery",
        "Day 8–10: Discover Lo Manthang royal palace, Chhoser caves & red cliffs of Dhakmar",
        "Day 11–14: Visit sacred Muktinath temple, fly Jomsom–Pokhara & return to Kathmandu"
      ],
      ja: [
        "1〜3日目: カトマンズ〜ポカラ、ジョムソン(2,720m)へ飛びカグベニへ",
        "4〜7日目: 特別許可域に入りチェレ、シャンボチェ、ツァラン僧院を巡る",
        "8〜10日目: ローマンタン王宮、チョセル洞窟、ダクマールの赤い崖探訪",
        "11〜14日目: 聖地ムクティナート参拝後、ジョムソン・ポカラ経由で帰還"
      ],
      ne: [
        "दिन १–३: काठमाडौं–पोखरा, जोमसोम (२,७२० मि.) उडान र कागबेनी प्रवेश",
        "दिन ४–७: चेले, स्याङ्बोचे र चराङ गुम्बा हुँदै विशेष संरक्षित क्षेत्र यात्रा",
        "दिन ८–१०: लोमान्थाङ राजदरबार, छोसेर गुफा र ढकमारको रातो पहरा भ्रमण",
        "दिन ११–१४: मुक्तिनाथ दर्शन गरी जोमसोम, पोखरा र काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Broken-in waterproof trekking boots, trekking poles & merino wool socks", "Layered thermal wear, fleece, warm down jacket & waterproof rain shell", "Travel insurance covering high-altitude trekking & emergency rescue (up to 6,000m)", "International airfare, Nepal entry visa & NPR cash for Wi-Fi/hot showers", "Reusable water bottle with purification tablets, headlamp & personal first-aid"],
      ja: ["履き慣れた防水トレッキングシューズ・ストック・厚手ウール靴下", "重ね着用インナー・フリース・ダウンジャケット・レインウェア", "標高6,000mまでの高所トレッキング対応旅行保険", "国際線航空券・ネパールビザ・山小屋の充電やWi-Fi用現金(NPR)", "浄水タブレット付きマイボトル・ヘッドランプ・常備薬"],
      ne: ["बलियो वाटरप्रुफ ट्रेकिङ जुत्ता, स्टिक र न्यानो मोजा", "तह-तह कपडा, फ्लिस, डाउन ज्याकेट र वर्षात ज्याकेट", "६,००० मि. सम्मको पदयात्रा र उद्धार समेट्ने यात्रा बीमा", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र तातो पानी/Wi-Fi को लागि नगद (NPR)", "पानी शुद्धीकरण चक्की, बोतल, हेडल्याम्प र व्यक्तिगत प्राथमिक उपचार"]
    }
  },
  {
    id: "bandipur-rafting",
    slug: "tour-bandipur-rafting.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-rafting.jpg",
    budgetUsd: 380,
    days: 3,
    elevationM: 1030,
    difficultyKey: "moderate",
    featured: false,
    title: {
      en: "Trishuli White-Water Rafting & Bandipur Hilltop",
      ja: "トリシュリ川ラフティング＆天空の古都バンディプル",
      ne: "त्रिशूली नदी र्‍याफ्टिङ र बन्दीपुर पहाडी बस्ती यात्रा"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Trishuli River & Tanahun Ridge",
      ja: "トリシュリ川＆タナフン丘陵",
      ne: "त्रिशूली नदी र तनहुँ बन्दीपुर"
    },
    bestTime: {
      en: "Sep–Dec & Feb–May",
      ja: "9月〜12月・2月〜5月",
      ne: "भदौ–पुस र फागुन–जेठ"
    },
    summary: {
      en: "Combine thrilling Class III rapids on the glacial Trishuli River with tranquil evenings in traffic-free Bandipur—a preserved Newari hilltop bazaar facing the Manaslu massif.",
      ja: "ヒマラヤ雪解け水が流れるトリシュリ川での爽快ラフティングと、マナスル連峰を望む歩行者天国の古都バンディプル滞在を組み合わせた3日間の旅。",
      ne: "त्रिशूली नदीको रोमाञ्चक र्‍याफ्टिङ र मनास्लु हिमशृङ्खलाको काखमा अवस्थित शान्त, सवारीमुक्त नेवारी पहाडी बस्ती बन्दीपुरको रमाइलो भ्रमण।"
    },
    highlights: {
      en: ["Guided Class III Trishuli rapids", "Car-free Newari heritage bazaar", "Siddha Gufa cave & Tundikhel ridge", "Easy link between Kathmandu & Pokhara"],
      ja: ["クラスIIIのトリシュリ川ラフティング", "車のない美しいネワール旧市街", "シッダ・グファ洞窟＆トゥンディケル展望台", "カトマンズ〜ポカラ間の立ち寄りにも最適"],
      ne: ["रोमाञ्चक त्रिशूली र्‍याफ्टिङ अनुभव", "सवारीमुक्त प्राचीन नेवारी बजार", "सिद्ध गुफा र टुँडिखेल सूर्योदय", "काठमाडौं–पोखरा मार्गमा सहज यात्रा"]
    },
    itinerary: {
      en: [
        "Day 1: Drive west along the Trishuli River, 3-hour guided rafting run & ascent to Bandipur hilltop",
        "Day 2: Sunrise over Manaslu & Annapurna from Tundikhel, Siddha Gufa walk & artisan bazaar",
        "Day 3: Leisurely hilltop breakfast & transfer onward to Kathmandu or Pokhara"
      ],
      ja: [
        "1日目: トリシュリ川沿いを西へ、約3時間のガイド付きラフティング後バンディプルへ",
        "2日目: トゥンディケルからマナスル・アンナプルナの朝日、シッダ洞窟＆旧市街散策",
        "3日目: 丘の上での朝食後、カトマンズまたはポカラへ移動"
      ],
      ne: [
        "दिन १: त्रिशूली किनार यात्रा, ३ घण्टा र्‍याफ्टिङ र बन्दीपुर पहाड उक्लने",
        "दिन २: टुँडिखेलबाट मनास्लु–अन्नपूर्ण सूर्योदय, सिद्ध गुफा र बजार अवलोकन",
        "दिन ३: बिहानी खाजापछि काठमाडौं वा पोखरा प्रस्थान"
      ]
    },
    inclusions: {
      en: ["Quick-dry swimwear/shorts, rash guard & secure strapped river sandals", "Full dry change of clothes, lightweight towel & fleece for evening hilltop chill", "Waterproof phone pouch, sunscreen & sunglasses strap", "Personal travel & adventure-activity insurance covering river rafting", "Extra NPR cash for Bandipur cafe stops & local handicrafts"],
      ja: ["速乾性の水着・ラッシュガード・かかと固定式スポーツサンダル", "ラフティング後の着替え一式・速乾タオル・夜用の薄手フリース", "防水スマホケース・日焼け止め・サングラス落下防止ストラップ", "ラフティング等のアクティビティ対応海外旅行保険", "バンディプルのカフェやお土産用の現金(NPR)"],
      ne: ["छिटो सुक्ने पौडी कपडा र नदीमा लगाउने सुरक्षित स्यान्डल", "र्‍याफ्टिङपछि फेर्ने सुख्खा कपडा, तौलिया र साँझको हल्का ज्याकेट", "वाटरप्रुफ फोन कभर, सनस्क्रिन र चश्मा डोरी", "र्‍याफ्टिङ समेट्ने व्यक्तिगत यात्रा तथा साहसिक बीमा", "बन्दीपुर बजारमा खाजा र हस्तकलाका लागि नगद (NPR)"]
    }
  },
  {
    id: "rara-lake",
    slug: "tour-rara-lake.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/rara-lake.jpg",
    budgetUsd: 1790,
    days: 12,
    elevationM: 2990,
    difficultyKey: "moderate",
    featured: false,
    title: {
      en: "Rara Lake & Karnali Far-West Wilderness",
      ja: "ララ湖＆カルナリ 西部秘境ウィルダネス",
      ne: "रारा ताल र कर्णाली सुदूरपश्चिम वन्ययात्रा"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Mugu & Jumla, Karnali Province",
      ja: "ムグ＆ジュムラ・カルナリ州",
      ne: "मुगु र जुम्ला, कर्णाली प्रदेश"
    },
    bestTime: {
      en: "Apr–Jun & Sep–Nov",
      ja: "4月〜6月・9月〜11月",
      ne: "वैशाख–असार र भदौ–मंसिर"
    },
    summary: {
      en: "Journey to Nepal's largest alpine lake—the 'Queen of Lakes'—through pine forests, the historic Sinja Valley, and unspoiled Karnali mountain communities far off the tourist trail.",
      ja: "「湖の女王」と讃えられるネパール最大の高山湖ララ湖へ。ネパール語発祥の地シンジャ谷と手つかずのカルナリの森を巡る秘境の旅。",
      ne: "'तालकी रानी' भनिने नेपालकै सबैभन्दा ठूलो रारा ताल, प्राचीन सिञ्जा उपत्यका र कर्णालीको अक्षुण्ण प्रकृतिमा रमाउने यात्रा।"
    },
    highlights: {
      en: ["Crystal-clear Rara Lake (2,990m)", "Chuchemara Danda panoramic ridge", "Historic Sinja Valley heritage", "Off-the-beaten-path tranquility"],
      ja: ["透明度抜群のララ湖(2,990m)", "チュチェマラ丘からの大展望", "歴史あるシンジャ谷探訪", "静寂に包まれた秘境体験"],
      ne: ["निर्मल रारा ताल (२,९९० मि.)", "चुचेमारा डाँडाबाट हिमाली दृश्य", "ऐतिहासिक सिञ्जा उपत्यका", "शान्त र भीडभाडरहित प्राकृतिक अनुभव"]
    },
    itinerary: {
      en: [
        "Day 1–3: Fly Kathmandu–Nepalgunj–Jumla (2,540m) & explore highland pine ridges",
        "Day 4–7: Cross Jaljala Pass, walk Sinja Valley & enter Rara National Park",
        "Day 8–9: Boating across Rara Lake, hike Murma Top & Chuchemara viewpoint",
        "Day 10–12: Trek to Talcha airport, fly via Nepalgunj back to Kathmandu"
      ],
      ja: [
        "1〜3日目: ネパールガンジ経由ジュムラ(2,540m)へ空路、松林の高原へ",
        "4〜7日目: ジャルジャラ峠、シンジャ谷を経てララ国立公園へ",
        "8〜9日目: ララ湖ボート遊覧、ムルマトップ＆チュチェマラ展望台",
        "10〜12日目: タルチャ空港からネパールガンジ経由でカトマンズ帰還"
      ],
      ne: [
        "दिन १–३: काठमाडौं–नेपालगञ्ज–जुम्ला (२,५४० मि.) उडान र पहाडी पदयात्रा",
        "दिन ४–७: जलजला पास, सिञ्जा उपत्यका हुँदै रारा राष्ट्रिय निकुञ्ज प्रवेश",
        "दिन ८–९: रारा ताल डुङ्गा सयर, मुर्मा टप र चुचेमारा डाँडा अवलोकन",
        "दिन १०–१२: ताल्चा विमानस्थल हुँदै नेपालगञ्ज र काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Broken-in waterproof trekking boots, trekking poles & merino wool socks", "Layered thermal wear, fleece, warm down jacket & waterproof rain shell", "Travel insurance covering high-altitude trekking & emergency rescue (up to 6,000m)", "International airfare, Nepal entry visa & NPR cash for Wi-Fi/hot showers", "Reusable water bottle with purification tablets, headlamp & personal first-aid"],
      ja: ["履き慣れた防水トレッキングシューズ・ストック・厚手ウール靴下", "重ね着用インナー・フリース・ダウンジャケット・レインウェア", "標高6,000mまでの高所トレッキング対応旅行保険", "国際線航空券・ネパールビザ・山小屋の充電やWi-Fi用現金(NPR)", "浄水タブレット付きマイボトル・ヘッドランプ・常備薬"],
      ne: ["बलियो वाटरप्रुफ ट्रेकिङ जुत्ता, स्टिक र न्यानो मोजा", "तह-तह कपडा, फ्लिस, डाउन ज्याकेट र वर्षात ज्याकेट", "६,००० मि. सम्मको पदयात्रा र उद्धार समेट्ने यात्रा बीमा", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा र तातो पानी/Wi-Fi को लागि नगद (NPR)", "पानी शुद्धीकरण चक्की, बोतल, हेडल्याम्प र व्यक्तिगत प्राथमिक उपचार"]
    }
  },
  {
    id: "kirtipur-chobhar",
    slug: "tour-kirtipur-chobhar.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-kirtipur.jpg",
    budgetUsd: 110,
    days: 1,
    elevationM: 1410,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Kirtipur Newari Hilltop & Chobhar Gorge",
      ja: "キルティプル歴史丘陵＆チョバール渓谷散策",
      ne: "कीर्तिपुर ऐतिहासिक बस्ती र चोभार गल्छी भ्रमण"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Kirtipur & Chobhar (Southwest Rim)",
      ja: "キルティプル＆チョバール（盆地南西部）",
      ne: "कीर्तिपुर र चोभार (दक्षिण–पश्चिम उपत्यका)"
    },
    bestTime: {
      en: "Year-round (Crisp Sep–May)",
      ja: "通年（9月〜5月が特に快適）",
      ne: "वर्षैभरि (भदौ–जेठ उत्कृष्ट)"
    },
    summary: {
      en: "Explore one of Kathmandu Valley's oldest untouched Newari fortress towns—featuring stone-stepped alleys, Bagh Bhairab shrine, Uma Maheshwor hilltop vistas, and the mythical Manjushree Chobhar Gorge.",
      ja: "カトマンズ盆地で最も伝統的な暮らしが色濃く残る丘の古都キルティプルへ。バグ・バイラブ寺院や絶景の丘、伝説のチョバール渓谷を歩きます。",
      ne: "काठमाडौं उपत्यकाको प्राचीन नेवारी बस्ती कीर्तिपुरका ढुंगे गल्ली, बाघभैरव मन्दिर, उमा महेश्वर डाँडा र मञ्जुश्री पौराणिक चोभार गल्छीको जीवन्त यात्रा।"
    },
    highlights: {
      en: ["Bagh Bhairab & Chilanchu Vihar", "Uma Maheshwor valley panorama", "Chobhar Gorge & Adinath Lokeshwor", "Authentic Newari hilltop kitchens"],
      ja: ["バグ・バイラブ寺院＆チランチュ仏塔", "ウマ・マヘシュワールからの盆地全景", "チョバール渓谷＆アディナート寺院", "本場キルティプルのネワール料理"],
      ne: ["बाघभैरव मन्दिर र चिलन्चु बिहार", "उमा महेश्वरबाट उपत्यका दृश्य", "चोभार गल्छी र आदिनाथ लोकेश्वर", "कीर्तिपुरको प्रामाणिक नेवारी परिकार"]
    },
    itinerary: {
      en: [
        "Morning: Walk stone-paved lanes of Kirtipur, Bagh Bhairab Temple & Uma Maheshwor ridge",
        "Midday: Traditional Newari feast in a restored brick courtyard house",
        "Afternoon: Explore Chobhar Gorge suspension bridge, Manjushree Park & Jal Binayak Temple"
      ],
      ja: [
        "午前: キルティプルの石畳散策、バグ・バイラブ寺院＆ウマ・マヘシュワール丘",
        "昼: 伝統的な煉瓦造りの中庭レストランでネワール料理ランチ",
        "午後: チョバール渓谷の吊り橋、マンジュシュリー公園＆ジャル・ビナヤック寺院"
      ],
      ne: [
        "बिहान: कीर्तिपुरको ढुंगे गल्ली, बाघभैरव र उमा महेश्वर मन्दिर भ्रमण",
        "दिउँसो: परम्परागत नेवारी चोकमा स्थानीय खाजा र संस्कृति अनुभव",
        "अपराह्न: चोभार गल्छी झोलुङ्गे पुल, मञ्जुश्री पार्क र जलविनायक दर्शन"
      ]
    },
    inclusions: {
      en: ["Comfortable walking shoes for steep stone staircases", "Modest temple attire covering shoulders & knees", "Nepal entry visa, personal travel insurance & camera", "Small NPR cash for Kirtipur craft weavers & snacks"],
      ja: ["石段の多い丘を歩きやすい靴", "寺院参拝に適した露出を控えた服装", "ネパールビザ・旅行保険・カメラ", "伝統織物や食べ歩き用の少額現金(NPR)"],
      ne: ["सिँढी र ढुंगे गल्ली हिँड्न सहज जुत्ता", "मन्दिर प्रवेशका लागि शालीन पहिरन", "नेपाल भिसा, व्यक्तिगत बीमा र क्यामेरा", "स्थानीय खाजा र हस्तकलाका लागि नगद (NPR)"]
    }
  },
  {
    id: "shivapuri-budhanilkantha",
    slug: "tour-shivapuri-budhanilkantha.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-budhanilkantha.jpg",
    budgetUsd: 120,
    days: 1,
    elevationM: 2563,
    difficultyKey: "moderate",
    featured: false,
    title: {
      en: "Budhanilkantha Vishnu & Shivapuri Forest Hike",
      ja: "ブダニルカンタ寺院＆シヴァプリ国立公園ハイク",
      ne: "बूढानीलकण्ठ नारायणस्थान र शिवपुरी जंगल पदयात्रा"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Northern Rim, Kathmandu",
      ja: "カトマンズ北部外輪山",
      ne: "उत्तरी काठमाडौं डाँडा"
    },
    bestTime: {
      en: "Sep–Jun (Lush & Clear Views)",
      ja: "9月〜6月（緑豊かで視界良好）",
      ne: "भदौ–असार (हरियाली र सफा दृश्य)"
    },
    summary: {
      en: "Begin at the sacred 5th-century reclining stone statue of Lord Vishnu floating in a tranquil pond at Budhanilkantha, then hike through cool oak and rhododendron woods inside Shivapuri Nagarjun National Park.",
      ja: "5世紀に刻まれた神秘の「水に浮かぶヴィシュヌ寝像」ブダニルカンタを参拝後、シヴァプリ国立公園の涼やかな森とナギ・ゴンパ尼僧院へ登る日帰り自然ハイク。",
      ne: "पाँचौं शताब्दीको जलशायी बूढानीलकण्ठ नारायणको दर्शनपछि शिवपुरी नागार्जुन राष्ट्रिय निकुञ्जको शीतल वन र नागी गुम्बासम्मको रमाइलो एकदिने पदयात्रा।"
    },
    highlights: {
      en: ["5th-century Budhanilkantha monolith", "Nagi Gompa hilltop Tibetan nunnery", "Baghdwar sacred river source", "Langtang peaks from Shivapuri ridge"],
      ja: ["5世紀の一枚岩ブダニルカンタ寝像", "丘の上のチベット尼僧院ナギ・ゴンパ", "バグマティ川源流の聖地バグドワール", "尾根から望むランタン連峰"],
      ne: ["पाँचौं शताब्दीको विशाल बूढानीलकण्ठ मूर्ति", "नागी गुम्बा शान्त बौद्ध विहार", "बागमती उद्गम स्थल बाघद्वार", "शिवपुरी डाँडाबाट लाङटाङ हिमाल दृश्य"]
    },
    itinerary: {
      en: [
        "Morning: Morning worship observation at Budhanilkantha Temple & national park entry gate",
        "Midday: Forest trail ascent to peaceful Nagi Gompa nunnery & Baghdwar spring",
        "Afternoon: Optional summit to Shivapuri Peak (2,563m) & descent back to Kathmandu"
      ],
      ja: [
        "午前: ブダニルカンタ寺院での朝の祈り見学後、国立公園ゲートへ",
        "昼: 森の小道を登りナギ・ゴンパ尼僧院＆バグマティ源流バグドワールへ",
        "午後: シヴァプリ山頂(2,563m)展望後、カトマンズ市内へ下山"
      ],
      ne: [
        "बिहान: बूढानीलकण्ठ मन्दिर दर्शन र शिवपुरी निकुञ्ज प्रवेश",
        "दिउँसो: हरियाली जंगल हुँदै नागी गुम्बा र बाघद्वार पदयात्रा",
        "अपराह्न: शिवपुरी चुचुरो (२,५६३ मि.) अवलोकन गरी काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Trail-gripping hiking shoes & lightweight rain layer", "1.5L reusable water bottle, packed trail lunch & snacks", "Sun hat, insect repellent & trekking poles if preferred", "Passport copy & NPR cash for park entry gate"],
      ja: ["グリップ力のあるハイキング靴＆軽量レインジャケット", "1.5Lの飲料水・行動食・ピクニックランチ", "帽子・虫除けスプレー・必要に応じてストック", "入園手続き用のパスポートコピー＆現金(NPR)"],
      ne: ["जंगल मार्गका लागि बलियो जुत्ता र हल्का रेन ज्याकेट", "१.५ लिटर पानी र यात्राका लागि खाजा", "घाम टोपी, कीरा क्रिम र पदयात्रा स्टिक", "निकुञ्ज प्रवेशका लागि परिचयपत्र र नगद (NPR)"]
    }
  },
  {
    id: "phulchowki-godawari",
    slug: "tour-phulchowki-godawari.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-phulchowki.jpg",
    budgetUsd: 130,
    days: 1,
    elevationM: 2762,
    difficultyKey: "moderate",
    featured: false,
    title: {
      en: "Godawari Botanical Gardens & Phulchowki Peak (2,762m)",
      ja: "ゴダワリ植物園＆盆地最高峰プルチョウキ山(2,762m)",
      ne: "गोदावरी वनस्पति उद्यान र फूलचोकी डाँडा (२,७६२ मि.)"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Godawari, Southern Lalitpur",
      ja: "ゴダワリ・ラリトプル南部",
      ne: "गोदावरी, दक्षिणी ललितपुर"
    },
    bestTime: {
      en: "Feb–May & Oct–Dec (Orchids & Birds)",
      ja: "2月〜5月・10月〜12月（花と野鳥）",
      ne: "फागुन–जेठ र असोज–पुस (फूल र चराचुरुङ्गी)"
    },
    summary: {
      en: "Stand atop the highest hill encircling Kathmandu Valley—walking past Godawari's Himalayan orchid conservatories through bird-rich oak forests up to Phulchowki Mai shrine and panoramic mountain views.",
      ja: "カトマンズ盆地を囲む最高峰プルチョウキ山へ。ランやシャクナゲが咲くゴダワリ国立植物園から野鳥の楽園を登り、盆地とヒマラヤの大展望に出会います。",
      ne: "काठमाडौं उपत्यकाकै अग्लो डाँडा फूलचोकी (२,७६२ मि.)। गोदावरी वनस्पति उद्यान, सुनगाभा, लालीगुराँस र चराचुरुङ्गी अवलोकन गर्दै शिखर यात्रा।"
    },
    highlights: {
      en: ["Highest rim peak of Kathmandu (2,762m)", "Godawari Royal Botanical Gardens", "250+ Himalayan bird species habitat", "Spring wild orchids & rhododendrons"],
      ja: ["カトマンズ盆地最高峰(2,762m)登頂", "ゴダワリ国立植物園のラン温室", "250種以上の野鳥が生息するバードウォッチング聖地", "春の野生ランとシャクナゲ群生"],
      ne: ["उपत्यकाको सर्वोच्च डाँडा (२,७६२ मि.)", "गोदावरी राष्ट्रिय वनस्पति उद्यान", "२५०+ प्रजातिका चराचुरुङ्गी बासस्थान", "वसन्त ऋतुमा लालीगुराँस र सुनगाभा"]
    },
    itinerary: {
      en: [
        "Morning: Stroll Godawari Botanical Gardens orchid house & fern terraces",
        "Midday: Forest trail climb through bird habitats to Phulchowki Mai summit shrine (2,762m)",
        "Afternoon: Picnic ridge views stretching from Annapurna to Everest & drive back via Patan"
      ],
      ja: [
        "午前: ゴダワリ植物園のラン温室とシダの庭園を散策",
        "昼: 野鳥のさえずりを聞きながらプルチョウキ・マイ山頂(2,762m)へ登頂",
        "午後: アンナプルナからエベレストまで望む尾根で休憩後、パタン経由で帰着"
      ],
      ne: [
        "बिहान: गोदावरी वनस्पति उद्यान र अर्किड गार्डेन अवलोकन",
        "दिउँसो: चराचुरुङ्गी र जंगल मार्ग हुँदै फूलचोकी माई शिखर (२,७६२ मि.) आरोहण",
        "अपराह्न: अन्नपूर्णदेखि सगरमाथासम्मको दृश्य हेर्दै पाटन हुँदै फिर्ती"
      ]
    },
    inclusions: {
      en: ["Sturdy hiking shoes & warm windbreaker for breezy 2,762m summit", "Binoculars for Himalayan birdwatching & camera", "Packed lunch, drinking water & sunscreen", "Garden entry cash (NPR) & personal insurance"],
      ja: ["山頂の風に備えた防風ジャケット＆トレッキングシューズ", "バードウォッチング用双眼鏡＆カメラ", "昼食用お弁当・飲料水・日焼け止め", "植物園入園料用現金(NPR)＆旅行保険"],
      ne: ["शिखरको चिसो हावाका लागि ज्याकेट र बलियो जुत्ता", "चरा अवलोकनका लागि बाइनोकुलर र क्यामेरा", "दिउँसोको खाजा, पानी र सनस्क्रिन", "उद्यान प्रवेश शुल्क (NPR) र व्यक्तिगत बीमा"]
    }
  },
  {
    id: "lumbini-maya-devi",
    slug: "tour-lumbini-maya-devi.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-lumbini.jpg",
    budgetUsd: 420,
    days: 3,
    elevationM: 150,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Lumbini Sacred Birthplace of Buddha & Peace Gardens",
      ja: "仏陀生誕の聖地ルンビニ＆世界平和庭園",
      ne: "भगवान बुद्धको जन्मस्थल लुम्बिनी र शान्ति बगैंचा"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Rupandehi District, Lumbini",
      ja: "ルパンデヒ郡・ルンビニ",
      ne: "रुपन्देही जिल्ला, लुम्बिनी प्रदेश"
    },
    bestTime: {
      en: "Oct–Apr (Pleasant Terai Weather)",
      ja: "10月〜4月（過ごしやすい乾季）",
      ne: "असोज–वैशाख (शीतल र रमाइलो मौसम)"
    },
    summary: {
      en: "Walk through one of humanity's most serene UNESCO World Heritage sanctuaries—visiting Maya Devi Temple, Emperor Ashoka's 249 BCE Pillar, Pushkarini Sacred Pond, and international monasteries by electric rickshaw or bicycle.",
      ja: "ユネスコ世界遺産・お釈迦様ご生誕の地ルンビニへ。マヤデヴィ寺院、紀元前249年のアショーカ王石柱、世界各国の仏教寺院群を静かに巡ります。",
      ne: "युनेस्को विश्व सम्पदा लुम्बिनीमा मायादेवी मन्दिर, ई.पू. २४९ को अशोक स्तम्भ, पवित्र पुष्करिणी पोखरी र अन्तर्राष्ट्रिय विहारहरूको शान्त आध्यात्मिक भ्रमण।"
    },
    highlights: {
      en: ["Maya Devi Temple & Marker Stone", "Ashoka Pillar (249 BCE)", "World Peace Pagoda & Monastic Zone", "Tilaurakot (Ancient Kapilvastu) option"],
      ja: ["マヤデヴィ寺院＆生誕の標石", "紀元前249年アショーカ王の石柱", "日本山妙法寺平和パゴダ＆国際寺院群", "古代カピラヴァストゥ(ティラウラコット)訪問可"],
      ne: ["मायादेवी मन्दिर र बुद्ध जन्म चिह्न", "अशोक स्तम्भ (ई.पू. २४९)", "विश्व शान्ति स्तूप र अन्तर्राष्ट्रिय विहार क्षेत्र", "प्राचीन कपिलवस्तु तिलौराकोट विकल्प"]
    },
    itinerary: {
      en: [
        "Day 1: Short flight to Bhairahawa (Gautam Buddha Airport), check-in & evening Peace Flame walk",
        "Day 2: Sunrise meditation at Maya Devi Temple, Ashoka Pillar, Puskarini Pond & International Monastic Zone",
        "Day 3: Optional excursion to Tilaurakot palace ruins & return flight to Kathmandu"
      ],
      ja: [
        "1日目: バイラワ空港へ空路移動、ホテルチェックイン＆夕暮れの平和の灯火散策",
        "2日目: 早朝マヤデヴィ寺院での瞑想、アショーカ王石柱＆各国仏教寺院めぐり",
        "3日目: ティラウラコット遺跡見学後、カトマンズへ空路帰還"
      ],
      ne: [
        "दिन १: भैरहवा (गौतम बुद्ध विमानस्थल) उडान र साँझ अखण्ड शान्ति दीप दर्शन",
        "दिन २: बिहानी मायादेवी मन्दिर ध्यान, अशोक स्तम्भ र अन्तर्राष्ट्रिय विहार अवलोकन",
        "दिन ३: प्राचीन तिलौराकोट भ्रमणपछि काठमाडौं फिर्ती उडान"
      ]
    },
    inclusions: {
      en: ["Lightweight modest cotton clothing & slip-on shoes for temple entry", "Sunscreen, wide-brim sun hat & reusable water bottle", "Nepal tourist visa, travel insurance & domestic flight booking if self-booked", "Small NPR cash for electric tuk-tuk / bicycle rental inside Sacred Garden"],
      ja: ["寺院参拝用の脱ぎ履きしやすい靴と涼しい綿の長袖・長ズボン", "日焼け止め・つば広帽子・マイボトル", "ネパールビザ・旅行保険・（別途手配時の国内線）", "聖域内のトゥクトゥクやレンタサイクル用の現金(NPR)"],
      ne: ["मन्दिर प्रवेशमा सजिलो हुने चप्पल/जुत्ता र शालीन सूती पहिरन", "सनस्क्रिन, घाम टोपी र पिउने पानीको बोतल", "नेपाल भिसा, यात्रा बीमा र व्यक्तिगत कागजात", "पवित्र उद्यानभित्र साइकल वा इ–रिक्साका लागि नगद (NPR)"]
    }
  },
  {
    id: "janakpur-koshi-tappu",
    slug: "tour-janakpur-koshi-tappu.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-janakpur.jpg",
    budgetUsd: 490,
    days: 4,
    elevationM: 80,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Janakpur Janaki Temple & Koshi Tappu Bird Reserve",
      ja: "ジャナクプル・ジャナキ寺院＆コシ・タップ鳥類保護区",
      ne: "जनकपुर जानकी मन्दिर र कोशी टप्पु वन्यजन्तु आरक्ष"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Mithila & Sunsari, Eastern Terai",
      ja: "ミティラ＆スンサリ・東部タライ平原",
      ne: "मिथिला र सुनसरी, पूर्वी तराई"
    },
    bestTime: {
      en: "Nov–Mar (Migratory Birds & Festivals)",
      ja: "11月〜3月（渡り鳥＆温暖な季節）",
      ne: "मंसिर–फागुन (पाहुना चरा र शीतल मौसम)"
    },
    summary: {
      en: "Pair the dazzling white marble-and-dome Janaki Mandir and vibrant Mithila folk paintings of Janakpur with peaceful dawn river-rafting and rare Arna wild water buffalo sightings in Koshi Tappu.",
      ja: "白亜の宮殿建築ジャナキ寺院と鮮やかなミティラ絵画の都ジャナクプルから、400種以上の野鳥と野生水牛アルナが暮らすコシ・タップ湿原保護区へ。",
      ne: "भव्य संगमरमर कलाको जानकी मन्दिर र मिथिला चित्रकलाको राजधानी जनकपुरसँगै ४००+ चराचुरुङ्गी र अर्ना पाइने कोशी टप्पु सिमसार आरक्षको यात्रा।"
    },
    highlights: {
      en: ["Janaki Mandir marble architecture", "Mithila women's folk-art cooperative", "Koshi Tappu 450+ bird species & Arna buffalo", "Sunset boat ride along Sapta Koshi"],
      ja: ["白亜のジャナキ寺院建築群", "ミティラ女性アート工房訪問", "コシ・タップの450種以上の野鳥＆野生水牛アルナ", "サプタ・コシ川のサンセット・ボート"],
      ne: ["जानकी मन्दिरको अनुपम वास्तुकला", "मिथिला महिला लोककला सहकारी अवलोकन", "कोशी टप्पुमा ४५०+ चरा र दुर्लभ अर्ना", "सप्तकोशी नदीमा सूर्यास्त डुङ्गा सयर"]
    },
    itinerary: {
      en: [
        "Day 1: Fly Kathmandu to Janakpur, explore Janaki Mandir, Ganga Sagar pond & evening Ganga Aarati",
        "Day 2: Visit Mithila Art Center in Kuwa village, drive east to Koshi Tappu Wildlife Camp",
        "Day 3: Dawn Koshi River raft float for Gangetic dolphins, birdwatching & Arna safari walk",
        "Day 4: Morning wetland bird walk & return flight from Biratnagar to Kathmandu"
      ],
      ja: [
        "1日目: カトマンズからジャナクプルへ空路、ジャナキ寺院＆夕刻のガンガー・アラティ",
        "2日目: クワ村のミティラ絵画工房見学後、コシ・タップ保護区のエコキャンプへ",
        "3日目: 早朝コシ川ボートでカワイルカ・水鳥観察＆野生水牛サファリ",
        "4日目: 朝の湿地バードウォッチング後、ビラトナガル空港からカトマンズ帰還"
      ],
      ne: [
        "दिन १: काठमाडौं–जनकपुर उडान, जानकी मन्दिर दर्शन र गंगासागर साँझको आरती",
        "दिन २: कुवा गाउँको मिथिला कला केन्द्र भ्रमण गरी कोशी टप्पु शिविर प्रस्थान",
        "दिन ३: बिहानी सप्तकोशी डुङ्गा सयरमा डल्फिन, चरा र अर्ना अवलोकन",
        "दिन ४: बिहानी सिमसार पदयात्रा र विराटनगर हुँदै काठमाडौं फिर्ती उडान"
      ]
    },
    inclusions: {
      en: ["Light cotton clothing, long sleeves for morning mist & comfortable walking shoes", "Binoculars, camera zoom lens & insect repellent for wetland reserve", "Nepal visa, personal travel insurance & domestic airport ID", "NPR cash for Mithila paintings & local crafts"],
      ja: ["朝霧に備えた薄手の長袖・通気性の良い綿衣類・歩きやすい靴", "湿原観察用の双眼鏡・望遠カメラ・虫除けスプレー", "ネパールビザ・旅行保険・国内線搭乗用身分証", "ミティラ絵画など工芸品購入用の現金(NPR)"],
      ne: ["हल्का सूती कपडा, बिहानी कुहिरोका लागि लामो बाहुला र सहज जुत्ता", "दुरबिन, जुम क्यामेरा र कीरा भगाउने क्रिम", "नेपाल भिसा, यात्रा बीमा र आन्तरिक उडानको परिचयपत्र", "मिथिला चित्रकला र हस्तकलाका लागि नगद (NPR)"]
    }
  },
  {
    id: "ilam-kanyam-tea",
    slug: "tour-ilam-kanyam-tea.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-ilam.jpg",
    budgetUsd: 460,
    days: 4,
    elevationM: 2328,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Ilam Emerald Tea Estates, Kanyam & Shree Antu Sunrise",
      ja: "イラム茶畑＆カニヤム・シュリーアントゥご来光",
      ne: "इलाम कन्याम चिया बगान र श्रीअन्तु सूर्योदय यात्रा"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Kanyam & Shree Antu, Ilam",
      ja: "カニヤム＆シュリーアントゥ・イラム郡",
      ne: "कन्याम र श्रीअन्तु, इलाम (कोशी प्रदेश)"
    },
    bestTime: {
      en: "Oct–May (Tea Harvest & Sunrise)",
      ja: "10月〜5月（茶摘み＆初日の出展望）",
      ne: "असोज–जेठ (हरियो चिया र स्पष्ट सूर्योदय)"
    },
    summary: {
      en: "Breathe cool mountain air among rolling emerald tea terraces of eastern Nepal—sampling first-flush orthodox Himalayan teas in Kanyam, riding ridge trails, and watching Nepal's earliest sunrise above Kanchenjunga from Shree Antu.",
      ja: "ネパール東部イラムの緑鮮やかな段々茶畑へ。カニヤムで香り高いヒマラヤ紅茶を試飲し、シュリーアントゥの丘からカンチェンジュンガを照らすネパール最速のご来光を仰ぎます。",
      ne: "नेपालको पूर्वी पहाड इलामका हरिया चिया बगान—कन्याममा अर्गानिक हिमाली चिया चाख्दै श्रीअन्तु डाँडाबाट कञ्चनजङ्घाको काखमा देशकै पहिलो सूर्योदय दर्शन।"
    },
    highlights: {
      en: ["Rolling green tea estates of Kanyam", "Shree Antu sunrise facing Kanchenjunga", "1863 Ilam Tea Factory heritage tasting", "Mai Pokhari sacred alpine wetland"],
      ja: ["カニヤムの絵のように美しい茶畑丘陵", "カンチェンジュンガを望むシュリーアントゥのご来光", "1863年創業のイラム製茶工場での試飲", "聖なる高山湿地マイポカリ散策"],
      ne: ["कन्यामका मनमोहक हरिया चिया बगान", "कञ्चनजङ्घा देखिने श्रीअन्तु सूर्योदय", "वि.सं. १९२० को ऐतिहासिक इलाम चिया कारखाना", "पवित्र माइपोखरी सिमसार भ्रमण"]
    },
    itinerary: {
      en: [
        "Day 1: Fly Kathmandu to Bhadrapur, scenic hill climb past Charali to Kanyam Tea Gardens",
        "Day 2: Tea estate walk, orthodox tea tasting & afternoon transfer to Shree Antu homestay",
        "Day 3: Pre-dawn Shree Antu Tower sunrise over Kanchenjunga & excursion to Mai Pokhari",
        "Day 4: Descend through Ilam Bazaar for local cheese & tea gifts, fly Bhadrapur–Kathmandu"
      ],
      ja: [
        "1日目: バドラプルへ空路、丘を登ってカニヤム茶畑エリアへ",
        "2日目: 茶畑散策とファーストフラッシュ試飲後、シュリーアントゥのホームステイへ",
        "3日目: 早朝シュリーアントゥ展望台からカンチェンジュンガのご来光＆マイポカリ湖へ",
        "4日目: イラム・バザールで特産紅茶とチーズを購入し、バドラプルからカトマンズ帰還"
      ],
      ne: [
        "दिन १: भद्रपुर उडान गरी चारआली हुँदै कन्याम चिया बगान प्रवेश",
        "दिन २: चिया बगान पदयात्रा, चिया स्वाद परीक्षण र श्रीअन्तु होमस्टे बसाइ",
        "दिन ३: श्रीअन्तु टावरबाट कञ्चनजङ्घा सूर्योदय दर्शन र माइपोखरी भ्रमण",
        "दिन ४: इलाम बजारमा छुर्पी र चिया किनमेल गरी भद्रपुरबाट काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Warm fleece/sweater for cool mornings at Shree Antu (2,328m)", "Comfortable non-slip walking shoes for misty tea trails", "Camera, sunscreen & personal travel insurance", "NPR cash for orthodox Ilam teas, lollipops & churpi cheese gifts"],
      ja: ["朝晩冷え込むシュリーアントゥ(2,328m)用のフリース・上着", "霧に濡れた茶畑の小道でも滑りにくい歩きやすい靴", "カメラ・日焼け止め・旅行保険", "イラム紅茶や名産チーズ購入用の現金(NPR)"],
      ne: ["श्रीअन्तु (२,३२८ मि.) को बिहानी चिसोका लागि न्यानो ज्याकेट/स्वेटर", "कुहिरो र चिया बगानका बाटामा चिप्लिन नदिने जुत्ता", "क्यामेरा, सनस्क्रिन र व्यक्तिगत यात्रा बीमा", "इलामको अर्गानिक चिया, ललिपप र छुर्पीका लागि नगद (NPR)"]
    }
  },
  {
    id: "kopan-monastery",
    slug: "tour-kopan-monastery.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-kopan.jpg",
    budgetUsd: 95,
    days: 1,
    elevationM: 1450,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Kopan Monastery Hilltop & Meditation Retreat",
      ja: "コパン僧院の丘＆静寂メディテーション体験",
      ne: "कोपान गुम्बा डाँडा र शान्ति ध्यान भ्रमण"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Kopan Hill, North of Boudha",
      ja: "コパンの丘（ボダナート北部）",
      ne: "कोपान डाँडा, बौद्ध उत्तर"
    },
    bestTime: {
      en: "Year-round (Morning Peace)",
      ja: "通年（朝の静寂が格別）",
      ne: "वर्षैभरि (बिहानी शान्ति उत्कृष्ट)"
    },
    summary: {
      en: "Ascend peaceful pine-shaded terraces north of Boudhanath to Kopan Monastery—known worldwide for Buddhist philosophy courses, manicured prayer gardens, giant stupas, and panoramic valley sunsets.",
      ja: "ボダナート北方の松林の丘に建つチベット仏教ゲルク派の僧院。整えられた庭園、大きな仏塔、法話と瞑想文化に包まれた静かな時間を過ごせます。",
      ne: "बौद्धनाथ उत्तरको शान्त डाँडामा अवस्थित विश्वप्रसिद्ध कोपान गुम्बा—सुन्दर बगैंचा, ध्यान कक्षा र उपत्यकाको मनोरम दृश्यका लागि चर्चित।"
    },
    highlights: {
      en: ["Kopan main Dharma hall & stupas", "Lush monastery prayer gardens", "Valley rim sunset panorama", "Walk down to Boudhanath Stupa"],
      ja: ["本堂ダルマホール＆黄金の仏塔", "美しい瞑想庭園とタルチョ", "カトマンズ盆地を見渡す夕景", "ボダナートまでの散策路"],
      ne: ["मुख्य धर्मशाला र विशाल स्तूप", "सुन्दर ध्यान बगैंचा र लुङ्दार", "उपत्यकाको मनमोहक सूर्यास्त दृश्य", "बौद्धनाथसम्मको शान्त पैदल मार्ग"]
    },
    itinerary: {
      en: [
        "Morning: Arrive at Kopan Hill, stroll tranquil prayer gardens & admire stupas",
        "Midday: Attend open Buddhist philosophy introduction & enjoy peaceful garden tea",
        "Afternoon: Descend scenic back-lanes straight to Boudhanath Stupa"
      ],
      ja: [
        "午前: コパンの丘へ到着、瞑想庭園と色鮮やかな仏塔群を散策",
        "昼: 仏教哲学の公開講話見学後、庭園カフェで静かなティータイム",
        "午後: 丘の散策路を下ってボダナート大仏塔へ"
      ],
      ne: [
        "बिहान: कोपान डाँडा आगमन, शान्त बगैंचा र स्तूप परिसर अवलोकन",
        "दिउँसो: बौद्ध दर्शन परिचय श्रवण र बगैंचामा चिया विश्राम",
        "अपराह्न: हरियाली बाटो हुँदै बौद्धनाथ स्तूपतर्फ फिर्ती"
      ]
    },
    inclusions: {
      en: ["Quiet modest clothing suitable for active monastery grounds", "Slip-on walking shoes for prayer halls & garden paths", "Water bottle, notebook & personal travel insurance", "Small NPR cash for monastery bookstore or cafe"],
      ja: ["僧院の静寂な環境に適した落ち着いた服装", "本堂参拝に便利な脱ぎ履きしやすい靴", "飲料水・メモ帳・旅行保険", "僧院書店やカフェ用の少額現金(NPR)"],
      ne: ["गुम्बाको शान्त वातावरण सुहाउँदो शालीन पहिरन", "मन्दिर प्रवेशमा सहज जुत्ता", "पानी बोतल, नोटबुक र व्यक्तिगत बीमा", "गुम्बा पुस्तक पसल वा क्याफेका लागि नगद (NPR)"]
    }
  },
  {
    id: "dakshinkali-pharping",
    slug: "tour-dakshinkali-pharping.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-pharping.jpg",
    budgetUsd: 115,
    days: 1,
    elevationM: 1580,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Pharping Asura Cave & Dakshinkali Valley",
      ja: "パルピン・アスラ洞窟＆ダクシンカリ聖地巡礼",
      ne: "फर्पिङ असुर गुफा र दक्षिणकाली उपत्यका यात्रा"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Pharping & Dakshinkali (South Valley)",
      ja: "パルピン＆ダクシンカリ（盆地南部）",
      ne: "फर्पिङ र दक्षिणकाली (दक्षिणी उपत्यका)"
    },
    bestTime: {
      en: "Year-round (Calm Weekday Mornings)",
      ja: "通年（静かな平日の午前がおすすめ）",
      ne: "वर्षैभरि (शान्त बिहानी समय उपयुक्त)"
    },
    summary: {
      en: "Journey to the southern rim of Kathmandu Valley where Guru Padmasambhava meditated in Asura Cave—surrounded by fluttering prayer flags, hillside monasteries, and the forested Dakshinkali valley.",
      ja: "グル・リンポチェ（パドマサンバヴァ）が瞑想した神聖なアスラ洞窟と、色とりどりのタルチョがはためくパルピンの僧院群、森に囲まれたダクシンカリを訪ねます。",
      ne: "गुरु पद्मसम्भवले तपस्या गरेको पवित्र असुर गुफा, फर्पिङका गुम्बाहरू, लुङ्दार सजिएका डाँडा र हरियाली दक्षिणकाली उपत्यकाको आध्यात्मिक भ्रमण।"
    },
    highlights: {
      en: ["Sacred Asura & Yanglesho caves", "Hillside Tibetan monasteries", "Forested Dakshinkali valley shrine", "Taudaha myth-steeped glacial lake"],
      ja: ["聖なるアスラ洞窟＆ヤングレショ洞窟", "丘に連なるチベット僧院群", "森に抱かれたダクシンカリ寺院", "伝説の残るタウダハ湖立ち寄り"],
      ne: ["पवित्र असुर र याङ्लेसो गुफा", "फर्पिङका सुन्दर बौद्ध गुम्बाहरू", "दक्षिणकाली उपत्यका मन्दिर परिसर", "ऐतिहासिक टौदह ताल अवलोकन"]
    },
    itinerary: {
      en: [
        "Morning: Stop at tranquil Taudaha Lake & ascend Pharping monastery lanes to Asura Cave",
        "Midday: Explore Rigzin Phodrang monastery courtyard & panoramic southern valley ridge",
        "Afternoon: Walk through pine woods to Dakshinkali valley & return via Chobhar"
      ],
      ja: [
        "午前: タウダハ湖に立ち寄り、パルピンの僧院群と聖なるアスラ洞窟へ",
        "昼: 高台の僧院中庭から南部盆地のパノラマ鑑賞とローカルランチ",
        "午後: 森の小道を歩いてダクシンカリ渓谷を見学後、チョバール経由で帰着"
      ],
      ne: [
        "बिहान: टौदह ताल अवलोकन गरी फर्पिङ गुम्बा र पवित्र असुर गुफा प्रवेश",
        "दिउँसो: डाँडाबाट उपत्यका दृश्य र स्थानीय खाजा अनुभव",
        "अपराह्न: हरियाली वन हुँदै दक्षिणकाली दर्शन र चोभार मार्गबाट फिर्ती"
      ]
    },
    inclusions: {
      en: ["Comfortable shoes for steep stone monastery steps", "Modest temple clothing & light fleece for shaded caves", "Drinking water, camera & personal travel insurance", "NPR cash for monastery butter lamps or local tea"],
      ja: ["寺院の石段を歩きやすい運動靴", "洞窟・寺院用の控えめな服装＆薄手の羽織もの", "飲料水・カメラ・旅行保険", "灯明お供えやカフェ用の現金(NPR)"],
      ne: ["गुम्बाका सिँढी हिँड्न मिल्ने सहज जुत्ता", "मन्दिर/गुफाका लागि शालीन पहिरन र हल्का ज्याकेट", "पानी, क्यामेरा र व्यक्तिगत बीमा", "दियो र चियाका लागि नगद (NPR)"]
    }
  },
  {
    id: "khokana-bungamati",
    slug: "tour-khokana-bungamati.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-khokana.jpg",
    budgetUsd: 105,
    days: 1,
    elevationM: 1320,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Khokana Mustard-Oil Village & Bungamati",
      ja: "コカナ伝統菜種油の村＆ブンガマティ木彫の里",
      ne: "खोकना तोरीको तेल बस्ती र बुङ्मती काष्ठकला गाउँ"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Khokana & Bungamati, Lalitpur",
      ja: "コカナ＆ブンガマティ・ラリトプル",
      ne: "खोकना र बुङ्मती, ललितपुर"
    },
    bestTime: {
      en: "Year-round (Yellow Mustard Nov–Feb)",
      ja: "通年（11月〜2月は菜の花が満開）",
      ne: "वर्षैभरि (मंसिर–फागुन तोरी फूल मौसम)"
    },
    summary: {
      en: "Step back centuries into two living medieval Newari farming towns south of Patan—famous for wooden beam mustard-oil presses, red-chili garlands on brick balconies, and Rato Machhindranath woodcarving studios.",
      ja: "パタン南部に残る中世の面影そのままのネワール農村へ。伝統的な木製圧搾機の菜種油工房、干し唐辛子が彩る煉瓦の家並み、ブンガマティの木彫工房を歩きます。",
      ne: "पाटन दक्षिणमा अवस्थित मध्यकालीन नेवारी बस्ती खोकना र बुङ्मती—काठको कोलमा पेलेको शुद्ध तोरीको तेल, झ्यालमा सुकाइएका रातो खुर्सानी र काष्ठकला।"
    },
    highlights: {
      en: ["Traditional wooden mustard-oil mill", "Shikali Mai meadow & Rudrayani temple", "Bungamati Rato Machhindranath square", "Master Newari woodcarving workshops"],
      ja: ["伝統木製圧搾の菜種油工房見学", "シカリ・マイ草原＆ルドゥラヤニ寺院", "ブンガマティのラト・マチェンドラナート広場", "熟練職人の伝統木彫ワークショップ"],
      ne: ["परम्परागत काठको तोरी तेल कोल", "सिकाली चौर र रुद्रायणी मन्दिर", "बुङ्मती रातो मच्छिन्द्रनाथ चोक", "प्रसिद्ध नेवारी काष्ठकला कार्यशाला"]
    },
    itinerary: {
      en: [
        "Morning: Walk Khokana's brick lanes, watch wooden mustard-oil pressing & visit Rudrayani Temple",
        "Midday: Countryside footpath across terraced fields to Shikali meadow & Bungamati",
        "Afternoon: Explore Rato Machhindranath courtyard & artisan woodcarving galleries"
      ],
      ja: [
        "午前: コカナの煉瓦路地を散策し、伝統の菜種油圧搾とルドゥラヤニ寺院を見学",
        "昼: 段々畑の田園小道を歩きシカリ草原を経てブンガマティへ",
        "午後: ラト・マチェンドラナート広場＆木彫職人ギャラリー見学"
      ],
      ne: [
        "बिहान: खोकनाको काठको तेल मिल, रुद्रायणी मन्दिर र इँटा गल्ली अवलोकन",
        "दिउँसो: सिकाली चौर र हरियाली खेत हुँदै बुङ्मती पैदल यात्रा",
        "अपराह्न: रातो मच्छिन्द्रनाथ परिसर र काष्ठकला स्टुडियो भ्रमण"
      ]
    },
    inclusions: {
      en: ["Comfortable flat walking shoes for village trails & brick lanes", "Sun hat, sunglasses & drinking water bottle", "Camera & personal travel insurance", "NPR cash for pure Khokana mustard oil or woodcraft souvenirs"],
      ja: ["村の未舗装路や石畳を歩きやすい靴", "帽子・サングラス・飲料水", "カメラ＆旅行保険", "特産菜種油や木彫工芸品購入用の現金(NPR)"],
      ne: ["गाउँको गोरेटो र ढुंगे बाटोमा सहज जुत्ता", "घाम टोपी, चश्मा र पानी बोतल", "क्यामेरा र व्यक्तिगत बीमा", "शुद्ध तोरीको तेल वा काष्ठकलाका लागि नगद (NPR)"]
    }
  },
  {
    id: "chandragiri-hills",
    slug: "tour-chandragiri-hills.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-chandragiri.jpg",
    budgetUsd: 110,
    days: 1,
    elevationM: 2551,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Chandragiri Hills Cable Car & Bhaleshwor Ridge",
      ja: "チャンドラギリ丘ケーブルカー＆バレシュワール絶景",
      ne: "चन्द्रागिरि केबलकार र भालेश्वर हिमाल दृश्य"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Thankot, Southwest Kathmandu",
      ja: "タンコット・カトマンズ南西部",
      ne: "थानकोट, दक्षिण–पश्चिम काठमाडौं"
    },
    bestTime: {
      en: "Oct–Apr (Crisp Himalayan Horizon)",
      ja: "10月〜4月（くっきりとしたヒマラヤ展望）",
      ne: "असोज–वैशाख (सफा हिमाली दृश्य)"
    },
    summary: {
      en: "Glide silently above emerald forests by gondola cable car to 2,551m Chandragiri ridge—standing where King Prithvi Narayan Shah first beheld Kathmandu Valley beneath a sweeping Himalayan wall from Annapurna to Everest.",
      ja: "緑深い森の上をケーブルカーで一気に標高2,551mへ。ネパール統一王プリトビ・ナラヤン・シャハがカトマンズ盆地を望んだ歴史の丘から、アンナプルナ〜エベレストの大パノラマを楽しみます。",
      ne: "थानकोटबाट केबलकारमार्फत २,५५१ मिटर उचाइको चन्द्रागिरि डाँडा—पृथ्वीनारायण शाहको ऐतिहासिक स्थल, भालेश्वर महादेव दर्शन र अन्नपूर्णदेखि सगरमाथासम्मको दृश्य।"
    },
    highlights: {
      en: ["Scenic 2.5km hillside cable car ride", "Bhaleshwor Mahadev stone shrine", "180° Annapurna-to-Everest skyline", "Forest ridge picnic & view tower"],
      ja: ["全長2.5kmの爽快ケーブルカー乗車", "山頂のバレシュワール・マハデヴ寺院", "アンナプルナ〜エベレスト180度大展望", "山頂展望テラスでのゆったり時間"],
      ne: ["२.५ कि.मि. रोमाञ्चक केबलकार यात्रा", "भालेश्वर महादेव मन्दिर दर्शन", "अन्नपूर्णदेखि सगरमाथासम्म हिमदृश्य", "डाँडामा शान्त घुमघाम र फोटो पोइन्ट"]
    },
    itinerary: {
      en: [
        "Morning: Drive to Thankot base station & ascend by cable car through morning clouds",
        "Midday: Visit Bhaleshwor Mahadev Temple, Prithvi Narayan Shah statue & summit ridge walk",
        "Afternoon: Hilltop lunch overlooking the valley before descending to Kathmandu"
      ],
      ja: [
        "午前: タンコット駅へ移動し、ケーブルカーで一気に標高2,551m山頂へ",
        "昼: バレシュワール寺院参拝と展望テラス散策、山頂レストランでランチ",
        "午後: カトマンズ盆地を眺めながら下山し市内帰着"
      ],
      ne: [
        "बिहान: थानकोट बेस स्टेशनबाट केबलकार चढी चन्द्रागिरि शिखर प्रवेश",
        "दिउँसो: भालेश्वर महादेव दर्शन, ऐतिहासिक अवलोकन र डाँडामा खाना",
        "अपराह्न: उपत्यकाको दृश्य नियाल्दै केबलकारबाट काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Warm fleece or windbreaker (summit ridge is 8–10°C cooler than city)", "Sunglasses, sunscreen & camera for Himalayan photography", "Comfortable walking shoes & personal travel insurance", "NPR cash or card for cable car ticket & summit snacks"],
      ja: ["市街地より8〜10℃涼しい山頂に備えたフリース・防風ジャケット", "サングラス・日焼け止め・カメラ", "歩きやすい靴＆旅行保険", "ケーブルカー乗車券や飲食用の現金(NPR)/カード"],
      ne: ["डाँडामा शहरभन्दा चिसो हुने भएकाले न्यानो ज्याकेट/स्वेटर", "चश्मा, सनस्क्रिन र क्यामेरा", "सहज जुत्ता र व्यक्तिगत बीमा", "केबलकार टिकट र खाजाका लागि नगद (NPR)"]
    }
  },
  {
    id: "shankhu-bajrayogini",
    slug: "tour-shankhu-bajrayogini.html",
    section: "inside-kathmandu",
    range: "kathmandu",
    image: "assets/images/ktm-shankhu.jpg",
    budgetUsd: 115,
    days: 1,
    elevationM: 1620,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Sankhu Ancient Town & Bajrayogini Temple",
      ja: "古都サンクー＆森の聖地バジュラヨギニ寺院",
      ne: "साँखु प्राचीन नगरी र बज्रयोगिनी मन्दिर दर्शन"
    },
    rangeLabel: {
      en: "Inside Kathmandu Valley",
      ja: "カトマンズ盆地内",
      ne: "काठमाडौं उपत्यका भित्र"
    },
    location: {
      en: "Sankhu, Northeast Kathmandu Valley",
      ja: "サンクー・カトマンズ北東部",
      ne: "साँखु, उत्तर–पूर्वी काठमाडौं"
    },
    bestTime: {
      en: "Year-round (Clear Oct–Apr)",
      ja: "通年（10月〜4月が快晴）",
      ne: "वर्षैभरि (असोज–वैशाख उत्कृष्ट)"
    },
    summary: {
      en: "Explore Sankhu—a 3,000-year-old Lichhavi trading gateway along the historic Kathmandu-to-Tibet route—climbing stone forest steps to the pagoda temple of Bajrayogini surrounded by monkeys and sacred streams.",
      ja: "かつてチベット交易の要衝として栄えた古代都市サンクーへ。伝統的な煉瓦門を抜け、森の中の石段を登って16世紀のバジュラヨギニ寺院を訪ねます。",
      ne: "तिब्बत व्यापारको प्राचीन मार्गमा रहेको ऐतिहासिक साँखु शहर—लिच्छविकालीन ढोका, शालीनदी र हरियाली वनभित्रको पावन बज्रयोगिनी मन्दिर भ्रमण।"
    },
    highlights: {
      en: ["Lichhavi-era Sankhu town gates", "16th-century Bajrayogini pagoda", "Sacred Salinadi riverbank shrines", "Peaceful stone-step forest climb"],
      ja: ["リッチャヴィ朝ゆかりのサンクー旧市街門", "16世紀のバジュラヨギニ木造多層寺院", "聖なるサリナディ川岸の祠", "森林浴が心地よい石段参道"],
      ne: ["लिच्छविकालीन साँखु प्रवेशद्वार र मल्ल कला", "१६औं शताब्दीको बज्रयोगिनी मन्दिर", "पवित्र शालीनदी किनार क्षेत्र", "शान्त जंगलका ढुंगे सिँढी पदयात्रा"]
    },
    itinerary: {
      en: [
        "Morning: Walk through Sankhu's four historic Newari town gates & Salinadi riverbank",
        "Midday: Ascend shaded stone steps to Bajrayogini Temple complex & forest meditation caves",
        "Afternoon: Local Newari tea break in Sankhu bazaar & return via Boudha"
      ],
      ja: [
        "午前: サンクーの古い街門とサリナディ川岸を散策",
        "昼: 森の石段を登りバジュラヨギニ寺院と古代修行洞窟を見学",
        "午後: サンクー旧市街で伝統ティータイムの後、ボダ経由で帰着"
      ],
      ne: [
        "बिहान: साँखुका ऐतिहासिक ढोका र शालीनदी परिसर अवलोकन",
        "दिउँसो: हरियाली जंगलका सिँढी चढ्दै बज्रयोगिनी मन्दिर र गुफा दर्शन",
        "अपराह्न: साँखु बजारमा स्थानीय खाजा र बौद्ध हुँदै काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Grippy walking shoes for mossy stone temple staircases", "Modest attire & light layer for shaded pine forest", "Drinking water, camera & travel insurance", "Small NPR cash for local bazaar snacks"],
      ja: ["石段参道を歩きやすい滑りにくい靴", "寺院に相応しい服装＆森用の羽織もの", "飲料水・カメラ・旅行保険", "旧市街での軽食用現金(NPR)"],
      ne: ["ढुंगे सिँढीमा चिप्लिन नदिने बलियो जुत्ता", "मन्दिर सुहाउँदो शालीन पहिरन र हल्का ज्याकेट", "पानी, क्यामेरा र व्यक्तिगत बीमा", "स्थानीय बजार खाजाका लागि नगद (NPR)"]
    }
  },
  {
    id: "bardia-wildlife",
    slug: "tour-bardia-wildlife.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-bardia.jpg",
    budgetUsd: 740,
    days: 5,
    elevationM: 180,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Bardia National Park Wild Tiger & Karnali Safari",
      ja: "バルディア国立公園 野生ベンガルトラ＆カルナリ川サファリ",
      ne: "बर्दिया राष्ट्रिय निकुञ्ज पाटेबाघ र कर्णाली सफारी"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Thakurdwara, Bardiya (Far-West)",
      ja: "タクルドワラ・バルディア（ネパール西部）",
      ne: "ठाकुरद्वारा, बर्दिया (लुम्बिनी प्रदेश)"
    },
    bestTime: {
      en: "Nov–May (Prime Tiger Tracking)",
      ja: "11月〜5月（トラ観察ベストシーズン）",
      ne: "मंसिर–जेठ (बाघ अवलोकन उत्कृष्ट)"
    },
    summary: {
      en: "Venture to Nepal's wildest, least-crowded lowland sanctuary along the Karnali River—renowned among wildlife photographers as the finest place in Asia to track wild Royal Bengal tigers, wild elephants, and river dolphins on foot or by jeep.",
      ja: "観光客の少ないネパール最大の野生の聖域バルディアへ。カルナリ川流域に広がる手つかずの草原で、野生のベンガルトラ、アジアゾウ、カワイルカを追う本格エコサファリ。",
      ne: "भीडभाडबाट टाढा कर्णाली किनारको नेपालकै विशाल संरक्षित क्षेत्र बर्दिया—जंगल पैदल र जिप सफारीमार्फत पाटेबाघ, जंगली हात्ती र डल्फिन अवलोकन।"
    },
    highlights: {
      en: ["Wild Royal Bengal tiger habitat", "Guided walking & 4x4 jeep safaris", "Karnali River float for dolphins", "Authentic Tharu homestay culture"],
      ja: ["野生ベンガルトラ生息密度トップクラス", "ガイド同行ウォーク＆4WDジープサファリ", "カルナリ川でのカワイルカ観察ボート", "素朴で温かいタルー族文化体験"],
      ne: ["पाटेबाघ अवलोकनका लागि विश्वप्रसिद्ध", "पैदल तथा 4x4 जिप जंगल सफारी", "कर्णाली नदीमा डल्फिन अवलोकन", "थारू समुदायको मौलिक आतिथ्य"]
    },
    itinerary: {
      en: [
        "Day 1: Fly Kathmandu to Nepalgunj, transfer to Thakurdwara eco-lodge & Tharu village sunset",
        "Day 2: Full-day guided jungle walk along Geruwa River channels tracking rhinos & tigers",
        "Day 3: Open 4x4 jeep safari deep into Bardia sal forest & grassland watchtowers",
        "Day 4–5: Karnali River rafting float for Gangetic dolphins & fly Nepalgunj–Kathmandu"
      ],
      ja: [
        "1日目: ネパールガンジへ空路、タクルドワラのエコロッジへ移動しタルー村散策",
        "2日目: ゲルワ川沿いを専門ガイドと歩く本格ジャングル・ウォーキングサファリ",
        "3日目: 4WDジープで草原と森の奥地へ進入、野生動物観察",
        "4〜5日目: カルナリ川でのカワイルカ観察ボート後、ネパールガンジ経由カトマンズ帰還"
      ],
      ne: [
        "दिन १: नेपालगञ्ज उडान, ठाकुरद्वारा इको–लज प्रवेश र थारू गाउँ भ्रमण",
        "दिन २: गेरुवा नदी किनार हुँदै पैदल जंगल सफारी र बाघ–गैंडा अवलोकन",
        "दिन ३: घना साल वन र घाँसे मैदानमा 4x4 जिप सफारी र मचान निरीक्षण",
        "दिन ४–५: कर्णाली नदीमा डल्फिन अवलोकन गरी नेपालगञ्जबाट काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Earth-toned silent walking clothes & sturdy ankle-support hiking boots", "Binoculars, camera zoom lens & strong insect repellent", "Light fleece for cool river mornings & sun hat for grassland noon", "Nepal visa, travel insurance & domestic Nepalgunj ID"],
      ja: ["野生動物に配慮したアースカラーの服装＆足首を支えるトレッキング靴", "双眼鏡・望遠カメラ・虫除けスプレー", "朝晩用の薄手フリース＆日中の日よけ帽子", "ネパールビザ・旅行保険・国内線搭乗用身分証"],
      ne: ["जंगल सुहाउँदो हल्का खैरो/हरियो कपडा र बलियो बुट", "दुरबिन, जुम क्यामेरा र कीरा भगाउने क्रिम", "बिहानी चिसोका लागि ज्याकेट र घाम टोपी", "नेपाल भिसा, यात्रा बीमा र उडान परिचयपत्र"]
    }
  },
  {
    id: "gorkha-palace",
    slug: "tour-gorkha-palace.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-gorkha.jpg",
    budgetUsd: 340,
    days: 3,
    elevationM: 1400,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Gorkha Durbar Fortress & Manakamana Ridge",
      ja: "ゴルカ王宮要塞＆マナカマナ山頂ロープウェイ",
      ne: "गोरखा दरबार ऐतिहासिक किल्ला र मनकामना दर्शन"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Gorkha & Kurintar, Gandaki",
      ja: "ゴルカ＆クリンタール・ガンダキ州",
      ne: "गोरखा र कुरिनटार, गण्डकी प्रदेश"
    },
    bestTime: {
      en: "Oct–May (Clear Manaslu Horizon)",
      ja: "10月〜5月（マナスル連峰が鮮明）",
      ne: "असोज–जेठ (मनास्लु हिमाल खुल्ला)"
    },
    summary: {
      en: "Walk the birthplace of Nepal's unification—climbing 1,500 stone steps to the 17th-century hilltop Gorkha Durbar overlooking Manaslu and Ganesh Himal, paired with a scenic cable car ride up to Manakamana Temple.",
      ja: "ネパール建国の地ゴルカへ。マナスルとガネーシュヒマールを望む標高1,400mの山頂に建つ17世紀のゴルカ王宮要塞と、巡礼の聖地マナカマナ寺院を巡ります。",
      ne: "नेपाल एकीकरणको उद्गम थलो गोरखा—मनास्लु र गणेश हिमाल अगाडि अवस्थित १७औं शताब्दीको गोरखा दरबार किल्ला र मनकामना केबलकार दर्शन यात्रा।"
    },
    highlights: {
      en: ["17th-century hilltop Gorkha Durbar", "Gorakhnath Cave & Tallo Durbar Museum", "Manakamana hilltop cable car ride", "Sweeping Manaslu & Himalchuli panorama"],
      ja: ["17世紀の山上要塞ゴルカ・ダルバール", "ゴラクナート洞窟＆下宮歴史博物館", "マナカマナ山頂へのケーブルカー", "マナスル＆ヒマルチュリ大展望"],
      ne: ["१७औं शताब्दीको ऐतिहासिक गोरखा दरबार", "गोरखनाथ गुफा र तल्लो दरबार संग्रहालय", "मनकामना केबलकार र मन्दिर दर्शन", "मनास्लु र हिमालचुलीको विशाल दृश्य"]
    },
    itinerary: {
      en: [
        "Day 1: Drive west along Trishuli River, ride Manakamana Cable Car & continue to Gorkha Bazaar",
        "Day 2: Climb stone stairs to Gorkha Durbar, Kalika Mandir, Gorakhnath Cave & Tallo Durbar Museum",
        "Day 3: Sunrise ridge panorama over Manaslu massif & scenic return to Kathmandu or Pokhara"
      ],
      ja: [
        "1日目: トリシュリ川沿いを西へ、マナカマナ・ケーブルカー参拝後ゴルカ市内へ",
        "2日目: 石段を登りゴルカ王宮、カリカ寺院、ゴラクナート洞窟＆博物館見学",
        "3日目: マナスル連峰の朝日鑑賞後、カトマンズまたはポカラへ移動"
      ],
      ne: [
        "दिन १: त्रिशूली किनार हुँदै मनकामना केबलकार दर्शन गरी गोरखा बजार बास",
        "दिन २: ढुंगे सिँढी उक्लिँदै गोरखा दरबार, कालिका मन्दिर, गोरखनाथ गुफा र संग्रहालय",
        "दिन ३: मनास्लु हिमालको सूर्योदय हेरेर काठमाडौं वा पोखरा फिर्ती"
      ]
    },
    inclusions: {
      en: ["Comfortable walking shoes for 1,500+ stone steps up to Gorkha Durbar", "Modest attire for Kalika & Manakamana temple visits", "Light windbreaker, sunglasses & drinking water", "Personal travel insurance & NPR cash for cable car/museum tickets"],
      ja: ["1,500段以上の石段を歩きやすい運動靴", "寺院参拝に適した服装", "防風ジャケット・サングラス・飲料水", "海外旅行保険＆ケーブルカー・博物館用の現金(NPR)"],
      ne: ["गोरखा दरबारका सिँढी हिँड्न मिल्ने सहज जुत्ता", "मन्दिर प्रवेश सुहाउँदो शालीन पहिरन", "हल्का ज्याकेट, चश्मा र पिउने पानी", "व्यक्तिगत बीमा र केबलकार/संग्रहालयका लागि नगद (NPR)"]
    }
  },
  {
    id: "tansen-palpa",
    slug: "tour-tansen-palpa.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-palpa.jpg",
    budgetUsd: 410,
    days: 4,
    elevationM: 1370,
    difficultyKey: "easy",
    featured: false,
    title: {
      en: "Tansen Palpa Hilltop Bazaar & Rani Mahal Palace",
      ja: "古都タンセン（パルパ）＆秘境の白い宮殿ラニ・マハル",
      ne: "पाल्पा तानसेन पहाडी बजार र रानीमहल दरबार"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Tansen & Kali Gandaki, Palpa",
      ja: "タンセン＆カリガンダキ河畔・パルパ",
      ne: "तानसेन र कालीगण्डकी किनार, पाल्पा"
    },
    bestTime: {
      en: "Oct–May (Cool Breeze & Mountain Views)",
      ja: "10月〜5月（爽やかな気候と山岳展望）",
      ne: "असोज–जेठ (शीतल हावा र हिमाली दृश्य)"
    },
    summary: {
      en: "Wander steep Newari cobblestone streets of historic Tansen—famed for handwoven Palpali Dhaka cloth and Karuwa brass pitchers—and hike down to Rani Mahal, the romantic neoclassical palace perched above the Kali Gandaki River.",
      ja: "伝統織物「パルパリ・ダカ」と真鍮細工カルワの古都タンセンを散策し、カリガンダキ川の断崖に佇む「ネパールのタージ・マハル」ラニ・マハル宮殿へ。",
      ne: "पाल्पाली ढाका र करुवाको ऐतिहासिक नगरी तानसेनका ढुंगे गल्ली र श्रीनगर डाँडासँगै कालीगण्डकी किनारको प्रसिद्ध रानीमहल दरबारको मनमोहक यात्रा।"
    },
    highlights: {
      en: ["Rani Mahal ('Taj Mahal of Nepal')", "Srinagar Hill sunrise over Dhaulagiri", "Palpali Dhaka weaving workshops", "Tansen Amar Narayan & Baggi Gate"],
      ja: ["断崖の白亜宮殿ラニ・マハル", "スリナガル丘からのダウラギリ朝日", "伝統織物パルパリ・ダカ工房見学", "タンセン旧市街＆バギ門散策"],
      ne: ["कालीगण्डकी किनारको प्रसिद्ध रानीमहल", "श्रीनगर डाँडाबाट धवलागिरि सूर्योदय", "पाल्पाली ढाका बुनाइ अवलोकन", "अमरनारायण मन्दिर र मूलढोका"]
    },
    itinerary: {
      en: [
        "Day 1: Travel from Pokhara or Lumbini to hilltop Tansen, evening stroll past Amar Narayan & bazaar",
        "Day 2: Sunrise hike to Srinagar Hill (1,550m), visit Palpali Dhaka loom & Karuwa craft workshops",
        "Day 3: Forest trail descent (or 4WD) to riverside Rani Mahal palace on Kali Gandaki gorge",
        "Day 4: Morning coffee in Tansen square & onward journey to Pokhara, Lumbini or Kathmandu"
      ],
      ja: [
        "1日目: ポカラまたはルンビニから丘の古都タンセンへ、旧市街夕暮れ散策",
        "2日目: スリナガル丘(1,550m)での朝日鑑賞＆ダカ織・真鍮工芸工房見学",
        "3日目: 森の小道（または車）でカリガンダキ川沿いのラニ・マハル宮殿へ",
        "4日目: 朝の自由時間後、ポカラ・ルンビニまたはカトマンズへ出発"
      ],
      ne: [
        "दिन १: पोखरा वा लुम्बिनीबाट तानसेन आगमन र साँझ ऐतिहासिक बजार घुमघाम",
        "दिन २: श्रीनगर डाँडा सूर्योदय, पाल्पाली ढाका र करुवा कारखाना अवलोकन",
        "दिन ३: हरियाली बाटो हुँदै कालीगण्डकी किनारको रानीमहल दरबार भ्रमण",
        "दिन ४: बिहानी विश्रामपछि पोखरा, लुम्बिनी वा काठमाडौं प्रस्थान"
      ]
    },
    inclusions: {
      en: ["Sturdy walking shoes for hilly cobblestone lanes & Rani Mahal trail", "Light cardigan or jacket for breezy hilltop evenings", "Camera, sun hat & personal travel insurance", "NPR cash for Palpali Dhaka scarves, Karuwa vessels & Chukauni snacks"],
      ja: ["坂道とラニ・マハルへの小道を歩きやすい靴", "丘の涼しい夜用のカーディガン・ジャケット", "カメラ・帽子・旅行保険", "ダカ織ストールや工芸品用の現金(NPR)"],
      ne: ["उकालो–ओरालो ढुंगे बाटो र रानीमहल पदमार्गका लागि बलियो जुत्ता", "साँझको शीतल हावाका लागि हल्का ज्याकेट", "क्यामेरा, टोपी र व्यक्तिगत यात्रा बीमा", "पाल्पाली ढाका, करुवा र चुकाउनी खाजाका लागि नगद (NPR)"]
    }
  },
  {
    id: "kalinchowk-kuri",
    slug: "tour-kalinchowk-kuri.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-kalinchowk.jpg",
    budgetUsd: 260,
    days: 3,
    elevationM: 3842,
    difficultyKey: "moderate",
    featured: false,
    title: {
      en: "Kalinchowk Bhagwati Shrine (3,842m) & Kuri Ridge",
      ja: "カリンチョウク女神聖地(3,842m)＆クリ高原",
      ne: "कालिञ्चोक भगवती (३,८४२ मि.) र कुरी हिमाली उपत्यका"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Kuri Village, Dolakha District",
      ja: "クリ村・ドラカ郡（カトマンズ東部）",
      ne: "कुरी बजार, दोलखा जिल्ला"
    },
    bestTime: {
      en: "Oct–May (Snow Dec–Feb)",
      ja: "10月〜5月（12〜2月は雪景色）",
      ne: "असोज–जेठ (पुस–माघ हिउँ खेल)"
    },
    summary: {
      en: "Journey east into Dolakha's alpine meadow of Kuri Village (3,440m), riding the mountain cable car or hiking steep ridge stairs up to 3,842m Kalinchowk Bhagwati Temple beneath towering Gaurishankar and Langtang peaks.",
      ja: "カトマンズから東へ、ドラカ郡の高原クリ村(3,440m)へ。ガウリシャンカール連峰を目の前に望む標高3,842mのカリンチョウク寺院へ登り、冬には白銀の雪景色も楽しめます。",
      ne: "दोलखाको रमणीय कुरी उपत्यका (३,४४० मि.) बाट केबलकार वा पदयात्रामार्फत ३,८४२ मिटर उचाइको कालिञ्चोक भगवती दर्शन—गौरीशंकर हिमालको मनमोहक दृश्य र हिउँदमा हिउँ।"
    },
    highlights: {
      en: ["3,842m Kalinchowk Bhagwati hilltop", "Close-up Mt. Gaurishankar (7,134m)", "Kuri alpine meadow & winter snow", "Dolakha Bhimsen & Charikot stop"],
      ja: ["標高3,842mのカリンチョウク山頂聖地", "名峰ガウリシャンカール(7,134m)大接近", "クリ高原の草原＆冬の雪遊び", "古都ドラカ・ビムセン寺院立ち寄り"],
      ne: ["३,८४२ मि. कालिञ्चोक भगवती मन्दिर", "गौरीशंकर हिमाल (७,१३४ मि.) को नजिकैको दृश्य", "कुरी उपत्यका र हिउँदमा हिउँ अनुभव", "दोलखा भीमसेन र चरिकोट भ्रमण"]
    },
    itinerary: {
      en: [
        "Day 1: Drive Kathmandu via Dhulikhel & Charikot through pine hills to Kuri Village (3,440m)",
        "Day 2: Pre-dawn cable car or ridge hike to Kalinchowk Bhagwati (3,842m) sunrise & snow meadow walk",
        "Day 3: Visit historic Dolakha Bhimsen Temple & return drive to Kathmandu"
      ],
      ja: [
        "1日目: ドゥリケル・チャリコットを経て松林の山道を走りクリ村(3,440m)へ",
        "2日目: 早朝ケーブルカーまたは徒歩でカリンチョウク(3,842m)ご来光＆高原散策",
        "3日目: 歴史あるドラカ・ビムセン寺院参拝後、カトマンズ帰還"
      ],
      ne: [
        "दिन १: धुलिखेल र चरिकोट हुँदै सल्लाको वन पार गरी कुरी बजार (३,४४० मि.) बास",
        "दिन २: बिहान केबलकार वा पैदल कालिञ्चोक भगवती (३,८४२ मि.) सूर्योदय दर्शन",
        "दिन ३: ऐतिहासिक दोलखा भीमसेन मन्दिर दर्शन गरी काठमाडौं फिर्ती"
      ]
    },
    inclusions: {
      en: ["Heavy warm down jacket, woolen beanie, gloves & thermal socks (below freezing at dawn)", "Waterproof trekking boots (essential for winter snow/ice)", "Sunglasses, lip balm & motion-sickness tablets for mountain curves", "NPR cash for Kalinchowk cable car & hot yak-cheese tea"],
      ja: ["氷点下になる早朝に備えた厚手ダウン・ニット帽・手袋・厚手靴下", "防水トレッキングシューズ（冬期積雪時は必須）", "サングラス・リップクリーム・山道用の酔い止め薬", "ケーブルカーや温かい飲み物用の現金(NPR)"],
      ne: ["बिहानी चिसो (-°C) का लागि बाक्लो डाउन ज्याकेट, टोपी, पञ्जा र तातो मोजा", "हिउँ र चिसो बाटोका लागि वाटरप्रुफ ट्रेकिङ जुत्ता", "चश्मा, ओठ क्रिम र पहाडी घुम्तीका लागि यात्रा औषधि", "केबलकार टिकट र तातो चियाका लागि नगद (NPR)"]
    }
  },
  {
    id: "tilicho-lake",
    slug: "tour-tilicho-lake.html",
    section: "outside-kathmandu",
    range: "outside",
    image: "assets/images/out-tilicho.jpg",
    budgetUsd: 1290,
    days: 12,
    elevationM: 4919,
    difficultyKey: "challenging",
    featured: false,
    title: {
      en: "Tilicho High Glacial Lake (4,919m) Trek",
      ja: "ティリチョ氷河湖(4,919m) マナン秘境トレッキング",
      ne: "तिलिचो उच्च हिमताल (४,९१९ मि.) पदयात्रा"
    },
    rangeLabel: {
      en: "Outside Kathmandu Valley",
      ja: "カトマンズ盆地外",
      ne: "काठमाडौं उपत्यका बाहिर"
    },
    location: {
      en: "Khangsar & Tilicho, Manang",
      ja: "カンサール＆ティリチョ・マナン郡",
      ne: "खाङ्सार र तिलिचो, मनाङ"
    },
    bestTime: {
      en: "Apr–Jun & Sep–Nov",
      ja: "4月〜6月・9月〜11月",
      ne: "वैशाख–असार र भदौ–मंसिर"
    },
    summary: {
      en: "Journey high into Manang beyond Khangsar village along dramatic scree slopes to stand beside 4,919m Tilicho Lake—one of the highest glacial lakes on Earth cradled beneath the towering Great Barrier snow wall.",
      ja: "マナン奥地のカンサール村を越え、迫力あるガレ場の山腹トラバースを進み標高4,919mのティリチョ湖へ。大氷壁に抱かれた世界有数の高所氷河湖に出会う冒険トレック。",
      ne: "मनाङको खाङ्सार गाउँ हुँदै रोमाञ्चक पहरा मार्ग पार गरी ४,९१९ मिटर उचाइमा अवस्थित विश्वकै अग्लो हिमतालमध्ये एक तिलिचो ताल पुग्ने अद्भुत यात्रा।"
    },
    highlights: {
      en: ["Tilicho Lake (4,919m) turquoise basin", "Dramatic Khangsar landslide traverse", "Manang & Braga Monastery acclimatization", "Great Barrier snow-wall panorama"],
      ja: ["標高4,919mティリチョ湖のターコイズブルー", "カンサールからのスリリングな山腹トラバース", "マナン＆ブラガ僧院での高度順応", "大氷壁グレートバリアの絶景"],
      ne: ["४,९१९ मि. तिलिचो तालको नीलो हिमदर्पण", "खाङ्सारपछिको रोमाञ्चक पहाडी मार्ग", "मनाङ र ब्रागा गुम्बामा उचाइ अनुकूलन", "ग्रेट ब्यारियर हिमशृङ्खलाको दृश्य"]
    },
    itinerary: {
      en: [
        "Day 1–4: Drive Kathmandu to Chame (2,670m) & trek via Pisang to Manang (3,540m)",
        "Day 5–6: Acclimatize in Manang & trek via Khangsar to Shree Kharka / Tilicho Base Camp (4,150m)",
        "Day 7–8: Early ascent to Tilicho Lake (4,919m) & return down to Siri Kharka / Manang",
        "Day 9–12: Descend Marsyangdi valley to Chame/Besisahar & return drive to Kathmandu"
      ],
      ja: [
        "1〜4日目: カトマンズからチャメ(2,670m)へ陸路移動、ピサン経由マナン(3,540m)へ",
        "5〜6日目: マナンで高度順応後、カンサール経由でティリチョBC(4,150m)へ",
        "7〜8日目: 早朝ティリチョ湖(4,919m)到達後、シリカルカ・マナンへ下山",
        "9〜12日目: マルシャンディ谷を下りベシサハール経由でカトマンズ帰還"
      ],
      ne: [
        "दिन १–४: काठमाडौं–चामे (२,६७० मि.) सवारी र पिसाङ हुँदै मनाङ (३,५४० मि.) पदयात्रा",
        "दिन ५–६: मनाङ उचाइ अनुकूलनपछि खाङ्सार हुँदै तिलिचो आधार शिविर (४,१५० मि.)",
        "दिन ७–८: बिहान तिलिचो ताल (४,९१९ मि.) दर्शन गरी श्रीखर्क र मनाङ फिर्ती",
        "दिन ९–१२: मर्स्याङ्दी उपत्यका झर्दै बेसीशहर र काठमाडौं फिर्ती यात्रा"
      ]
    },
    inclusions: {
      en: ["Broken-in waterproof trekking boots, trekking poles & microspikes for early-morning frost", "Sub-zero down jacket, windproof outer shell, gloves & -15°C sleeping bag", "High-altitude trekking insurance covering emergency evacuation up to 5,500m", "International flights, Nepal visa, water purification tablets & NPR cash"],
      ja: ["履き慣れた防水トレッキング靴・ストック・早朝の凍結に備えた軽アイゼン", "氷点下対応ダウン・防風シェル・手袋・-15℃対応寝袋", "標高5,500mまでカバーする高所トレッキング＆救助保険", "国際線・ネパールビザ・浄水タブレット・現金(NPR)"],
      ne: ["बलियो वाटरप्रुफ जुत्ता, स्टिक र बिहानी हिउँका लागि क्र्याम्पन", "चिसो छेक्ने डाउन ज्याकेट, विन्डप्रुफ ज्याकेट, पञ्जा र स्लिपिङ ब्याग", "५,५०० मि. सम्म समेट्ने उच्च हिमाली उद्धार बीमा", "अन्तर्राष्ट्रिय उडान, नेपाल भिसा, पानी शुद्धीकरण चक्की र नगद (NPR)"]
    }
  }
];

/* ===================== CULINARY HERITAGE (FOODS) ===================== */
const CULINARY_PAIRINGS = [
  {
    id: "samay-baji-asan",
    region: "inside-kathmandu",
    image: "assets/images/food-samay-baji.jpg",
    linkedTourSlug: "tour-kathmandu-heritage.html",
    duration: { en: "Lunch or Evening Feast", ja: "昼・夜の祝祭膳", ne: "दिउँसो वा बेलुकाको भोज" },
    title: {
      en: "Newari Samay Baji Ceremonial Platter",
      ja: "ネワール伝統祝祭料理「サマエ・バジ」",
      ne: "नेवारी परम्परागत समयबजी भोज"
    },
    foodLabel: {
      en: "Signature Dishes: Chiura (beaten rice), Choila, Bara, Black Soybeans & Aila",
      ja: "代表料理: チウラ(干飯)、チョイラ(スパイス肉)、バラ(豆お焼き)、黒豆",
      ne: "मुख्य परिकार: चिउरा, छोयला, बारा, भटमास साँधेको र ऐला"
    },
    activityLabel: {
      en: "Origin & Tasting Style: Kathmandu Durbar & Asan heritage courtyard",
      ja: "味わう場所: カトマンズ旧市街・アサン歴史中庭",
      ne: "स्वाद स्थान: काठमाडौं र असनको प्राचीन नेवारी चोक"
    },
    description: {
      en: "A centuries-old celebratory Newari platter combining smoky grilled Choila, crisp lentil Bara pancakes, ginger-garlic spiced soybeans, and beaten rice.",
      ja: "燻製スパイス肉チョイラ、香ばしい豆のお焼きバラ、生姜とニンニクの効いた黒豆と干飯を彩りよく盛り合わせた、数百年の歴史を持つネワールの伝統料理。",
      ne: "पोलेको मसलेदार छोयला, मासको बारा, साँधेको भटमास, अदुवा र चिउराको संगम रहेको प्राचीन नेवारी सांस्कृतिक थाली।"
    }
  },
  {
    id: "juju-dhau-pottery",
    region: "inside-kathmandu",
    image: "assets/images/food-juju-dhau.jpg",
    linkedTourSlug: "tour-bhaktapur-changu.html",
    duration: { en: "Artisan Dessert Tasting", ja: "伝統スイーツ体験", ne: "मौलिक मिष्ठान्न स्वाद" },
    title: {
      en: "Bhaktapur Juju Dhau (King Curd) & Chatamari",
      ja: "バクタプル名物「ズーズーダウ（王様ヨーグルト）」＆チャタマリ",
      ne: "भक्तपुरको जुजु धौ र चतामरी"
    },
    foodLabel: {
      en: "Signature Dishes: Clay-pot Juju Dhau, Chatamari rice crepe & Alu Tama",
      ja: "代表料理: 素焼き壺のズーズーダウ、チャタマリ(米粉クレープ)、アルタマ",
      ne: "मुख्य परिकार: माटोको कतारोमा जुजु धौ, चतामरी र आलु तामा"
    },
    activityLabel: {
      en: "Origin & Tasting Style: Cultured fresh inside fired red-clay bowls",
      ja: "製法の特徴: 素焼きの赤土壺でじっくり発酵させた濃厚スイーツ",
      ne: "तयारी विधि: माटोको रातो कतारोमा प्राकृतिक रूपमा जमाइएको"
    },
    description: {
      en: "Known across Nepal as the 'King of Curd', velvety buffalo-milk yogurt infused with cardamom and cloves sets inside porous Bhaktapur clay pots.",
      ja: "ネパール語で「ヨーグルトの王様」を意味する濃厚な逸品。カルダモンとクローブが香り、素焼きの壺が余分な水分を吸収することで驚くほど滑らかな口当たりに。",
      ne: "नेपालभर 'दहीको राजा' भनिने जुजु धौ अलैंची र ल्वाङको सुगन्धसहित भक्तपुरको माटोको कतारोमा जमाइने अनुपम स्वाद हो।"
    }
  },
  {
    id: "momo-boudha-workshop",
    region: "inside-kathmandu",
    image: "assets/images/food-momo.jpg",
    linkedTourSlug: "tour-patan-boudhanath.html",
    duration: { en: "2.5 Hours • Kitchen Class", ja: "約2.5時間 • 料理教室", ne: "२.५ घण्टा • पाककला कक्षा" },
    title: {
      en: "Artisan Himalayan Momo & Roasted Tomato Achar",
      ja: "ヒマラヤ伝統手包みモモ＆焼きトマトのアチャール",
      ne: "मःमः र पोलेको गोलभेंडाको अचार कार्यशाला"
    },
    foodLabel: {
      en: "Signature Dishes: Steamed Buff/Veg Momo, Jhol Momo & Sesame Achar",
      ja: "代表料理: 手包み蒸しモモ、特製スープ「ジョルモモ」、胡麻トマトダレ",
      ne: "मुख्य परिकार: बाफिएको मःमः, झोल मःमः र तिल–गोलभेंडाको अचार"
    },
    activityLabel: {
      en: "Origin & Tasting Style: Freshly pleated dumplings with mountain Timur spice",
      ja: "製法の特徴: 3種のひだ折りと山椒ティムールの特製タレ",
      ne: "तयारी विधि: तीन शैलीमा बटारेर टिमुरयुक्त अचारसँग पस्किने"
    },
    description: {
      en: "Nepal's most beloved dish—delicate hand-pleated dumplings stuffed with ginger, garlic, scallions, and herbs served with warm sesame-tomato broth.",
      ja: "ネパール人が愛してやまない国民食。生姜と香草が香る餡を繊細にひだ折りして蒸し上げ、ヒマラヤ山椒ティムール香る特製トマトソースで味わいます。",
      ne: "नेपालको सबैभन्दा लोकप्रिय परिकार—अदुवा, लसुन र हरियो प्याजको स्वादले भरिएको मःमः तातो झोल र टिमुरको अचारसँग पस्किइन्छ।"
    }
  },
  {
    id: "sherpa-thukpa-khumbu",
    region: "himalayan",
    image: "assets/images/food-thukpa.jpg",
    linkedTourSlug: "tour-everest-base-camp.html",
    duration: { en: "High-Altitude Teahouse", ja: "高所ロッジの郷土食", ne: "हिमाली लजको न्यानो खाना" },
    title: {
      en: "Sherpa Shakpa Stew, Thenthuk & Yak Butter Tea",
      ja: "シェルパ伝統シチュー＆手打ちテントゥク・ヤクバター茶",
      ne: "शेर्पा शाक्पा, थेन्थुक र तिब्बती सुजा चिया"
    },
    foodLabel: {
      en: "Signature Dishes: Hand-pulled Thenthuk, Sherpa Shakpa, Yak Cheese & Buckwheat",
      ja: "代表料理: 手打ち平麺テントゥク、シェルパ・シャクパ、ヤクチーズ",
      ne: "मुख्य परिकार: हातले तानिएको थेन्थुक, शेर्पा शाक्पा र याक चिज"
    },
    activityLabel: {
      en: "Origin & Tasting Style: Simmered over hearth fires in Khumbu lodges",
      ja: "味わう場所: クンブ渓谷の薪ストーブを囲む山岳ロッジ",
      ne: "स्वाद स्थान: खुम्बु क्षेत्रका हिमाली लज र चुल्हो छेउ"
    },
    description: {
      en: "Nourishing high-altitude comfort food crafted with hand-torn wheat noodles, hearty root vegetables, mountain garlic, and rich yak-milk cheese.",
      ja: "高所での体を芯から温めるシェルパ族の知恵が詰まった栄養食。手打ち平麺の優しいスープや香ばしいそば粉パンケーキが疲れを癒します。",
      ne: "उच्च हिमाली चिसोमा शरीरलाई न्यानो र ऊर्जा दिने हातले तानिएको गहुँको थेन्थुक, सागपात र याकको चिजयुक्त परम्परागत भोजन।"
    }
  },
  {
    id: "thakali-pokhara-boat",
    region: "outside-kathmandu",
    image: "assets/images/food-dal-bhat.jpg",
    linkedTourSlug: "tour-pokhara-sarangkot.html",
    duration: { en: "Traditional Thali Feast", ja: "伝統ターリー定食", ne: "परम्परागत थकाली थाली" },
    title: {
      en: "Authentic Thakali Dal Bhat & Buckwheat Dhindo",
      ja: "本場タカリ族のダルバート＆そばがきディンド",
      ne: "मौलिक थकाली दालभात र फापरको ढिँडो"
    },
    foodLabel: {
      en: "Signature Dishes: Jimbu-tempered black lentils, buckwheat dhindo, trout & gundruk",
      ja: "代表料理: ジンブー香る黒豆ダル、そばがきディンド、川マス、グンドゥルク",
      ne: "मुख्य परिकार: जिम्बु झानेको कालो दाल, फापरको ढिँडो, माछा र गुन्द्रुक"
    },
    activityLabel: {
      en: "Origin & Tasting Style: Mustang & Pokhara brass-platter hospitality",
      ja: "味わう場所: ムスタン由来の真鍮プレート盛り付け",
      ne: "स्वाद स्थान: मुस्ताङ र पोखराको काँसको थालमा पस्किने परम्परा"
    },
    description: {
      en: "Renowned across Nepal for balance and aroma—black lentils tempered in Himalayan Jimbu herb, clarified ghee, fermented gundruk greens, and spicy chutneys.",
      ja: "ネパール最高峰の家庭料理と評されるタカリ族の定食。ヒマラヤ薬草ジンブーの風味豊かな黒豆ダルと発酵青菜グンドゥルク、香り高いギーが調和します。",
      ne: "हिमाली जिम्बु, शुद्ध घिउ, गुन्द्रुक साँधेको र मसिनो कालो दालको अनुपम सन्तुलन भएको नेपालकै प्रसिद्ध थकाली खाना सेट।"
    }
  },
  {
    id: "sel-roti-bandipur",
    region: "outside-kathmandu",
    image: "assets/images/food-sel-roti.jpg",
    linkedTourSlug: "tour-bandipur-rafting.html",
    duration: { en: "Morning Hearth Tasting", ja: "朝の伝統菓子体験", ne: "बिहानी परम्परागत खाजा" },
    title: {
      en: "Festive Sel Roti, Aalu Achar & Spiced Masala Chiya",
      ja: "祝祭米粉リング「セルロティ」＆スパイス芋・マサラチャイ",
      ne: "तातो सेलरोटी, आलु अचार र मसला चिया"
    },
    foodLabel: {
      en: "Signature Dishes: Ring-shaped Sel Roti, sesame Aalu Achar & cardamom milk tea",
      ja: "代表料理: 揚げたてセルロティ、胡麻風味じゃがいも和え、カルダモンチャイ",
      ne: "मुख्य परिकार: सुनौलो सेलरोटी, तिलको आलु अचार र अलैंची चिया"
    },
    activityLabel: {
      en: "Origin & Tasting Style: Hand-poured rice batter crisped in pure ghee",
      ja: "製法の特徴: 発酵させた米粉生地を熱い油に輪を描いて流し込む職人技",
      ne: "तयारी विधि: चामलको पीठोलाई शुद्ध घिउमा हातैले गोलो पारेर पकाइने"
    },
    description: {
      en: "A beloved Nepali festival icon—lightly sweet, crisp-edged, tender-centered rice rings paired with tangy sesame-turmeric potato salad and steaming milk tea.",
      ja: "外はカリッと中はもちっとした優しい甘さの伝統的米粉ドーナツ。ウコンと胡麻が効いたピリ辛ジャガイモ和え、カルダモン香るチャイとの相性は抜群です。",
      ne: "बाहिर कुरकुरा र भित्र नरम गुलियो चामलको सेलरोटीसँगै तिल–बेसारयुक्त आलुको अचार र तातो मसला चियाको सधैं मनपर्ने स्वाद।"
    }
  }
];

/* ===================== OUTDOOR & ADVENTURE ACTIVITIES ===================== */
const ADVENTURE_ACTIVITIES = [
  {
    id: "chitwan-jeep-safari",
    category: "land",
    image: "assets/images/out-chitwan.jpg",
    linkedTourSlug: "tour-chitwan-safari.html",
    location: { en: "Chitwan National Park, Terai", ja: "チトワン国立公園・タライ平原", ne: "चितवन राष्ट्रिय निकुञ्ज, तराई" },
    duration: { en: "Half Day (4–5 Hours)", ja: "半日（4〜5時間）", ne: "आधा दिन (४–५ घण्टा)" },
    season: { en: "Oct–May", ja: "10月〜5月", ne: "असोज–जेठ" },
    title: {
      en: "4x4 Jungle Jeep Safari in Chitwan",
      ja: "チトワン国立公園 4WDジャングル・ジープサファリ",
      ne: "चितवन राष्ट्रिय निकुञ्ज 4x4 जंगल जिप सफारी"
    },
    summary: {
      en: "Venture deep into sal forests and tall elephant-grass floodplains aboard an open-top 4x4 jeep with licensed naturalists to track one-horned rhinos, Royal Bengal tigers, and sloth bears.",
      ja: "専門ナチュラリストと共に屋根なし4WDジープでサラソウジュの森と草原の奥地へ。インドサイ、ベンガルトラ、ナマケグマなどの野生動物に出会う本格サファリ。",
      ne: "अनुभवी प्रकृतिविद्‌सँग खुल्ला 4x4 जिपमा सालको जंगल र घाँसे मैदानभित्र पसी दुर्लभ एकसिङ्गे गैंडा, पाटेबाघ र भालु अवलोकन गर्ने रोमाञ्चक सफारी।"
    },
    highlights: {
      en: ["Open-top 4x4 park entry", "One-horned rhino & tiger habitats", "Gharial & wetland viewpoints"],
      ja: ["オープン4WDでの国立公園内進入", "インドサイ・ベンガルトラ生息域", "ワニ保護区＆湿地展望"],
      ne: ["निकुञ्जभित्र खुल्ला 4x4 जिप यात्रा", "एकसिङ्गे गैंडा र पाटेबाघ क्षेत्र", "घडियाल तथा सिमसार अवलोकन"]
    }
  },
  {
    id: "bungee-jumping-nepal",
    category: "air",
    image: "assets/images/act-bungee.jpg",
    linkedTourSlug: "tour-nagarkot-sunrise.html",
    location: { en: "Bhote Koshi Gorge & Kusma", ja: "ボテコシ渓谷＆クスマ", ne: "भोटेकोशी गल्छी र कुश्मा" },
    duration: { en: "Full Day Trip", ja: "終日トリップ", ne: "पूर्ण दिनको यात्रा" },
    season: { en: "Year-round", ja: "通年体験可", ne: "वर्षैभरि उपलब्ध" },
    title: {
      en: "Bungee Jumping & Himalayan Canyon Swing",
      ja: "ヒマラヤ渓谷バンジージャンプ＆キャニオンスウィング",
      ne: "बञ्जी जम्पिङ र हिमाली क्यानियन स्विङ"
    },
    summary: {
      en: "Leap 160m above the roaring Bhote Koshi River from a Swiss-engineered suspension bridge—or soar 228m across Nepal's dramatic Kali Gandaki canyon in Kusma.",
      ja: "スイス技術で設計された吊り橋から、轟音を立てて流れるボテコシ川へ向かって標高差160mをダイブ。クスマでは高さ228mの渓谷ジャンプも体験可能。",
      ne: "भोटेकोशी नदीमाथिको १६० मिटर अग्लो झोलुङ्गे पुल वा कुश्माको २२८ मिटर गहिरो गल्छीमा विश्वस्तरीय सुरक्षासहितको बञ्जी जम्पिङ र स्विङ।"
    },
    highlights: {
      en: ["160m Bhote Koshi & 228m Kusma drops", "International jump masters", "Optional canyon swing & tandem"],
      ja: ["160mボテコシ＆228mクスマの絶壁", "国際資格ジャンプマスター常駐", "キャニオンスウィングも選択可"],
      ne: ["१६० मि. भोटेकोशी र २२८ मि. कुश्मा उचाइ", "अन्तर्राष्ट्रिय प्रमाणित जम्प मास्टर", "क्यानियन स्विङको अतिरिक्त विकल्प"]
    }
  },
  {
    id: "mountain-biking-cycling",
    category: "land",
    image: "assets/images/act-cycling.jpg",
    linkedTourSlug: "tour-pokhara-sarangkot.html",
    location: { en: "Kathmandu Rim & Pokhara Trails", ja: "カトマンズ外輪山＆ポカラトレイル", ne: "काठमाडौं उपत्यका र पोखरा मार्ग" },
    duration: { en: "Half or Full Day", ja: "半日〜終日", ne: "आधा वा पूरा दिन" },
    season: { en: "Sep–May", ja: "9月〜5月", ne: "भदौ–जेठ" },
    title: {
      en: "Himalayan Mountain Biking & Village Cycling",
      ja: "ヒマラヤ・マウンテンバイク＆農村サイクリング",
      ne: "हिमाली माउन्टेन बाइकिङ र गाउँ साइकल यात्रा"
    },
    summary: {
      en: "Pedal terraced hillsides, ancient Newari settlements, and pine single-tracks around Shivapuri, Nagarkot, or Pokhara's Phewa & Begnas lakes with full-suspension trail bikes.",
      ja: "段々畑の里山、伝統的なネワール集落、シヴァプリやナガルコットの森のシングルトラック、ポカラの湖畔トレイルを本格マウンテンバイクで駆け抜けます。",
      ne: "शिवपुरी, नगरकोट, खोकना वा पोखराका फेवा र बेगनास ताल वरपरका हरियाली डाँडाकाँडा र ग्रामीण गोरेटोमा प्रिमियम माउन्टेन बाइक सवारी।"
    },
    highlights: {
      en: ["Full-suspension Trek/Giant MTBs", "Shivapuri, Nagarkot & Pokhara loops", "Support vehicle & helmet included"],
      ja: ["本格フルサスペンションMTB貸出", "シヴァプリ・ナガルコット・ポカラ周遊", "サポートカー＆ヘルメット完備"],
      ne: ["प्रिमियम सस्पेन्सन माउन्टेन बाइक", "शिवपुरी, नगरकोट र पोखरा रुट", "सहयोगी गाडी र हेलमेट सुविधा"]
    }
  },
  {
    id: "white-water-rafting",
    category: "water",
    image: "assets/images/out-rafting.jpg",
    linkedTourSlug: "tour-bandipur-rafting.html",
    location: { en: "Trishuli & Bhote Koshi Rivers", ja: "トリシュリ川＆ボテコシ川", ne: "त्रिशूली र भोटेकोशी नदी" },
    duration: { en: "1–2 Days", ja: "1〜2日間", ne: "१–२ दिन" },
    season: { en: "Sep–Dec & Feb–May", ja: "9月〜12月・2月〜5月", ne: "भदौ–पुस र फागुन–जेठ" },
    title: {
      en: "White-Water Rafting & River Kayaking",
      ja: "ヒマラヤ雪解け川 ホワイトウォーター・ラフティング",
      ne: "त्रिशूली र भोटेकोशी व्हाइट-वाटर र्‍याफ्टिङ"
    },
    summary: {
      en: "Navigate exhilarating Class III–IV glacial rapids through emerald river gorges, pausing on sandy riverside beaches with IRF-certified safety kayakers and raft guides.",
      ja: "エメラルドグリーンの渓谷を駆け下りるクラスIII〜IVの急流体験。IRF公認リバーガイド＆セーフティカヤッカー同行で初心者でも安心の爽快アドベンチャー。",
      ne: "हिमाली नदीका रोमाञ्चक छालहरू पार गर्दै हरियाली गल्छी र बलौटे बगरमा रमाउने, IRF प्रमाणित गाइडसहितको सुरक्षित र्‍याफ्टिङ यात्रा।"
    },
    highlights: {
      en: ["Class III Trishuli & Class IV Bhote Koshi", "IRF-certified raft & safety kayak crew", "Riverside lunch & dry-bags provided"],
      ja: ["トリシュリ(級III)＆ボテコシ(級IV)", "IRF公認ガイド＆救助カヤック同行", "川辺のランチ＆防水バッグ完備"],
      ne: ["त्रिशूली (कक्षा III) र भोटेकोशी (कक्षा IV)", "प्रमाणित सुरक्षा गाइड र कायाक टोली", "नदी किनार भोजन र वाटरप्रुफ ब्याग"]
    }
  },
  {
    id: "pokhara-paragliding",
    category: "air",
    image: "assets/images/act-paragliding.jpg",
    linkedTourSlug: "tour-pokhara-sarangkot.html",
    location: { en: "Sarangkot to Phewa Lake, Pokhara", ja: "ポカラ・サランコット〜ペワ湖", ne: "सराङकोटदेखि फेवाताल, पोखरा" },
    duration: { en: "2 Hours (30-Min Flight)", ja: "所要2時間（フライト約30分）", ne: "२ घण्टा (३० मिनेट उडान)" },
    season: { en: "Sep–May", ja: "9月〜5月", ne: "भदौ–जेठ" },
    title: {
      en: "Tandem Paragliding Over Phewa Lake",
      ja: "サランコット発 ペワ湖上空タンデム・パラグライダー",
      ne: "फेवातालमाथि टेन्डम प्याराग्लाइडिङ उडान"
    },
    summary: {
      en: "Take off from Sarangkot ridge at 1,592m with an experienced tandem pilot and soar alongside Himalayan eagles face-to-face with Machapuchare and Annapurna.",
      ja: "標高1,592mのサランコットの丘から熟練パイロットと二人乗りでテイクオフ。ヒマラヤのワシと並び飛びながら、マチャプチャレとペワ湖の絶景を独り占め。",
      ne: "१,५९२ मिटर उचाइको सराङकोट डाँडाबाट अनुभवी पाइलटसँग उडी माछापुच्छ्रे, अन्नपूर्ण र फेवातालको विहङ्गम दृश्य आकाशबाटै नियाल्नुहोस्।"
    },
    highlights: {
      en: ["Takeoff at Sarangkot (1,592m)", "Face-to-face Annapurna skyline", "GoPro inflight photo & video option"],
      ja: ["サランコット(1,592m)からの滑空", "アンナプルナ連峰を正面に飛行", "GoPro空撮写真・動画オプション有"],
      ne: ["सराङकोट (१,५९२ मि.) बाट उडान", "अन्नपूर्ण हिमशृङ्खलाको प्रत्यक्ष दृश्य", "GoPro आकाश फोटो र भिडियो सुविधा"]
    }
  },
  {
    id: "ultralight-mountain-flight",
    category: "air",
    image: "assets/images/act-ultralight.jpg",
    linkedTourSlug: "tour-everest-base-camp.html",
    location: { en: "Pokhara & Kathmandu Mountain Airspace", ja: "ポカラ＆カトマンズ山岳空域", ne: "पोखरा र काठमाडौं हिमाली आकाश" },
    duration: { en: "45–60 Minutes", ja: "45〜60分フライト", ne: "४५–६० मिनेट उडान" },
    season: { en: "Oct–Apr", ja: "10月〜4月", ne: "असोज–वैशाख" },
    title: {
      en: "Ultralight & Everest Himalayan Scenic Flight",
      ja: "ウルトラライト機＆エベレスト山岳遊覧フライト",
      ne: "अल्ट्रालाइट र सगरमाथा हिमाली दृश्यावलोकन उडान"
    },
    summary: {
      en: "Skim past snow-crowned peaks without trekking for weeks—choose an open-cockpit ultralight around Pokhara's Fishtail spire or a guaranteed window-seat Everest mountain flight.",
      ja: "長期トレッキングなしでヒマラヤの雪峰に大接近。ポカラのオープンコクピット・ウルトラライト機、またはカトマンズ発・窓側席確約のエベレスト遊覧飛行を選べます。",
      ne: "लामो पदयात्रा बिना नै हिमाल नजिक पुग्ने अनुभव—पोखराको अल्ट्रालाइट विमान वा काठमाडौंबाट सगरमाथा झ्याल-सिट ग्यारेन्टी पर्वतीय उडान।"
    },
    highlights: {
      en: ["Guaranteed mountain-side window view", "Close-up Machapuchare or Everest vista", "Early-morning clear-sky departure"],
      ja: ["山側窓席確約の絶景ルート", "マチャプチャレやエベレストへ至近距離", "晴天率の高い早朝フライト"],
      ne: ["हिमालतर्फको झ्याल सिट सुनिश्चित", "माछापुच्छ्रे वा सगरमाथाको नजिकैको दृश्य", "बिहानी सफा मौसम उडान"]
    }
  }
];

const TRIP_CULINARY_MAP = {
  "everest-expedition": {
    culinary: {
      en: ["Sherpa Shakpa hearty yak-broth stew at Base Camp", "Freshly baked cinnamon rolls & espresso in Namche Bazaar", "Salted Tibetan yak butter tea (Su Cha) & roasted tsampa"],
      ja: ["ベースキャンプで味わう滋味深いシェルパ・シャクパ", "ナムチェバザールの焼きたてシナモンロール＆エスプレッソ", "チベット伝統のヤクバター茶とツァンパ(大麦粉)"],
      ne: ["आधार शिविरमा तातो शेर्पा शाक्पा र याक ब्रोथ", "नाम्चे बजारका ताजा बेकरी र कफी", "तिब्बती नुनिलो सुजा चिया र भुटेको सातु (साम्पा)"]
    },
    activities: {
      en: ["Traditional Puja blessing ceremony with Khumbu lamas", "Khumbu Icefall fixed-line & crampon skills clinic", "Sagarmatha Museum & Sherpa heritage gallery walk"],
      ja: ["クンブの僧侶による登頂祈願プジャ儀式", "クンブ氷河でのアイゼン・固定ロープ実技訓練", "サガルマータ博物館＆シェルパ文化ギャラリー見学"],
      ne: ["खुम्बुका लामाहरूसँग परम्परागत पूजा समारोह", "आइसफल डोरी र क्र्याम्पन प्राविधिक अभ्यास", "सगरमाथा संग्रहालय र शेर्पा संस्कृति अवलोकन"]
    }
  },
  "ama-dablam": {
    culinary: {
      en: ["Garlic soup & hand-pulled Thenthuk noodle bowls in Pangboche", "Alpine sea-buckthorn warm juice & ginger-lemon honey tea", "Fresh Pangboche bakery apple tart & yak cheese toast"],
      ja: ["パンボチェの名物ガーリックスープ＆手打ちテントゥク", "高山シーバックソーンのホットジュース＆ジンジャーハニー茶", "パンボチェのアップルタルト＆ヤクチーズトースト"],
      ne: ["पाङ्बोचेमा तातो लसुन सुप र हातले बनेको थेन्थुक", "हिमाली डालेचुक (सिबकथोर्न) जुस र अदुवा मह चिया", "पाङ्बोचे बेकरीको स्याउ पाई र याक चिज टोस्ट"]
    },
    activities: {
      en: ["Visit 400-year-old Pangboche Monastery", "Fixed-rope rock & ice ascender practice at Base Camp", "Golden-hour photography facing Lhotse & Everest"],
      ja: ["400年の歴史を持つパンボチェ僧院訪問", "ベースキャンプでのアッセンダー・固定ロープ実践訓練", "ローツェ＆エベレストを望むゴールデンアワー撮影"],
      ne: ["४०० वर्ष पुरानो पाङ्बोचे गुम्बा दर्शन", "आधार शिविरमा चट्टान र हिउँ आरोहण अभ्यास", "ल्होत्से र सगरमाथातर्फ सूर्यास्त फोटोग्राफी"]
    }
  },
  "everest-base-camp": {
    culinary: {
      en: ["Sherpa Dal Bhat power platters with organic greens", "Namche Bazaar high-altitude bakery cakes & hot chocolate", "Dingboche buckwheat pancakes, momo & ginger-honey tea"],
      ja: ["登山の活力源・シェルパ式ダルバート定食", "ナムチェバザールの高地ベーカリーケーキ＆ホットチョコ", "ディンボチェのそば粉パンケーキ、モモ、生姜蜂蜜茶"],
      ne: ["शक्तिवर्द्धक शेर्पा दालभात र सागसब्जी", "नाम्चे बजारको बेकरी केक र तातो चकलेट", "दिङ्बोचेमा फापरको रोटी, मःमः र अदुवा–मह चिया"]
    },
    activities: {
      en: ["Morning chants at Tengboche Monastery", "Namche Saturday bazaar & Sherpa Cultural Museum", "Sunset panorama hike up Kala Patthar (5,545m)"],
      ja: ["タンボチェ僧院での朝のお勤め見学", "ナムチェ土曜市＆シェルパ文化博物館散策", "カラパタール(5,545m)での夕焼け・朝日展望ハイク"],
      ne: ["त्याङ्बोचे गुम्बामा बिहानी प्रार्थना अवलोकन", "नाम्चे बजार र शेर्पा सांस्कृतिक संग्रहालय", "कालापत्थर (५,५४५ मि.) बाट सूर्योदय दृश्य"]
    }
  },
  "gokyo-chola": {
    culinary: {
      en: ["Gokyo lakeside yak-milk hot chocolate & stone-baked pizza", "Tibetan noodle Thukpa & roasted barley porridge", "Spiced potato Rosti with local mountain herb butter"],
      ja: ["ゴキョ湖畔のヤクミルク・ホットチョコ＆石窯ピザ", "チベット風ヌードルスープ「トゥクパ」＆大麦粥", "山岳ハーブバター添えジャガイモのロスティ"],
      ne: ["गोक्यो ताल किनारमा याक दूधको तातो चकलेट र पिज्जा", "तिब्बती थुक्पा र जौको तातो परिकार", "हिमाली जडीबुटीयुक्त आलु रोस्टी"]
    },
    activities: {
      en: ["Explore all six turquoise glacial lakes of Gokyo", "Sunrise ascent of Gokyo Ri facing four 8,000m giants", "Walk across Ngozumpa—Nepal's longest glacier"],
      ja: ["6つの神秘的なゴキョ氷河湖めぐり", "4座の8,000m峰を一望するゴキョ・リご来光登頂", "ネパール最長のンゴズンパ氷河の横断ウォーク"],
      ne: ["छवटा पवित्र गोक्यो हिमतालको पदयात्रा", "चारवटा ८,००० मि. हिमाल देखिने गोक्यो री सूर्योदय", "नेपालकै लामो ङ्जोजुम्पा हिमनदी अवलोकन"]
    }
  },
  "annapurna-circuit": {
    culinary: {
      en: ["Manang yak-cheese burger & freshly baked apple cinnamon pie", "Marpha famous orchard apples, dried apple rings & local cider", "Thakali set with Jimbu-spiced black lentils & buckwheat dhindo"],
      ja: ["マナン名物ヤクチーズバーガー＆焼きたてアップルパイ", "マルファ村のリンゴ園生絞りジュース＆干しリンゴ", "ジンブー香る本場タカリ族のダルバート＆そばがき"],
      ne: ["मनाङको याक चिज परिकार र ताजा स्याउ पाई", "मार्फाको बगैंचाको स्याउ, सुकुटी स्याउ र जुस", "जिम्बु झानेको थकाली दाल र फापरको ढिँडो"]
    },
    activities: {
      en: ["Visit ancient Braga Monastery in Manang valley", "Side hike to Gangapurna glacial lake & Ice Lake", "Bathe at Tatopani natural riverside hot springs"],
      ja: ["マナン谷の古刹ブラガ僧院訪問", "ガンガプルナ氷河湖＆アイスレイクへの展望ハイク", "タトパニの天然川辺温泉で疲労回復"],
      ne: ["मनाङ उपत्यकाको प्राचीन ब्रागा गुम्बा दर्शन", "गंगापूर्ण हिमताल र आइस लेक हाइकिङ", "तातोपानी प्राकृतिक कुण्डमा विश्राम स्नान"]
    }
  },
  "annapurna-base-camp": {
    culinary: {
      en: ["Gurung stone-ground millet bread & honey-lemon tea", "Hot steamed vegetable momo with toasted sesame tomato achar", "Hearty Dal Bhat & fresh organic bamboo shoot curry"],
      ja: ["グルン族の石臼挽き雑穀パン＆ハニーレモン茶", "熱々の蒸し野菜モモ＆ゴマとトマトのアチャール", "滋味豊かなダルバート＆山菜タケノコカレー"],
      ne: ["गुरुङ कोदोको रोटी र तातो मह–कागती चिया", "ताजा तरकारी मःमः र तिल–गोलभेंडाको अचार", "स्थानीय निगालोको तामा र अर्गानिक दालभात"]
    },
    activities: {
      en: ["Soak in Jhinu Danda riverside natural thermal pools", "Explore Ghandruk Gurung cultural heritage museum", "360-degree sunrise panorama inside Annapurna Sanctuary"],
      ja: ["ジヌダンダ渓流沿いの天然温泉でリラックス", "ガンドルクのグルン族文化博物館見学", "アンナプルナ・サンクチュアリ内の360度ご来光鑑賞"],
      ne: ["झिनु डाँडाको प्राकृतिक तातोपानी कुण्ड स्नान", "घान्द्रुक गुरुङ सांस्कृतिक संग्रहालय अवलोकन", "अन्नपूर्ण अभयारण्यमा ३६० डिग्री सूर्योदय दृश्य"]
    }
  },
  "manaslu-circuit": {
    culinary: {
      en: ["Nubri valley Tibetan Tsampa porridge & salted butter tea", "Hot boiled mountain potatoes with fiery Timur pepper dip", "Homemade buckwheat pancakes & vegetable Tingmo steamed buns"],
      ja: ["ヌブリ谷のチベット風ツァンパ粥＆バター茶", "ヒマラヤ山椒ティムールを添えたホクホク茹で芋", "手作りそば粉パンケーキ＆蒸しパン「ティンモ」"],
      ne: ["नुब्री उपत्यकाको साम्पा र तिब्बती सुजा चिया", "टिमुरको छोपसँग उसिनेको पहाडी आलु", "फापरको रोटी र बाफिएको तिङ्मो"]
    },
    activities: {
      en: ["Circle mani prayer walls in Samagaon & Lho villages", "Hike to turquoise Birendra Lake & Pungyen Gompa", "Cross dramatic 5,106m Larkya La high mountain pass"],
      ja: ["ロ村・サマゴン村のマニ石壁巡礼", "トルコ石色のビレンドラ湖＆プンゲン僧院ハイク", "標高5,106mのラルキャ・ラ峠大縦走"],
      ne: ["ल्हो र सामागाउँका माने पर्खाल परिक्रमा", "वीरेन्द्र ताल र पुङ्गेन गुम्बाको शान्त पदयात्रा", "५,१०६ मि. उचाइको लार्के ला भञ्ज्याङ पार"]
    }
  },
  "langtang-valley": {
    culinary: {
      en: ["Artisanal Kyanjin Gompa yak cheese & curd desserts", "Sea-buckthorn warm mountain juice & Tamang millet pancake", "Steaming Tibetan Thukpa & wild nettle (Sisnu) soup"],
      ja: ["キャンジン・ゴンパ伝統工房のヤクチーズ＆ヨーグルト", "シーバックソーンの温ジュース＆タマン族雑穀パン", "熱々トゥクパ＆野生イラクサ「シスヌ」スープ"],
      ne: ["क्यान्जिन गुम्बाको ताजा याक चिज र दही", "डालेचुकको तातो जुस र तामाङ कोदोको रोटी", "तातो थुक्पा र पोषिलो सिस्नुको झोल"]
    },
    activities: {
      en: ["Tour the historic Swiss-founded Kyanjin Yak Cheese Factory", "Climb Tserko Ri (4,984m) for panoramic Langtang Lirung views", "Walk past glacial moraines & Tamang stone villages"],
      ja: ["スイス技術ゆかりのキャンジン・ヤクチーズ工房見学", "ランタン・リルンを望むツェルコ・リ(4,984m)登頂", "氷河モレーンとタマン族の石造りの村散策"],
      ne: ["ऐतिहासिक क्यान्जिन याक चिज उद्योग अवलोकन", "लाङटाङ लिरुङ देखिने चेर्को री (४,९८४ मि.) आरोहण", "हिमनदी र तामाङ बस्तीको सांस्कृतिक भ्रमण"]
    }
  },
  "kathmandu-heritage": {
    culinary: {
      en: ["Ceremonial Newari Samay Baji (chiura, choila, bara & soybeans)", "Crispy street-fried Pani Puri, Chatpate & masala chiya", "Clay-cup Lassi at Indra Chowk & fresh Samosa snacks"],
      ja: ["ネワール祝祭膳サマエ・バジ(チウラ・チョイラ・バラ)", "活気ある旧市街のマサラチャイ＆揚げたてサモサ", "インドラ・チョーク名物の素焼きカップ・ラッシー"],
      ne: ["परम्परागत नेवारी समयबजी (चिउरा, छोयला, बारा, भटमास)", "इन्द्रचोकको प्रसिद्ध माटोको गिलास लस्सी", "तातो मसला चिया र स्थानीय खाजा परिकार"]
    },
    activities: {
      en: ["Guided spice & brassware walk through Asan Tole market", "Visit a traditional Thangka scroll-painting studio", "Spin prayer wheels along Swoyambhunath hilltop kora"],
      ja: ["アサン旧市場のスパイス＆真鍮器具めぐりウォーク", "伝統仏画タンカ工房での細密描写見学", "スワヤンブナート丘の上でマニ車を回す朝の参拝"],
      ne: ["असन र इन्द्रचोक मसला बजारको पैदल भ्रमण", "थान्का चित्रकला स्टुडियो अवलोकन", "स्वयम्भूनाथ डाँडामा प्रार्थना चक्र घुमाउँदै परिक्रमा"]
    }
  },
  "bhaktapur-changu": {
    culinary: {
      en: ["Creamy Bhaktapur Juju Dhau (King Curd) in clay pots", "Wood-fired Newari Chatamari rice-flour crepes & Bara", "Spiced Alu Tama (potato & fermented bamboo shoot stew)"],
      ja: ["素焼き壺入りバクタプル名物「ズーズーダウ(王様ヨーグルト)」", "薪火で焼く米粉クレープ「チャタマリ」＆豆お焼き「バラ」", "発酵タケノコとジャガイモの伝統煮込み「アルタマ」"],
      ne: ["भक्तपुरको प्रसिद्ध जुजु धौ (माटोको कतारोमा दही)", "चतामरी (नेवारी पिज्जा) र मुसुरोको बारा", "स्वादिलो आलु तामा र नेवारी अचार"]
    },
    activities: {
      en: ["Spin your own clay vessel with artisans in Pottery Square", "Admire intricate 55-Window Palace & Golden Gate woodcarvings", "Gentle countryside ridge walk from Changu Narayan temple"],
      ja: ["陶芸広場で職人の指導のもと木製ろくろ陶芸体験", "55窓の宮殿と黄金の門の精巧な木彫り鑑賞", "チャング・ナラヤン寺院からのどかな田園尾根ウォーク"],
      ne: ["पोटर स्क्वायरमा कालिगढसँग माटोको भाँडो बनाउने अनुभव", "पचपन्न झ्याले दरबार र सुनको ढोकाको काष्ठकला अवलोकन", "चाँगुनारायणबाट शान्त ग्रामीण डाँडामा पैदल यात्रा"]
    }
  },
  "patan-boudhanath": {
    culinary: {
      en: ["Steamed Tibetan Momo with fiery chili-sesame dip around Boudha", "Patan courtyard Yomari (steamed sweet sesame-molasses dumplings)", "Tibetan butter tea & spiced ginger espresso on a stupa rooftop"],
      ja: ["ボダナート周辺の蒸しモモ＆特製チリセサミソース", "パタンの中庭で味わう甘い米粉団子「ヨマリ」", "大仏塔を望む屋上テラスでバター茶＆スパイス珈琲"],
      ne: ["बौद्ध वरिपरि तातो मःमः र पिरो–तिलको अचार", "पाटनको मौलिक चाकु–तिल भरिएको योमरी", "स्तूप छतबाट तिब्बती सुजा चिया र कफी"]
    },
    activities: {
      en: ["Watch lost-wax bronze statue casting in a Patan family workshop", "Witness evening Bagmati river Aarati lamp ceremony at Pashupati", "Join evening kora & butter-lamp lighting at Boudhanath Stupa"],
      ja: ["パタンの家族工房で伝統的なロウ型ブロンズ鋳造を見学", "パシュパティナート夕刻のアラティ灯明儀式鑑賞", "夕暮れのボダナート大仏塔でバターランプ奉納＆巡礼"],
      ne: ["पाटनको पुर्ख्यौली कार्यशालामा धातु मूर्ति ढलाइ अवलोकन", "पशुपतिनाथ बागमती किनारमा साँझको आरती दर्शन", "बौद्धनाथ स्तूपमा दियो बालेर साँझको कोरा परिक्रमा"]
    }
  },
  "nagarkot-sunrise": {
    culinary: {
      en: ["Locally grown organic Tamang buckwheat pancakes & wildflower honey", "Warm spiced masala milk tea at dawn overlooking the Himalayas", "Hilltop farm-to-table grilled vegetables & Nepali thali dinner"],
      ja: ["地元産そば粉パンケーキ＆山の百花蜜ブレックファスト", "ヒマラヤの朝焼けを見ながらいただく温かいマサラチャイ", "丘の上のリゾートで味わう地産地消ネパール・ターリー"],
      ne: ["स्थानीय अर्गानिक फापरको रोटी र पहाडी मह", "बिहानी हिमाल हेर्दै तातो मसला चिया", "रिसोर्टमा ताजा स्थानीय तरकारी र नेपाली थाली रात्रिभोज"]
    },
    activities: {
      en: ["Watch 300km Himalayan dawn light up Langtang & Everest", "Pine-scented forest trail walk toward Dhulikhel or Changu", "Golden-hour terrace stargazing above Kathmandu valley mist"],
      ja: ["ランタンからエベレストまで染まる300kmのヒマラヤご来光", "松の香り豊かな森を抜ける尾根ハイキング", "霧に包まれたカトマンズ盆地を見下ろす星空テラス"],
      ne: ["लाङटाङदेखि सगरमाथासम्मको सुनौलो सूर्योदय अवलोकन", "सल्लाको जंगल हुँदै धुलिखेल वा चाँगुतर्फ पैदल यात्रा", "बेलुका डाँडाबाट तारा र उपत्यकाको दृश्य अवलोकन"]
    }
  },
  "pokhara-sarangkot": {
    culinary: {
      en: ["Authentic Thakali Dal Bhat with Jimbu herbs & clarified ghee", "Fresh grilled Phewa Lake fish & lakeside organic coffee", "Warm apple strudel & freshly squeezed mountain orange juice"],
      ja: ["ジンブーとギー香る本場タカリ式ダルバート", "ペワ湖産マスのグリル＆湖畔自家焙煎コーヒー", "焼きたてアップルシュトゥルーデル＆生搾り山岳オレンジ"],
      ne: ["जिम्बु र घिउयुक्त प्रामाणिक थकाली खाना", "फेवातालको ताजा ग्रिल माछा र लेकसाइड अर्गानिक कफी", "ताजा सुन्तलाको जुस र बेकरी परिकार"]
    },
    activities: {
      en: ["Row wooden boats across Phewa Lake to Tal Barahi island shrine", "Catch golden Sarangkot dawn over Machapuchare & Annapurna", "Hike up to World Peace Pagoda or try tandem paragliding"],
      ja: ["木造ボートでペワ湖を渡りタル・バラヒ寺院へ", "サランコットからマチャプチャレ＆アンナプルナのご来光鑑賞", "世界平和パゴダへの丘歩きやパラグライダー体験"],
      ne: ["फेवातालमा डुङ्गा खियाउँदै तालबाराही मन्दिर दर्शन", "सराङकोटबाट माछापुच्छ्रे र अन्नपूर्णको सूर्योदय", "विश्व शान्ति स्तूप पैदल यात्रा वा प्याराग्लाइडिङ"]
    }
  },
  "chitwan-safari": {
    culinary: {
      en: ["Traditional Tharu steamed rice cakes (Dhikri) & spiced local curry", "Clay-pot roasted river fish & mustard-oil jungle greens", "Wood-fired lodge barbecue beneath starlit Terai skies"],
      ja: ["タルー族の伝統蒸し米粉料理「ディクリ」＆地元スパイスカレー", "川魚の土鍋焼きとマスタードオイルの青菜炒め", "星空の下で楽しむロッジ特製薪火バーベキュー"],
      ne: ["थारू समुदायको पारम्परिक ढिक्री र स्थानीय परिकार", "माटोको भाँडोमा पाकेको ताजा माछा र तोरीको साग", "तारे आकाशमुनि रिसोर्टको परम्परागत रात्रिभोज"]
    },
    activities: {
      en: ["Silent dawn dugout canoe glide down the Rapti River", "Open-top 4x4 jeep safari tracking rhinos & Bengal tigers", "Evening Tharu stick dance & river sunset photography"],
      ja: ["夜明けのラプティ川を静かに進む丸木舟サファリ", "インドサイ＆ベンガルトラを探す4WDオープンジープ探検", "タルー族の伝統棒踊り鑑賞＆川辺のサンセット撮影"],
      ne: ["राप्ती नदीमा शान्त बिहानी काठको डुङ्गा सयर", "एकसिङ्गे गैंडा र पाटेबाघ खोज्ने 4x4 जिप सफारी", "साँझको थारू लाठी नाच र नदी किनार सूर्यास्त"]
    }
  },
  "upper-mustang": {
    culinary: {
      en: ["Mustang roasted barley Tsampa, Yak sukuti & butter tea", "Lo Manthang homemade steamed momo & wild sea-buckthorn juice", "Kagbeni crisp apple pie & dried apricot trail snacks"],
      ja: ["ムスタン伝統のツァンパ、ヤクの干し肉＆バター茶", "ローマンタンの手作り蒸しモモ＆シーバックソーンジュース", "カグベニ名物のサクサク・アップルパイ＆干しあんず"],
      ne: ["मुस्ताङको भुटेको सातु, याक सुकुटी र भोटे चिया", "लोमान्थाङमा तातो मःमः र डालेचुकको जुस", "कागबेनीको स्याउ पाई र सुकाएको खुर्पानी"]
    },
    activities: {
      en: ["Climb inside 2,500-year-old multi-story Chhoser sky caves", "Ride horses or 4WD across ochre canyons to Lo Manthang palace", "Receive blessings at sacred 108 water spouts of Muktinath"],
      ja: ["2,500年前の高層天空洞窟「チョセル」の内部探検", "赤い峡谷を越えローマンタン王宮へ（乗馬・4WD対応）", "聖地ムクティナートの108の聖水泉参拝"],
      ne: ["२,५०० वर्ष पुरानो छोसेर आकाश गुफा अन्वेषण", "रातो चट्टानी गल्छी हुँदै लोमान्थाङ राजदरबार यात्रा", "पवित्र मुक्तिनाथका १०८ धारामा दर्शन"]
    }
  },
  "bandipur-rafting": {
    culinary: {
      en: ["Crisp ring-shaped Sel Roti & spicy potato achar for breakfast", "Bandipur Newari Samay Baji platter & spiced Chhoila", "Riverside Himalayan trout & freshly brewed masala chiya"],
      ja: ["朝食に楽しむ揚げたてセルロティ＆スパイシージャガイモ", "バンディプル伝統ネワール膳サマエ・バジ＆チョイラ", "トリシュリ川沿いのマス料理＆淹れたてマサラチャイ"],
      ne: ["बिहानी खाजामा तातो सेलरोटी र आलुको अचार", "बन्दीपुरको मौलिक नेवारी समयबजी र छोयला", "त्रिशूली किनारको ताजा माछा र मसला चिया"]
    },
    activities: {
      en: ["Paddle thrilling Class III rapids on the Trishuli River", "Evening stroll along Bandipur's traffic-free stone bazaar", "Hike through limestone formations inside Siddha Gufa cave"],
      ja: ["トリシュリ川の爽快クラスIIIホワイトウォーター・ラフティング", "車のない石畳の古都バンディプル夕暮れ散策", "ネパール最大級の鍾乳洞「シッダ・グファ」探検ハイク"],
      ne: ["त्रिशूली नदीमा रोमाञ्चक र्‍याफ्टिङ अनुभव", "सवारीमुक्त बन्दीपुर ढुंगे बजारमा साँझको टहल", "नेपालकै विशाल सिद्ध गुफा अवलोकन पदयात्रा"]
    }
  },
  "rara-lake": {
    culinary: {
      en: ["Famous Jumla Marsi red rice served with walnut chutney & ghee", "Warm millet Dhindo with wild mountain mushroom & herb curry", "Local Karnali organic honey, wild berries & herbal pine tea"],
      ja: ["ジュムラ特産マルシ赤米とクルミのチャツネ＆ギー定食", "雑穀ディンドと山採りキノコ・薬草カレー", "カルナリ産天然蜂蜜＆爽やかな松葉ハーブティー"],
      ne: ["जुम्लाको प्रसिद्ध मार्सी चामल, ओखरको चटनी र घिउ", "तातो कोदोको ढिँडो र पहाडी च्याउ–जडीबुटी तरकारी", "कर्णालीको अर्गानिक मह र जडीबुटी चिया"]
    },
    activities: {
      en: ["Row wooden boats across crystal-clear Rara Lake (2,990m)", "Hike up Chuchemara Danda & Murma Top for reflection views", "Explore historic Sinja Valley—birthplace of the Nepali language"],
      ja: ["透明度抜群のララ湖(2,990m)で静かな木造ボート遊覧", "チュチェマラ丘＆ムルマトップから湖と連峰の絶景鑑賞", "ネパール語発祥の地・歴史あるシンジャ谷散策"],
      ne: ["निर्मल रारा ताल (२,९९० मि.) मा डुङ्गा सयर", "चुचेमारा डाँडा र मुर्मा टपबाट ताल र हिमाल अवलोकन", "नेपाली भाषाको उद्गम प्राचीन सिञ्जा उपत्यका भ्रमण"]
    }
  },
  "kirtipur-chobhar": {
    culinary: {
      en: ["Slow-roasted Kirtipur Newari Choila & puffed Baji platters", "Homemade fermented rice Thwon & warm lentil Wo (Bara)", "Freshly fried Lakhamari sweets & spiced ginger tea"],
      ja: ["キルティプル伝統の炙りスパイス肉チョイラ＆ネワール膳", "自家製どぶろく「トゥォン」＆豆のお焼き「ウォ(バラ)」", "伝統揚げ菓子ラカマリ＆生姜チャイ"],
      ne: ["कीर्तिपुरको प्रसिद्ध नेवारी छोयला र समयबजी थाली", "परम्परागत छ्याङ (थ्वँ) र मासको वः (बारा)", "ताजा लाखामरी मिठाइ र अदुवा चिया"]
    },
    activities: {
      en: ["Climb ancient stone steps to Bagh Bhairab & Uma Maheshwor ridge", "Walk across Chobhar Gorge suspension bridge over Bagmati River", "Visit traditional Dhaka & Newari cotton handloom weavers"],
      ja: ["バグ・バイラブ寺院とウマ・マヘシュワール丘への石段散策", "バグマティ川に架かるチョバール渓谷の吊り橋ウォーク", "伝統的な手織りコットン工房の見学"],
      ne: ["बाघभैरव र उमा महेश्वर डाँडाका ढुंगे सिँढी पदयात्रा", "बागमती नदीमाथिको चोभार गल्छी झोलुङ्गे पुल अवलोकन", "परम्परागत हाते तान कपडा बुनाइ अवलोकन"]
    }
  },
  "shivapuri-budhanilkantha": {
    culinary: {
      en: ["Freshly brewed lemon-ginger tea & local Tibetan momos near gate", "Wholesome packed millet snacks & wild mountain honey", "Organic farm lunch at hillside cafes below Budhanilkantha"],
      ja: ["登山口で味わう生姜レモン茶＆出来たてチベット・モモ", "雑穀スナックと山の天然蜂蜜の行動食", "ブダニルカンタ麓のオーガニック・ファームランチ"],
      ne: ["प्रवेशद्वार नजिक ताजा अदुवा–कागती चिया र तातो मःमः", "पहाडी कोदोका खाजा र अर्गानिक मह", "बूढानीलकण्ठ फेदीका फार्म-टु-टेबल अर्गानिक भोजन"]
    },
    activities: {
      en: ["Observe morning rituals at the 5th-century reclining Vishnu shrine", "Hike shady oak forests up to peaceful Nagi Gompa nunnery", "Visit Baghdwar—the sacred natural spring source of Bagmati River"],
      ja: ["5世紀の寝像ブダニルカンタ寺院での朝の礼拝見学", "木陰のオーク林を登るナギ・ゴンパ尼僧院ハイク", "バグマティ川の聖なる源流バグドワール訪問"],
      ne: ["पाँचौं शताब्दीको बूढानीलकण्ठ नारायण मन्दिर दर्शन", "शीतल जंगल हुँदै नागी गुम्बासम्मको पदयात्रा", "बागमती नदीको उद्गम स्थल बाघद्वार अवलोकन"]
    }
  },
  "phulchowki-godawari": {
    culinary: {
      en: ["Fresh rainbow trout cooked with Nepali spices in Godawari", "Hot steamed vegetable momo & spiced masala chiya", "Local Tamang forest honey & hillside boiled sweet corn"],
      ja: ["ゴダワリ名物・ネパールスパイス風味の虹鱒(ニジマス)料理", "熱々の蒸し野菜モモ＆マサラチャイ", "地元タマン族の山の蜂蜜＆茹でトウモロコシ"],
      ne: ["गोदावरीको प्रसिद्ध ताजा रेन्बो ट्राउट माछा परिकार", "तातो तरकारी मःमः र मसला चिया", "स्थानीय पहाडी मह र उसिनेको मकै"]
    },
    activities: {
      en: ["Explore wild orchids inside Godawari Botanical Gardens", "Spot rare Himalayan pheasants & sunbirds along forest trails", "Summit 2,762m Phulchowki Peak for panoramic Himalayan vistas"],
      ja: ["ゴダワリ植物園の希少な野生ランやシダ庭園の散策", "ヒマラヤ固有のキジや野鳥を探すバードウォッチング", "標高2,762mのプルチョウキ山頂からの大パノラマ鑑賞"],
      ne: ["गोदावरी वनस्पति उद्यानमा सुनगाभा र फूल अवलोकन", "जंगल मार्गमा दुर्लभ हिमाली चराचुरुङ्गी अवलोकन", "२,७६२ मि. फूलचोकी शिखरबाट हिमशृङ्खला दर्शन"]
    }
  },
  "lumbini-maya-devi": {
    culinary: {
      en: ["Terai-style spiced puffed rice, crisp pakora & sweet jalebi", "Fresh sugarcane juice & clay-cup kulhad masala tea", "Wholesome vegetarian Nepali thali served near Peace Gardens"],
      ja: ["タライ平原風の揚げたてパコラ＆甘い伝統菓子ジャレビ", "搾りたてサトウキビジュース＆素焼きカップのチャイ", "平和庭園近くでいただく優しい精進ネパール・ターリー"],
      ne: ["तराईको स्वादिलो पकौडा, भुजा र तातो जेरी", "ताजा उखुको जुस र माटोको कपमा मसला चिया", "शान्ति बगैंचा नजिक सात्विक शाकाहारी नेपाली थाली"]
    },
    activities: {
      en: ["Meditate peacefully beside Pushkarini Sacred Pond & Maya Devi", "Cycle or ride electric tuk-tuks between 25+ world monasteries", "Watch sunrise reflection over the World Peace Pagoda"],
      ja: ["聖池プシュカリニとマヤデヴィ寺院での静かな朝の瞑想", "自転車やトゥクトゥクで世界25カ国以上の寺院を巡拝", "日本山妙法寺平和パゴダの水面に映るご来光鑑賞"],
      ne: ["पुष्करिणी पोखरी र मायादेवी परिसरमा शान्त ध्यान अभ्यास", "विश्वभरका २५+ विहारहरूमा साइकल वा इ–रिक्सा भ्रमण", "विश्व शान्ति स्तूपमा बिहानी सूर्योदय अवलोकन"]
    }
  },
  "janakpur-koshi-tappu": {
    culinary: {
      en: ["Authentic Maithil Thali with Badi-kadhi, tarua & mango pickle", "Sweet Makhana lotus-seed kheer, Dahi-Chura & creamy lassi", "Fresh Koshi river fish curry prepared by local wetland hosts"],
      ja: ["ミティラ伝統ターリー（豆団子カレー「カディ」＆揚げ野菜タルア）", "蓮の実のマカナ・キール(ミルク粥)＆濃厚ダヒ・チウラ", "コシ川名物の地元スパイス川魚カレー"],
      ne: ["प्रामाणिक मैथिली थाली (बडी–कढी, तरुवा र आँपको अचार)", "मखानाको खीर, दही–चिउरा र मीठो लस्सी", "स्थानीय शैलीमा पकाइएको ताजा कोशी नदीको माछा"]
    },
    activities: {
      en: ["Witness vibrant evening Ganga Aarati at Ganga Sagar Pond", "Paint traditional geometric Mithila motifs with Kuwa artists", "Float silently down Sapta Koshi searching for dolphins & Arna"],
      ja: ["ガンガーサガル池で華麗な夕刻のアラティ儀式鑑賞", "クワ村の芸術家と伝統の幾何学ミティラ画体験", "サプタ・コシ川の静かなラフティングでカワイルカ・水牛探し"],
      ne: ["गंगासागर पोखरीमा साँझको भव्य गंगा आरती दर्शन", "कुवा गाउँका कलाकारसँग मिथिला चित्रकला अभ्यास", "सप्तकोशी नदीमा डल्फिन र अर्ना खोज्दै डुङ्गा सयर"]
    }
  },
  "ilam-kanyam-tea": {
    culinary: {
      en: ["First-flush orthodox Ilam green, white & golden Himalayan teas", "Hard chewy Himalayan Churpi cheese, lollipops & wild kiwi wine", "Warm local millet Tongba & farm-fresh Nepali organic thali"],
      ja: ["一番摘みイラム産ヒマラヤ紅茶・緑茶・白茶のテイスティング", "伝統ハードチーズ「チュルピ」＆特産キウイフルーツ菓子", "温かい雑穀酒トンバ＆地元産オーガニック・ターリー"],
      ne: ["इलामको फर्स्ट–फ्लश अर्गानिक हरियो र सुनौलो चिया स्वाद", "मौलिक छुर्पी, ललिपप र स्थानीय किवी परिकार", "तातो तोङ्बा र पहाडी अर्गानिक नेपाली थाली"]
    },
    activities: {
      en: ["Walk mist-kissed emerald tea terraces & ride horses in Kanyam", "Watch Nepal's first sunrise over Kanchenjunga at Shree Antu", "Stroll serene nine-cornered Mai Pokhari sacred alpine lake"],
      ja: ["霧に包まれたカニヤム茶畑の乗馬＆ティーテラス散策", "シュリーアントゥからカンチェンジュンガを染める最速ご来光鑑賞", "9つの角を持つ聖湖マイポカリの静寂ウォーク"],
      ne: ["कन्यामको हरियो चिया बगानमा घुमघाम र घोडचढी", "श्रीअन्तु डाँडाबाट कञ्चनजङ्घामा देशकै पहिलो सूर्योदय दर्शन", "नौ कुना भएको पवित्र माइपोखरी ताल परिक्रमा"]
    }
  },
  "kopan-monastery": {
    culinary: {
      en: ["Peaceful vegetarian momos & ginger tea at Kopan Monastery garden cafe", "Tibetan Tingmo steamed buns & roasted vegetable noodle soup", "Fresh mango or banana lassi down along Boudhanath kora"],
      ja: ["コパン僧院庭園カフェの優しい精進モモ＆生姜茶", "チベット蒸しパン「ティンモ」＆野菜ヌードルスープ", "下山後にボダナートで楽しむマンゴー・ラッシー"],
      ne: ["कोपान गुम्बा बगैंचा क्याफेको शाकाहारी मःमः र अदुवा चिया", "तिब्बती तिङ्मो र तातो तरकारी थुक्पा", "तल बौद्धनाथ नजिक ताजा लस्सी स्वाद"]
    },
    activities: {
      en: ["Walk tranquil prayer gardens overlooking Kathmandu Valley", "Attend an introductory Dharma & mindfulness session", "Descend scenic hillside lanes to spin prayer wheels at Boudhanath"],
      ja: ["カトマンズ盆地を一望する静かな瞑想庭園散策", "仏教哲学＆マインドフルネスの入門講話体験", "丘の散策路を下ってボダナートのマニ車を回す巡礼"],
      ne: ["काठमाडौं उपत्यका देखिने शान्त ध्यान बगैंचा टहल", "बौद्ध दर्शन र सचेतना परिचय सत्रमा सहभागिता", "डाँडाबाट झर्दै बौद्धनाथमा प्रार्थना चक्र घुमाउने"]
    }
  },
  "dakshinkali-pharping": {
    culinary: {
      en: ["Fresh farm-grown Pharping Asian pears (Nashi) in late summer", "Crisp roadside Sel Roti, spiced Aalu Tama & hot milk chiya", "Traditional Newari Khaja set near Taudaha lake cafes"],
      ja: ["晩夏に旬を迎える名産「パルピン梨（和梨系）」", "街道沿いの揚げたてセルロティ、アルタマ＆マサラチャイ", "タウダハ湖畔の伝統ネワール軽食セット"],
      ne: ["फर्पिङको प्रसिद्ध रसिलो स्थानीय नास्पाती (मौसम अनुसार)", "तातो सेलरोटी, आलु तामा र दूध चिया", "टौदह ताल किनारमा परम्परागत नेवारी खाजा"]
    },
    activities: {
      en: ["Meditate inside Padmasambhava's sacred Asura Cave in Pharping", "Walk beneath fluttering rainbow prayer flags between hilltop monasteries", "Spot migratory ducks & carp along myth-steeped Taudaha Lake"],
      ja: ["パルピンの聖地アスラ洞窟での静かな瞑想タイム", "無数のタルチョが揺れる丘の僧院群ウォーク", "蛇王カルコタ伝説が息づくタウダハ湖での野鳥観察"],
      ne: ["फर्पिङको पवित्र असुर गुफामा शान्त ध्यान अनुभव", "लुङ्दार फहराउने पहाडी गुम्बाहरू बीच पदयात्रा", "ऐतिहासिक टौदह तालमा माछा र चराचुरुङ्गी अवलोकन"]
    }
  },
  "khokana-bungamati": {
    culinary: {
      en: ["Cold-pressed pure Khokana mustard-oil local Newari dishes", "Smoky buff/veg Choila, Wo (lentil patties) & beaten rice", "Spiced ginger-milk tea served in quiet Bungamati courtyards"],
      ja: ["名産の絞りたてコカナ菜種油で調理されたネワール家庭料理", "香ばしいチョイラ、豆パンケーキ「ウォ」、干飯チウラ", "ブンガマティの静かな中庭でいただく生姜チャイ"],
      ne: ["खोकनाको शुद्ध तोरीको तेलमा बनेका प्रामाणिक नेवारी परिकार", "पोलेको छोयला, मासको वः र चिउरा", "बुङ्मतीका शान्त चोकमा तातो अदुवा चिया"]
    },
    activities: {
      en: ["Watch artisans operate historic wooden beam mustard-oil presses", "Stroll across Shikali grassy meadow & ancient Rudrayani square", "Visit master woodcarvers crafting Newari windows in Bungamati"],
      ja: ["伝統の木製てこ式圧搾機による菜種油づくり見学", "シカリ草原とルドゥラヤニ寺院広場の散策", "ブンガマティの熟練木彫職人による伝統窓枠づくり見学"],
      ne: ["ऐतिहासिक काठको कोलबाट तोरी तेल पेलेको प्रत्यक्ष अवलोकन", "सिकाली चौर र रुद्रायणी मन्दिर परिसर भ्रमण", "बुङ्मतीका कालिगढहरूको काष्ठकला कार्यशाला अवलोकन"]
    }
  },
  "chandragiri-hills": {
    culinary: {
      en: ["Steaming summit masala chai & hot soup facing the Himalayas", "Authentic Newari Thali or momo platter at Chandragiri terrace", "Freshly baked pastries & espresso at Thankot base cafe"],
      ja: ["ヒマラヤの絶景を望みながらいただく温かいマサラチャイ＆スープ", "山頂テラスレストランでのネワール定食＆モモ", "タンコット麓カフェの焼きたてペイストリー＆珈琲"],
      ne: ["हिमाल हेर्दै डाँडामा तातो मसला चिया र सुप", "चन्द्रागिरि टेरेसमा नेवारी थाली र मःमः", "थानकोट बेस क्याफेमा ताजा बेकरी र कफी"]
    },
    activities: {
      en: ["Ride the scenic 2.5km Chandragiri cable car above emerald forests", "Pay homage at hilltop Bhaleshwor Mahadev Temple", "Spot Annapurna, Manaslu, Langtang & distant Everest on clear mornings"],
      ja: ["緑の森の上を滑空する全長2.5kmのケーブルカー体験", "山頂の聖地バレシュワール・マハデヴ寺院参拝", "快晴の朝にアンナプルナからエベレストまでを望む展望台"],
      ne: ["हरियाली वनमाथि २.५ कि.मि. केबलकार सयर", "भालेश्वर महादेव मन्दिर दर्शन र पूजा अवलोकन", "अन्नपूर्ण, मनास्लु, लाङटाङ र सगरमाथाको विशाल दृश्य अवलोकन"]
    }
  },
  "shankhu-bajrayogini": {
    culinary: {
      en: ["Traditional Sankhu Newari Samay Baji & sweet Khuwa (milk fudge)", "Crispy Sel Roti & spicy potato curry by Salinadi riverbank", "Warm ginger tea in 3,000-year-old Sankhu bazaar courtyards"],
      ja: ["サンクー伝統のネワール膳＆濃厚ミルク菓子「クワ」", "サリナディ川沿いの揚げたてセルロティ＆スパイス芋カレー", "歴史あるサンクー旧市街の中庭で味わう生姜茶"],
      ne: ["साँखुको पारम्परिक नेवारी समयबजी र स्वादिलो खुवा", "शालीनदी किनारमा तातो सेलरोटी र आलु तरकारी", "प्राचीन साँखु बजारका चोकमा अदुवा चिया"]
    },
    activities: {
      en: ["Pass through Sankhu's four medieval Lichhavi brick town gates", "Climb stone forest stairs to the 16th-century Bajrayogini pagoda", "Walk along sacred Salinadi riverbanks & ancient forest caves"],
      ja: ["古代リッチャヴィ朝に遡るサンクーの4つの街門めぐり", "森の石段を登って16世紀のバジュラヨギニ寺院参拝", "聖なるサリナディ川と森林内の修行洞窟ウォーク"],
      ne: ["लिच्छविकालीन साँखुका चार ऐतिहासिक ढोका अवलोकन", "जंगलका ढुंगे सिँढी चढ्दै बज्रयोगिनी मन्दिर दर्शन", "पवित्र शालीनदी र प्राचीन गुफाहरूको भ्रमण"]
    }
  },
  "bardia-wildlife": {
    culinary: {
      en: ["Authentic western Tharu Dhikri, Ghongi & grilled Karnali river fish", "Organic village Dal Bhat cooked with mustard oil & forest herbs", "Evening campfire snacks & warm herbal tea at eco-lodge"],
      ja: ["西部タルー族の蒸し米料理ディクリ＆カルナリ川魚のグリル", "マスタードオイルと薬草を使った素朴な村のダルバート", "エコロッジでのキャンプファイヤー＆ハーブティー"],
      ne: ["पश्चिम थारू समुदायको ढिक्री, घोङ्गी र कर्णालीको माछा", "तोरीको तेल र जडीबुटीमा पकाइएको अर्गानिक दालभात", "इको–लजमा साँझको आगो ताप्दै हर्बल चिया"]
    },
    activities: {
      en: ["Track wild Royal Bengal tigers on foot with senior naturalists", "Explore Bardia grasslands by open 4x4 jeep safari", "Float silently down the Karnali River spotting Gangetic dolphins"],
      ja: ["熟練ナチュラリストと歩く野生ベンガルトラ追跡ウォーク", "オープン4WDジープで巡るバルディア大草原サファリ", "カルナリ川を下りながらの希少なカワイルカ観察"],
      ne: ["अनुभवी प्रकृतिविद्‌सँग पैदल पाटेबाघ र गैंडा ट्र्याकिङ", "खुल्ला 4x4 जिपमा बर्दिया घाँसे मैदान सफारी", "कर्णाली नदीमा डल्फिन अवलोकन र्‍याफ्टिङ"]
    }
  },
  "gorkha-palace": {
    culinary: {
      en: ["Gorkha hilltop citrus oranges (season) & spiced millet snacks", "Traditional mid-hill Dal Bhat with black lentils & Gundruk soup", "Freshly fried Jalebi & milk tea along Kurintar & Gorkha bazaar"],
      ja: ["名産の甘酸っぱいゴルカみかん＆雑穀の伝統軽食", "黒豆ダルと発酵青菜グンドゥルクの中山間地ダルバート", "クリンタールやゴルカ旧市街の揚げたてジャレビ＆チャイ"],
      ne: ["गोरखाको प्रसिद्ध रसिलो सुन्तला र कोदोका परिकार", "कालो दाल र गुन्द्रुक झोलसहितको पहाडी दालभात", "गोरखा र कुरिनटार बजारमा तातो जेरी र दूध चिया"]
    },
    activities: {
      en: ["Ride the scenic Manakamana Cable Car across the Trishuli gorge", "Climb 1,500 stone steps to 17th-century Gorkha Durbar fortress", "Explore Tallo Durbar Museum & Gorakhnath hilltop cave"],
      ja: ["トリシュリ渓谷を越えるマナカマナ・ケーブルカー乗車", "1,500段の石段を登り17世紀のゴルカ王宮要塞へ", "下宮歴史博物館＆ゴラクナート洞窟探訪"],
      ne: ["त्रिशूली उपत्यकामाथि मनकामना केबलकार यात्रा", "१,५०० सिँढी चढेर १७औं शताब्दीको गोरखा दरबार किल्ला दर्शन", "तल्लो दरबार संग्रहालय र गोरखनाथ गुफा अवलोकन"]
    }
  },
  "tansen-palpa": {
    culinary: {
      en: ["Palpa's signature Chukauni (spiced yogurt-potato salad) & Haku Chhoila", "Famous Batuk (crispy black-lentil fritters) with fresh tomato achar", "Srinagar hilltop spiced tea & traditional Magar–Newari platters"],
      ja: ["パルパ名物ヨーグルトとスパイス芋サラダ「チュカウニ」", "名物の黒豆揚げドーナツ「バトゥク」＆トマトアチャール", "スリナガル丘のマサラチャイ＆マガル・ネワール混合膳"],
      ne: ["पाल्पाको प्रसिद्ध चुकाउनी र हाकु छोयला", "मौलिक बटुक (मासको फुरौला) र गोलभेंडाको अचार", "श्रीनगर डाँडामा चिया र मगर–नेवारी स्वाद"]
    },
    activities: {
      en: ["Visit traditional Palpali Dhaka handloom & Karuwa brassware artisans", "Walk down wooded trails to Rani Mahal palace on Kali Gandaki River", "Watch golden sunrise over Dhaulagiri from Srinagar Hill"],
      ja: ["パルパリ・ダカ織と真鍮水差しカルワの職人工房見学", "カリガンダキ川沿いに佇む白亜のラニ・マハル宮殿探訪", "スリナガル丘からダウラギリを照らす朝日鑑賞"],
      ne: ["पाल्पाली ढाका बुनाइ र करुवा बनाउने कालिगढ अवलोकन", "कालीगण्डकी किनारको प्रसिद्ध रानीमहल दरबार पदयात्रा", "श्रीनगर डाँडाबाट धवलागिरि हिमालमा सूर्योदय दर्शन"]
    }
  },
  "kalinchowk-kuri": {
    culinary: {
      en: ["Fresh yak-milk Chhurpi, Kuri butter tea & hot spicy noodle Thukpa", "Traditional Tamang potato curry & buckwheat flatbread by hearth", "Warm ginger-honey lemon drink after snowy summit mornings"],
      ja: ["クリ高原名物のヤクチーズ・チュルピ、バター茶＆熱々トゥクパ", "暖炉のそばでいただくタマン族のジャガイモカレー＆そばパン", "雪の山頂参拝後に染みる温かい生姜ハニーレモン"],
      ne: ["कुरी बजारको ताजा याक छुर्पी, भोटे चिया र तातो थुक्पा", "आगो ताप्दै आलु तरकारी र फापरको रोटी", "हिउँदे बिहानपछि तातो अदुवा–मह–कागती पेय"]
    },
    activities: {
      en: ["Ride Kalinchowk Cable Car or hike to 3,842m Bhagwati shrine", "Play in winter snow meadows around Kuri Village (Dec–Feb)", "Photograph close-up Mt. Gaurishankar & visit Dolakha Bhimsen"],
      ja: ["標高3,842mカリンチョウク寺院へのケーブルカーまたは参拝ハイク", "12〜2月のクリ村で楽しむ白銀の雪原散策", "ガウリシャンカール大展望撮影＆ドラカ・ビムセン寺院訪問"],
      ne: ["३,८४२ मि. कालिञ्चोक भगवती मन्दिर केबलकार वा पैदल यात्रा", "हिउँदमा कुरी उपत्यकामा हिउँ रमाइलो", "गौरीशंकर हिमाल फोटोग्राफी र दोलखा भीमसेन दर्शन"]
    }
  },
  "tilicho-lake": {
    culinary: {
      en: ["Manang yak-cheese toast, garlic soup & warm apple cinnamon pie", "Hearty Dal Bhat power platters at Tilicho Base Camp (4,150m)", "Sea-buckthorn mountain juice & steaming Tibetan noodle bowls"],
      ja: ["マナン名物ヤクチーズトースト、ガーリックスープ＆アップルパイ", "ティリチョBC(4,150m)でいただく栄養満点ダルバート", "シーバックソーンのホットジュース＆チベット風ヌードル"],
      ne: ["मनाङको याक चिज टोस्ट, लसुन सुप र स्याउ पाई", "तिलिचो आधार शिविर (४,१५० मि.) मा शक्तिवर्द्धक दालभात", "डालेचुकको जुस र तातो तिब्बती थुक्पा"]
    },
    activities: {
      en: ["Traverse dramatic scree trails above Marsyangdi gorge past Khangsar", "Reach 4,919m Tilicho Lake—one of Earth's highest glacial basins", "Explore ancient Braga Monastery & Gangapurna glacier views"],
      ja: ["カンサール先の迫力あるガレ場山腹トラバースを踏破", "世界最高峰クラスの氷河湖ティリチョ(4,919m)到達", "古刹ブラガ僧院とガンガプルナ氷河の展望ハイク"],
      ne: ["खाङ्सारपछिको रोमाञ्चक पहाडी ट्र्याभर्स मार्ग पार", "विश्वकै अग्लो हिमतालमध्ये एक तिलिचो (४,९१९ मि.) दर्शन", "प्राचीन ब्रागा गुम्बा र गंगापूर्ण हिमनदी अवलोकन"]
    }
  }
};

TRIPS.forEach((trip) => {
  const extra = TRIP_CULINARY_MAP[trip.id];
  if (extra) {
    trip.culinary = extra.culinary;
    trip.activities = extra.activities;
  }
});

const TRANSLATIONS = {
  en: {
    brandMain: "Insight Nepal",
    brandSub: "Travels, Treks & Expedition",
    navHome: "Home",
    navHimalayan: "Himalayan Ranges",
    navInsideKtm: "Inside Kathmandu",
    navOutsideKtm: "Outside Kathmandu",
    navCulinary: "Culinary",
    navActivities: "Activities",
    navContact: "Inquire",

    heroEyebrow: "Insight Nepal Travels, Treks and Expedition • Kathmandu",
    heroTitle: "Curated Journeys Across Every Horizon of Nepal",
    heroSubtitle: "Explore Himalayan range expeditions, timeless heritage walks inside Kathmandu Valley, and wilderness journeys beyond the valley—introduced clearly with routes, seasons, and tailored itineraries.",
    heroCtaHimalayan: "Himalayan Expeditions",
    heroCtaKtm: "Inside Kathmandu Tours",
    heroCtaOutside: "Outside Kathmandu Tours",

    statYears: "33 Routes",
    statYearsLabel: "Treks, Heritage & Safaris",
    statPages: "8 of 14 Peaks",
    statPagesLabel: "World's 8,000m Giants in Nepal",
    statGuides: "Foods & Sports",
    statGuidesLabel: "Nepali Cuisine & Adventures",
    statLanguages: "EN · 日本語 · नेपाली",
    statLanguagesLabel: "3-Language Class Project",

    portalsTag: "Explore by Journey Collection",
    portalsTitle: "Choose Your Nepal Experience",
    portalsDesc: "Each collection lives on its own dedicated page with full tour introductions, seasonal windows, and individual route pages—tailored before quoting.",
    portalHimTitle: "Himalayan Ranges Expeditions",
    portalHimDesc: "8,000m summits, technical 6,000m climbs, and classic high-pass treks across Khumbu, Annapurna, Manaslu, and Langtang.",
    portalHimCta: "Explore Himalayan Ranges →",
    portalInTitle: "Inside Kathmandu Valley",
    portalInDesc: "UNESCO Durbar Squares, living Newari courtyards, ancient stupas, and sunrise viewpoints along the valley rim.",
    portalInCta: "Explore Inside Kathmandu →",
    portalOutTitle: "Outside Kathmandu Valley",
    portalOutDesc: "Pokhara lakes, Chitwan jungle safaris, forbidden Upper Mustang canyons, Trishuli rapids, and remote Rara Lake.",
    portalOutCta: "Explore Outside Kathmandu →",
    portalCulTitle: "Culinary & Activities Together",
    portalCulDesc: "Pair iconic Nepali foods—Samay Baji, Juju Dhau, Momo, Thakali Dal Bhat & Sherpa Thukpa—with hands-on local experiences.",
    portalCulCta: "Explore Foods & Activities →",

    culHomeTag: "Nepali Culinary Heritage",
    culHomeTitle: "Traditional Foods & Kitchen Tastings",
    culHomeDesc: "Savor authentic Newari feasts, Bhaktapur Juju Dhau, handmade momos, Thakali platters, and warming Sherpa stews across Nepal.",
    culHomeCtaAll: "Explore All Culinary Foods →",

    culPageEyebrow: "Dedicated Collection • Nepali Cuisine",
    culPageTitle: "Nepali Culinary Foods & Tastings",
    culPageDesc: "Discover regional dishes, spice traditions, and culinary stories from Kathmandu Valley, the Himalayas, and western Nepal.",
    culFilterAll: "All Regions",
    culFoodLabel: "Signature Dishes",
    culActivityLabel: "Origin & Tradition",
    culViewLinkedTour: "View Paired Tour →",

    actHomeTag: "Outdoor Adventures",
    actHomeTitle: "Thrilling Activities Across Nepal",
    actHomeDesc: "Go beyond sightseeing—4x4 jungle jeep safaris in Chitwan, bungee jumping, Himalayan mountain biking, white-water rafting, and paragliding.",
    actHomeCtaAll: "Explore All Adventure Activities →",

    actPageEyebrow: "Dedicated Collection • Outdoor Activities",
    actPageTitle: "Adventure & Outdoor Activities in Nepal",
    actPageDesc: "Choose from Chitwan 4x4 jeep safaris, bungee jumping, mountain biking, Trishuli white-water rafting, tandem paragliding, and Everest flights.",
    actAll: "All Activities",
    actLand: "Land & Jungle",
    actWater: "Rivers & Rafting",
    actAir: "Air & Sky",
    actLocationLabel: "Location",
    actSeasonLabel: "Best Time",
    actViewTour: "Explore Nearby Tour →",

    tourCulinaryHeading: "Local Foods & Culinary Specialties",
    tourActivitiesHeading: "Activities To Do Together",

    featuredTag: "Tour Introductions",
    featuredTitle: "Signature Journeys Across Nepal",
    featuredDesc: "Read the full story, duration, and best travel season of each journey first—quotes are customized to your group size, comfort style, and dates.",

    himPageEyebrow: "Dedicated Collection • Himalayan Ranges",
    himPageTitle: "Himalayan Ranges Expeditions & High Treks",
    himPageDesc: "Filter expeditions and alpine treks by mountain range. Open any journey to read its full introduction, route timeline, and request a custom quote.",
    rangeAll: "All Ranges",
    rangeKhumbu: "Khumbu / Everest Range",
    rangeAnnapurna: "Annapurna & Dhaulagiri",
    rangeManaslu: "Manaslu & Langtang",

    inKtmEyebrow: "Dedicated Collection • Kathmandu Valley",
    inKtmPageTitle: "Inside Kathmandu Valley Cultural Tours",
    inKtmPageDesc: "Discover medieval kingdoms, living goddess traditions, sacred stupas, and sunrise ridges inside the Kathmandu Valley.",

    outKtmEyebrow: "Dedicated Collection • Beyond the Valley",
    outKtmPageTitle: "Outside Kathmandu Valley Tours & Safaris",
    outKtmPageDesc: "From serene alpine lakes in Pokhara and Royal Bengal tiger habitats in Chitwan to trans-Himalayan Mustang and far-west Rara Lake.",

    cardTime: "Duration",
    cardBestTime: "Best Season",
    cardAltitude: "Elevation",
    cardDaysSuffix: "Days",
    cardReadTour: "Read Tour Introduction →",
    diffEasy: "Easy / Relaxed",
    diffModerate: "Moderate",
    diffChallenging: "Challenging",
    diffExtreme: "Technical / Extreme",

    breadcrumbHome: "Home",
    tourIntroHeading: "Tour Introduction & Story",
    tourHighlightsHeading: "Signature Highlights",
    tourItineraryHeading: "Day-by-Day Route & Time",
    tourInclusionsHeading: "What You Should Arrange",
    tourQuoteTag: "Tailored Pricing Upon Request",
    tourQuoteTitle: "Interested in This Journey?",
    tourQuoteDesc: "We do not publish a one-size-fits-all price upfront because mountain flights, guide languages, lodge tiers, and group size shape your experience. Request a custom quote or preview an indicative estimate below.",
    tourRevealBudgetBtn: "Preview Indicative Budget Guide",
    tourHideBudgetBtn: "Hide Indicative Budget Guide",
    tourIndicativeNote: "Indicative starting estimate per person (varies by group size & season):",
    tourRequestQuoteBtn: "Request Personalized Quote",

    aboutTag: "About This Class Project",
    aboutTitle: "Why I Created Insight Nepal",
    aboutDesc: "I built Insight Nepal Travels, Treks and Expedition as my class project to represent my country, Nepal—sharing its Himalayan mountain ranges, timeless Kathmandu Valley heritage, vibrant culture, local cuisine, and outdoor adventures with the world.",
    pillar1Title: "Representing Nepal's Geography",
    pillar1Desc: "Bringing together high Himalayan expeditions, serene glacial lakes, medieval Kathmandu courtyards, and Chitwan's subtropical wildlife in one structured guide.",
    pillar2Title: "Celebrating Food, Culture & Experiences",
    pillar2Desc: "Highlighting traditional Newari feasts, Thakali meals, woodcraft, and thrilling outdoor activities like jungle jeep safaris, rafting, bungee jumping, and cycling.",
    pillar3Title: "Built for Every Visitor (EN · 日本語 · नेपाली)",
    pillar3Desc: "Designed with English, Japanese, and Nepali language switching plus Light and Dark themes so classmates, instructors, and global visitors can explore Nepal comfortably.",
    aboutBadge: "Class Project • Representing Nepal",

    contactTag: "Custom Quote Desk",
    contactTitle: "Request a Personalized Tour Quote",
    contactDesc: "Share your preferred tour, travel dates, and group size—our Kathmandu desk responds within 12 hours in English, Japanese, or Nepali.",
    contactOfficeTitle: "Kathmandu Head Office",
    contactOfficeAddr: "Thamel / Chandol Marg, Kathmandu 44600, Nepal",
    contactHoursTitle: "Expedition Desk Hours",
    contactHoursVal: "Sun–Fri: 07:00 – 20:00 NPT (24/7 Active Support)",
    contactEmailTitle: "Direct Dispatch",
    formName: "Full Name",
    formEmail: "Email Address",
    formTrip: "Selected Tour / Expedition",
    formTravelers: "Travelers",
    formMonth: "Preferred Dates / Duration",
    formMessage: "Pace, Comfort Style, or Language Preference",
    formSubmit: "Request Custom Itinerary & Quote",
    formSuccessTitle: "Inquiry Received — Namaste!",
    formSuccessMsg: "Thank you! Our Kathmandu specialist will prepare a custom itinerary and quote for",
    phName: "Tenzing Sherpa",
    phMonth: "October 2026",
    phMessage: "Private vehicle, Japanese/Nepali/English guide, hotel preference...",

    footerTagline: "Insight Nepal Travels, Treks and Expedition — A student class project showcasing the mountains, culture, cuisine, and adventures of Nepal.",
    footerQuickLinks: "Tour Collections",
    footerRegions: "Popular Journeys",
    footerAffiliations: "Project Highlights",
    footerRights: "© 2026 Insight Nepal Travels, Treks and Expedition — Class Project Representing Nepal."
  },
  ja: {
    brandMain: "インサイト・ネパール",
    brandSub: "トラベル・トレック＆エクスペディション",
    navHome: "ホーム",
    navHimalayan: "ヒマラヤ山群遠征",
    navInsideKtm: "カトマンズ盆地内",
    navOutsideKtm: "カトマンズ盆地外",
    navCulinary: "ネパール美食",
    navActivities: "アクティビティ",
    navContact: "お問い合わせ",

    heroEyebrow: "インサイト・ネパール トラベル・トレック＆エクスペディション • カトマンズ",
    heroTitle: "ネパールのあらゆる地平へ、心揺さぶる本物の旅",
    heroSubtitle: "ヒマラヤの名峰遠征から、カトマンズ盆地内の世界遺産巡り、盆地外の湖畔やサファリまで。まずは各ツアーの魅力と物語をご紹介し、ご希望に合わせて最適なお見積りをご提案します。",
    heroCtaHimalayan: "ヒマラヤ山群遠征",
    heroCtaKtm: "カトマンズ盆地内ツアー",
    heroCtaOutside: "カトマンズ盆地外ツアー",

    statYears: "33のルート",
    statYearsLabel: "登山・文化遺産・サファリ",
    statPages: "14座中8座",
    statPagesLabel: "ネパールの8,000m峰",
    statGuides: "美食＆冒険",
    statGuidesLabel: "郷土料理とアクティビティ",
    statLanguages: "EN · 日本語 · नेपाली",
    statLanguagesLabel: "3言語クラスプロジェクト",

    portalsTag: "旅のコレクションから選ぶ",
    portalsTitle: "ご希望のネパール体験を選択",
    portalsDesc: "それぞれの旅を専用ページで詳しくご紹介。価格を先に押し付けるのではなく、ツアーの魅力・季節・日数をご案内してから最適なプランをご提案します。",
    portalHimTitle: "ヒマラヤ山群エクスペディション",
    portalHimDesc: "クンブ、アンナプルナ、マナスル、ランタンの8,000m峰遠征から6,000m技術登攀、峠越えトレックまで。",
    portalHimCta: "ヒマラヤ遠征を見る →",
    portalInTitle: "カトマンズ盆地内ツアー",
    portalInDesc: "ユネスコ世界遺産のダルバール広場、古都バクタプル、聖地パシュパティナート＆ボダナート、ナガルコットのご来光。",
    portalInCta: "盆地内ツアーを見る →",
    portalOutTitle: "カトマンズ盆地外ツアー",
    portalOutDesc: "ポカラ湖畔、チトワン国立公園サファリ、禁断の王国ムスタン、トリシュリ川ラフティング、秘境ララ湖へ。",
    portalOutCta: "盆地外ツアーを見る →",
    portalCulTitle: "ネパール美食＆体験アクティビティ",
    portalCulDesc: "サマエ・バジ、ズーズーダウ、モモ、タカリ式ダルバート等の郷土料理と、市場散策や陶芸・ボート体験をセットで楽しめます。",
    portalCulCta: "美食＆体験を見る →",

    culHomeTag: "ネパールの食文化",
    culHomeTitle: "伝統料理＆郷土グルメ",
    culHomeDesc: "サマエ・バジ、バクタプルのズーズーダウ、手包みモモ、タカリ族ダルバート、シェルパのトゥクパまで本場の味をご案内。",
    culHomeCtaAll: "すべての伝統料理を見る →",

    culPageEyebrow: "専用コレクション • ネパール美食",
    culPageTitle: "ネパール伝統料理＆郷土グルメ",
    culPageDesc: "カトマンズ盆地、ヒマラヤ山岳地帯、ポカラ・地方各地に受け継がれる名物料理と食文化をご紹介します。",
    culFilterAll: "すべてのエリア",
    culFoodLabel: "名物料理",
    culActivityLabel: "由来・味わい方",
    culViewLinkedTour: "関連ツアーを見る →",

    actHomeTag: "アウトドア・アドベンチャー",
    actHomeTitle: "ネパールで体験する本格アクティビティ",
    actHomeDesc: "チトワン4WDジープサファリ、バンジージャンプ、マウンテンバイク、急流ラフティング、パラグライダーなど多彩な体験をご用意。",
    actHomeCtaAll: "すべてのアクティビティを見る →",

    actPageEyebrow: "専用コレクション • アクティビティ",
    actPageTitle: "ネパール・アドベンチャー＆体験アクティビティ",
    actPageDesc: "チトワンのジープサファリ、渓谷バンジージャンプ、サイクリング、トリシュリ川ラフティング、ポカラのパラグライダーを網羅。",
    actAll: "すべて表示",
    actLand: "陸・ジャングル",
    actWater: "川・ラフティング",
    actAir: "空・フライト",
    actLocationLabel: "開催地",
    actSeasonLabel: "ベストシーズン",
    actViewTour: "周辺ツアーを見る →",

    tourCulinaryHeading: "この土地の名物料理・グルメ",
    tourActivitiesHeading: "一緒に楽しむアクティビティ",

    featuredTag: "ツアー紹介",
    featuredTitle: "ネパール厳選ジャーニー",
    featuredDesc: "まずは各ツアーの物語、所要日数、ベストシーズンをご覧ください。お見積りは人数や宿泊グレードに合わせて個別にご案内いたします。",

    himPageEyebrow: "専用コレクション • ヒマラヤ山群",
    himPageTitle: "ヒマラヤ山群エクスペディション＆高所トレック",
    himPageDesc: "山群ごとに遠征・トレッキングを絞り込めます。各ツアーの専用ページで詳細な紹介と日別ルートをご覧いただけます。",
    rangeAll: "すべての山群",
    rangeKhumbu: "クンブ・エベレスト山群",
    rangeAnnapurna: "アンナプルナ＆ダウラギリ",
    rangeManaslu: "マナスル＆ランタン",

    inKtmEyebrow: "専用コレクション • カトマンズ盆地内",
    inKtmPageTitle: "カトマンズ盆地内 文化・遺産ツアー",
    inKtmPageDesc: "中世王宮の細密木彫、生き神クマリの伝統、古代仏塔、盆地東縁のご来光ビューポイントをご案内します。",

    outKtmEyebrow: "専用コレクション • カトマンズ盆地外",
    outKtmPageTitle: "カトマンズ盆地外 周遊＆自然サファリ",
    outKtmPageDesc: "ポカラの鏡面湖、チトワンのベンガルトラ保護区、アッパー・ムスタンの砂漠渓谷、西部秘境ララ湖へ。",

    cardTime: "所要日数",
    cardBestTime: "ベストシーズン",
    cardAltitude: "標高",
    cardDaysSuffix: "日間",
    cardReadTour: "ツアー詳細・紹介を読む →",
    diffEasy: "初級・ゆったり",
    diffModerate: "中級",
    diffChallenging: "上級・健脚向け",
    diffExtreme: "極地・技術遠征",

    breadcrumbHome: "ホーム",
    tourIntroHeading: "ツアー紹介・ストーリー",
    tourHighlightsHeading: "旅のハイライト",
    tourItineraryHeading: "日別スケジュール・ルート",
    tourInclusionsHeading: "お客様ご自身でご用意いただくもの",
    tourQuoteTag: "個別お見積り制",
    tourQuoteTitle: "このツアーにご興味がありますか？",
    tourQuoteDesc: "参加人数、ホテル・ロッジのグレード、ガイド言語（日本語/英語/ネパール語）、国内線手配により最適な条件が異なるため、まずはツアー内容をご案内しております。目安予算の確認または無料お見積りをご依頼ください。",
    tourRevealBudgetBtn: "参考予算の目安を表示する",
    tourHideBudgetBtn: "参考予算を閉じる",
    tourIndicativeNote: "お一人様あたりの参考目安（人数・時期により変動します）:",
    tourRequestQuoteBtn: "このツアーの無料見積りを依頼",

    aboutTag: "このクラスプロジェクトについて",
    aboutTitle: "なぜ「インサイト・ネパール」を作ったのか",
    aboutDesc: "私の祖国ネパールの魅力をクラスプロジェクトとして発信するために「Insight Nepal Travels, Treks and Expedition」を制作しました。雄大なヒマラヤ山脈、カトマンズ盆地の歴史遺産、伝統料理、そして多彩なアウトドア体験を一つにまとめています。",
    pillar1Title: "ネパールの多様な自然を発信",
    pillar1Desc: "8,000m峰のヒマラヤ遠征から静かな氷河湖、中世の王宮広場、チトワン国立公園の野生動物までを分かりやすく紹介しています。",
    pillar2Title: "食文化と体験の豊かさを伝える",
    pillar2Desc: "サマエ・バジやズーズーダウ、ダルバートなどの郷土料理とともに、ジープサファリ、ラフティング、バンジー、サイクリングの魅力も届けます。",
    pillar3Title: "3言語・ライト＆ダークモード対応",
    pillar3Desc: "英語・日本語・ネパール語の切替とテーマ切替を備え、先生やクラスメイト、世界中の人々がネパールを楽しく学べるよう設計しました。",
    aboutBadge: "クラスプロジェクト • ネパールの魅力を発信",

    contactTag: "カスタム見積りデスク",
    contactTitle: "オーダーメイド日程・お見積りのご依頼",
    contactDesc: "ご希望のツアー名、時期、人数をお知らせください。12時間以内に日本語・英語・ネパール語でご返信します。",
    contactOfficeTitle: "カトマンズ本社オフィス",
    contactOfficeAddr: "Thamel / Chandol Marg, Kathmandu 44600, Nepal",
    contactHoursTitle: "営業時間",
    contactHoursVal: "日〜金 07:00 – 20:00 NPT（山行中24時間対応）",
    contactEmailTitle: "お問い合わせ窓口",
    formName: "お名前",
    formEmail: "メールアドレス",
    formTrip: "ご希望のツアー・遠征",
    formTravelers: "人数",
    formMonth: "ご希望時期・日数",
    formMessage: "ご希望のガイド言語・宿グレード・ご要望",
    formSubmit: "無料日程表・お見積りを請求",
    formSuccessTitle: "お問い合わせを受け付けました（ナマステ！）",
    formSuccessMsg: "ありがとうございます。カトマンズ専任スタッフが以下のプランのお見積りを作成いたします：",
    phName: "山田 太郎",
    phMonth: "2026年10月",
    phMessage: "日本語ガイド希望、専用車希望、ホテルグレードなど...",

    footerTagline: "Insight Nepal Travels, Treks and Expedition — ネパールの山岳・文化・料理・冒険を紹介する学生クラスプロジェクト。",
    footerQuickLinks: "ツアー分類",
    footerRegions: "人気コース",
    footerAffiliations: "プロジェクト特徴",
    footerRights: "© 2026 Insight Nepal Travels, Treks and Expedition — Class Project Representing Nepal."
  },
  ne: {
    brandMain: "इन्साइट नेपाल",
    brandSub: "ट्राभल्स, ट्रेक्स एण्ड एक्सपिडिसन",
    navHome: "गृहपृष्ठ",
    navHimalayan: "हिमाली आरोहण",
    navInsideKtm: "काठमाडौं उपत्यका भित्र",
    navOutsideKtm: "काठमाडौं उपत्यका बाहिर",
    navCulinary: "नेपाली खाना",
    navActivities: "साहसिक गतिविधि",
    navContact: "सम्पर्क",

    heroEyebrow: "इन्साइट नेपाल ट्राभल्स, ट्रेक्स एण्ड एक्सपिडिसन • काठमाडौं",
    heroTitle: "नेपालका हरेक क्षितिजमा अविस्मरणीय यात्रा",
    heroSubtitle: "हिमालयका अग्ला शिखर आरोहण, काठमाडौं उपत्यकाभित्रका जीवन्त सम्पदा भ्रमण र उपत्यका बाहिरका ताल–जंगल सफारी—पहिले यात्राको परिचय र विशेषता जान्नुहोस्, अनि आफ्नो आवश्यकता अनुसार मूल्य प्रस्ताव लिनुहोस्।",
    heroCtaHimalayan: "हिमाली आरोहण र पदयात्रा",
    heroCtaKtm: "काठमाडौं उपत्यका भित्र",
    heroCtaOutside: "काठमाडौं उपत्यका बाहिर",

    statYears: "३३ मार्ग",
    statYearsLabel: "हिमाल, सम्पदा र सफारी",
    statPages: "१४ मध्ये ८",
    statPagesLabel: "विश्वका ८,००० मि. हिमाल नेपालमा",
    statGuides: "खाना र साहस",
    statGuidesLabel: "नेपाली स्वाद र बाह्य खेल",
    statLanguages: "EN · 日本語 · नेपाली",
    statLanguagesLabel: "तीन भाषी कक्षा परियोजना",

    portalsTag: "यात्रा वर्ग अनुसार छनोट",
    portalsTitle: "आफ्नो नेपाल यात्राको क्षेत्र छान्नुहोस्",
    portalsDesc: "हरेक यात्रा वर्ग र हरेक भ्रमणको लागि छुट्टाछुट्टै HTML पृष्ठ तयार गरिएको छ। सुरुमै मूल्य नराखी पहिले यात्राको परिचय, समय र मौसम प्रस्तुत गरिएको छ।",
    portalHimTitle: "हिमाली शृङ्खला अभियानहरू",
    portalHimDesc: "खुम्बु, अन्नपूर्ण, मनास्लु र लाङटाङ क्षेत्रका ८,००० मि., ६,००० मि. आरोहण तथा उच्च भञ्ज्याङ पदयात्रा।",
    portalHimCta: "हिमाली अभियान हेर्नुहोस् →",
    portalInTitle: "काठमाडौं उपत्यका भित्रका भ्रमण",
    portalInDesc: "युनेस्को दरबार स्क्वायर, भक्तपुर कला नगरी, पशुपतिनाथ र बौद्धनाथ दर्शन तथा नगरकोट सूर्योदय।",
    portalInCta: "उपत्यका भित्रका भ्रमण →",
    portalOutTitle: "काठमाडौं उपत्यका बाहिरका भ्रमण",
    portalOutDesc: "पोखरा फेवाताल, चितवन जंगल सफारी, माथिल्लो मुस्ताङ, त्रिशूली र्‍याफ्टिङ र कर्णाली रारा ताल।",
    portalOutCta: "उपत्यका बाहिरका भ्रमण →",
    portalCulTitle: "खाना र सांस्कृतिक गतिविधि सँगै",
    portalCulDesc: "समयबजी, जुजु धौ, मःमः, थकाली दालभात र शेर्पा थुक्पाको स्वादसँगै माटोको कला, बजार पदयात्रा र तालमा डुङ्गा सयर गर्नुहोस्।",
    portalCulCta: "खाना र गतिविधि हेर्नुहोस् →",

    culHomeTag: "नेपाली पाककला सम्पदा",
    culHomeTitle: "मौलिक परिकार र स्थानीय स्वादहरू",
    culHomeDesc: "समयबजी, भक्तपुरको जुजु धौ, हातले बनेको मःमः, थकाली दालभात र शेर्पा शाक्पाको प्रामाणिक स्वाद अनुभव गर्नुहोस्।",
    culHomeCtaAll: "सबै नेपाली परिकार हेर्नुहोस् →",

    culPageEyebrow: "समर्पित संकलन • नेपाली खाना",
    culPageTitle: "नेपाली मौलिक खाना र स्वाद यात्रा",
    culPageDesc: "काठमाडौं उपत्यका, हिमाली क्षेत्र र नेपालका अन्य भेगमा प्रचलित परम्परागत खाना र पाककला कथा जान्नुहोस्।",
    culFilterAll: "सबै क्षेत्र",
    culFoodLabel: "प्रमुख परिकार",
    culActivityLabel: "पहिचान र स्वाद शैली",
    culViewLinkedTour: "सम्बन्धित यात्रा हेर्नुहोस् →",

    actHomeTag: "साहसिक र बाह्य गतिविधि",
    actHomeTitle: "नेपालमा गरिने रोमाञ्चक गतिविधिहरू",
    actHomeDesc: "चितवनमा 4x4 जिप सफारी, बञ्जी जम्पिङ, हिमाली साइकल यात्रा, त्रिशूली र्‍याफ्टिङ र पोखरामा प्याराग्लाइडिङको मजा लिनुहोस्।",
    actHomeCtaAll: "सबै साहसिक गतिविधि हेर्नुहोस् →",

    actPageEyebrow: "समर्पित संकलन • साहसिक गतिविधि",
    actPageTitle: "नेपालका साहसिक र बाह्य गतिविधिहरू",
    actPageDesc: "चितवन जंगल जिप सफारी, बञ्जी जम्पिङ, माउन्टेन बाइकिङ, व्हाइट-वाटर र्‍याफ्टिङ, प्याराग्लाइडिङ र पर्वतीय उडानको विस्तृत परिचय।",
    actAll: "सबै गतिविधि",
    actLand: "जंगल र स्थल",
    actWater: "नदी र र्‍याफ्टिङ",
    actAir: "आकाश र उडान",
    actLocationLabel: "स्थान",
    actSeasonLabel: "उत्कृष्ट समय",
    actViewTour: "नजिकको यात्रा हेर्नुहोस् →",

    tourCulinaryHeading: "स्थानीय खाना र मौलिक स्वाद",
    tourActivitiesHeading: "सँगै गरिने गतिविधिहरू",

    featuredTag: "यात्रा परिचय",
    featuredTitle: "नेपालका प्रमुख यात्राहरू",
    featuredDesc: "पहिले हरेक यात्राको कथा, समयावधि र उपयुक्त मौसम पढ्नुहोस्—तपाईंको समूह र सुविधा स्तर अनुसार मूल्य तय गरिन्छ।",

    himPageEyebrow: "समर्पित संकलन • हिमाली शृङ्खला",
    himPageTitle: "हिमाली शृङ्खला आरोहण र उच्च पदयात्रा",
    himPageDesc: "पर्वत शृङ्खला अनुसार आरोहण र पदयात्रा छान्नुहोस्। विस्तृत परिचय र मार्ग तालिका पढ्न कुनै पनि कार्ड खोल्नुहोस्।",
    rangeAll: "सबै शृङ्खला",
    rangeKhumbu: "खुम्बु / सगरमाथा शृङ्खला",
    rangeAnnapurna: "अन्नपूर्ण र धवलागिरि",
    rangeManaslu: "मनास्लु र लाङटाङ",

    inKtmEyebrow: "समर्पित संकलन • काठमाडौं उपत्यका",
    inKtmPageTitle: "काठमाडौं उपत्यका भित्रका सांस्कृतिक भ्रमण",
    inKtmPageDesc: "मध्यकालीन मल्लकालीन दरबार, जीवित कुमारी परम्परा, पावन स्तूप र पूर्वी डाँडाका सूर्योदय स्थलहरूको भ्रमण।",

    outKtmEyebrow: "समर्पित संकलन • उपत्यका बाहिर",
    outKtmPageTitle: "काठमाडौं उपत्यका बाहिरका भ्रमण र सफारी",
    outKtmPageDesc: "पोखराका शान्त ताल, चितवनको जंगल सफारी, हिमालपारिको मुस्ताङ र सुदूरपश्चिम रारा तालको यात्रा।",

    cardTime: "समयावधि",
    cardBestTime: "उत्कृष्ट समय",
    cardAltitude: "उचाइ",
    cardDaysSuffix: "दिन",
    cardReadTour: "यात्रा परिचय पढ्नुहोस् →",
    diffEasy: "सजिलो / आरामदायी",
    diffModerate: "मध्यम",
    diffChallenging: "चुनौतीपूर्ण",
    diffExtreme: "उच्च प्राविधिक / कठिन",

    breadcrumbHome: "गृहपृष्ठ",
    tourIntroHeading: "यात्रा परिचय र कथा",
    tourHighlightsHeading: "मुख्य आकर्षणहरू",
    tourItineraryHeading: "दिन अनुसारको यात्रा र समय",
    tourInclusionsHeading: "तपाईंले आफैं व्यवस्था गर्नुपर्ने कुराहरू",
    tourQuoteTag: "अनुरोध अनुसार निजी मूल्य प्रस्ताव",
    tourQuoteTitle: "यो यात्रामा रुचि राख्नुभएको छ?",
    tourQuoteDesc: "यात्री संख्या, होटल वा लज स्तर, गाइड भाषा र यातायात अनुसार लागत फरक पर्ने हुनाले हामी सुरुमै एकमुष्ठ मूल्य तोक्दैनौं। तल अनुमानित दायरा हेर्न वा निजी प्रस्ताव माग्न सक्नुहुन्छ।",
    tourRevealBudgetBtn: "अनुमानित बजेट मार्गदर्शन हेर्नुहोस्",
    tourHideBudgetBtn: "अनुमानित बजेट लुकाउनुहोस्",
    tourIndicativeNote: "प्रति व्यक्ति प्रारम्भिक अनुमान (यात्री संख्या र मौसम अनुसार फरक पर्न सक्छ):",
    tourRequestQuoteBtn: "निजी यात्रा प्रस्ताव माग्नुहोस्",

    aboutTag: "यस कक्षा परियोजनाको बारेमा",
    aboutTitle: "मैले किन 'इन्साइट नेपाल' बनाएँ?",
    aboutDesc: "मैले आफ्नो देश नेपालको पहिचान र सौन्दर्यलाई विश्वसामु प्रस्तुत गर्न कक्षा परियोजनाको रूपमा 'इन्साइट नेपाल ट्राभल्स, ट्रेक्स एण्ड एक्सपिडिसन' निर्माण गरेको हुँ—जहाँ हिमाली शृङ्खला, काठमाडौं उपत्यकाको सम्पदा, मौलिक खाना र साहसिक गतिविधिहरू एकै ठाउँमा समेटिएका छन्।",
    pillar1Title: "नेपालको विविध भूगोलको प्रतिनिधित्व",
    pillar1Desc: "८,००० मिटर अग्ला हिमाल र हिमतालदेखि काठमाडौंका मध्यकालीन दरबार र चितवनको तराई वन्यजन्तुसम्मको सौन्दर्यलाई स्पष्ट रूपमा प्रस्तुत गरिएको छ।",
    pillar2Title: "संस्कृति, खाना र जीवनशैलीको उत्सव",
    pillar2Desc: "समयबजी, जुजु धौ, मःमः र थकाली खानाजस्ता परम्परागत स्वादसँगै जंगल सफारी, र्‍याफ्टिङ, बञ्जी र साइकल यात्राजस्ता अनुभव समेटिएका छन्।",
    pillar3Title: "तीन भाषा र आधुनिक डिजाइन",
    pillar3Desc: "अंग्रेजी, जापानी र नेपाली भाषा तथा लाइट/डार्क मोडसहित बनाइएकाले शिक्षक, सहपाठी र जोकोहीले सहजै नेपालबारे जान्न सक्छन्।",
    aboutBadge: "कक्षा परियोजना • नेपालको पहिचान",

    contactTag: "निजी मूल्य सोधपुछ",
    contactTitle: "व्यक्तिगत यात्रा तालिका र मूल्य प्रस्ताव माग्नुहोस्",
    contactDesc: "आफ्नो रोजाइको यात्रा, मिति र यात्री संख्या पठाउनुहोस्—हाम्रो काठमाडौं टोलीले १२ घण्टाभित्र नेपाली, अंग्रेजी वा जापानी भाषामा जवाफ पठाउनेछ।",
    contactOfficeTitle: "काठमाडौं मुख्य कार्यालय",
    contactOfficeAddr: "ठमेल / चण्डोल मार्ग, काठमाडौं ४४६००, नेपाल",
    contactHoursTitle: "कार्यालय समय",
    contactHoursVal: "आइत–शुक्र: बिहान ७:०० – बेलुका ८:०० (२४ घण्टा सहयोग)",
    contactEmailTitle: "प्रत्यक्ष सम्पर्क",
    formName: "पूरा नाम",
    formEmail: "इमेल ठेगाना",
    formTrip: "छानिएको भ्रमण / आरोहण",
    formTravelers: "यात्री संख्या",
    formMonth: "रुचाइएको मिति / समय",
    formMessage: "यात्रा गति, होटल स्तर वा गाइड भाषा प्राथमिकता",
    formSubmit: "निजी यात्रा तालिका र प्रस्ताव माग्नुहोस्",
    formSuccessTitle: "तपाईंको अनुरोध प्राप्त भयो — नमस्ते!",
    formSuccessMsg: "धन्यवाद! हाम्रो काठमाडौं यात्रा विशेषज्ञले निम्न यात्राको लागि निजी प्रस्ताव तयार पार्नेछन्:",
    phName: "तेन्जिङ शेर्पा",
    phMonth: "असोज २०८३",
    phMessage: "निजी सवारी, गाइडको भाषा, होटल स्तर वा विशेष अनुरोध...",

    footerTagline: "इन्साइट नेपाल ट्राभल्स, ट्रेक्स एण्ड एक्सपिडिसन — नेपालका हिमाल, संस्कृति, खाना र साहसिक अनुभव प्रस्तुत गर्ने विद्यार्थी कक्षा परियोजना।",
    footerQuickLinks: "यात्रा संकलन",
    footerRegions: "लोकप्रिय यात्राहरू",
    footerAffiliations: "परियोजना विशेषता",
    footerRights: "© २०२६ इन्साइट नेपाल ट्राभल्स, ट्रेक्स एण्ड एक्सपिडिसन — नेपालको प्रतिनिधित्व गर्ने कक्षा परियोजना।"
  }
};
