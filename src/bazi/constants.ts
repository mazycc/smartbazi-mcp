export type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
export type Polarity = "yang" | "yin";
export type StemChar = "甲" | "乙" | "丙" | "丁" | "戊" | "己" | "庚" | "辛" | "壬" | "癸";
export type BranchChar =
  | "子"
  | "丑"
  | "寅"
  | "卯"
  | "辰"
  | "巳"
  | "午"
  | "未"
  | "申"
  | "酉"
  | "戌"
  | "亥";

export interface ElementMeta {
  key: ElementKey;
  en: string;
  zhTw: string;
  ja: string;
  color: string;
  bg: string;
  border: string;
  generates: ElementKey;
  controls: ElementKey;
  generatedBy: ElementKey;
  controlledBy: ElementKey;
}

export const ELEMENTS: Record<ElementKey, ElementMeta> = {
  wood: {
    key: "wood",
    en: "Wood",
    zhTw: "木",
    ja: "木",
    color: "#2E6F56",
    bg: "#E7F3EE",
    border: "#B7DACB",
    generates: "fire",
    controls: "earth",
    generatedBy: "water",
    controlledBy: "metal",
  },
  fire: {
    key: "fire",
    en: "Fire",
    zhTw: "火",
    ja: "火",
    color: "#B84233",
    bg: "#FBECE9",
    border: "#EBC0B8",
    generates: "earth",
    controls: "metal",
    generatedBy: "wood",
    controlledBy: "water",
  },
  earth: {
    key: "earth",
    en: "Earth",
    zhTw: "土",
    ja: "土",
    color: "#A3742B",
    bg: "#F8F0DF",
    border: "#E3CCA0",
    generates: "metal",
    controls: "water",
    generatedBy: "fire",
    controlledBy: "wood",
  },
  metal: {
    key: "metal",
    en: "Metal",
    zhTw: "金",
    ja: "金",
    color: "#55616D",
    bg: "#ECEFF2",
    border: "#CBD3DC",
    generates: "water",
    controls: "wood",
    generatedBy: "earth",
    controlledBy: "fire",
  },
  water: {
    key: "water",
    en: "Water",
    zhTw: "水",
    ja: "水",
    color: "#234F7A",
    bg: "#E7F0F8",
    border: "#B9D2E9",
    generates: "wood",
    controls: "fire",
    generatedBy: "metal",
    controlledBy: "earth",
  },
};

export const ELEMENT_ORDER: ElementKey[] = ["wood", "fire", "earth", "metal", "water"];

export interface StemInfo {
  char: StemChar;
  pinyin: string;
  element: ElementKey;
  polarity: Polarity;
  enName: string;
  zhTwName: string;
  jaName: string;
  jaReading: string;
  archetypeEn: string;
  archetypeZhTw: string;
  archetypeJa: string;
  summaryEn: string;
  summaryZhTw: string;
  summaryJa: string;
}

export const STEMS: Record<StemChar, StemInfo> = {
  甲: {
    char: "甲",
    pinyin: "Jia",
    element: "wood",
    polarity: "yang",
    enName: "Yang Wood",
    zhTwName: "甲木（陽木）",
    jaName: "甲（きのえ・陽木）",
    jaReading: "きのえ",
    archetypeEn: "The Towering Timber",
    archetypeZhTw: "參天大樹・正直擔當",
    archetypeJa: "真っすぐ伸びる大樹・向上心と誠実さ",
    summaryEn:
      "Upright, principled, and growth-driven. Prefers building lasting structures with clear long-term vision over short-term shortcuts.",
    summaryZhTw:
      "如棟樑大樹般重視原則與成長空間，做事有擔當、不輕易妥協，適合深耕長期事業並帶頭開創局面。",
    summaryJa:
      "一本芯が通った誠実な気質。目先の近道よりも長期的な成長と信頼構築を重んじ、責任ある立場で力を発揮しやすいタイプです。",
  },
  乙: {
    char: "乙",
    pinyin: "Yi",
    element: "wood",
    polarity: "yin",
    enName: "Yin Wood",
    zhTwName: "乙木（陰木）",
    jaName: "乙（きのと・陰木）",
    jaReading: "きのと",
    archetypeEn: "The Flexible Vine",
    archetypeZhTw: "花草藤蔓・柔韌善通",
    archetypeJa: "しなやかな草花・協調性と粘り強さ",
    summaryEn:
      "Adaptable, diplomatic, and quietly persistent. Thrives through networks, aesthetic judgment, and turning constraints into leverage.",
    summaryZhTw:
      "具柔韌身段與細膩審美，懂得順勢借力與協調人際，在變動環境中往往展現驚人的續航力與恢復力。",
    summaryJa:
      "柔らかな物腰と高い適応力を備えた気質。周囲との調和や人脈を活かしながら、逆境でも折れずに目標へ根を伸ばす粘り強さがあります。",
  },
  丙: {
    char: "丙",
    pinyin: "Bing",
    element: "fire",
    polarity: "yang",
    enName: "Yang Fire",
    zhTwName: "丙火（陽火）",
    jaName: "丙（ひのえ・陽火）",
    jaReading: "ひのえ",
    archetypeEn: "The Radiant Sun",
    archetypeZhTw: "麗日晴陽・熱情明朗",
    archetypeJa: "世界を照らす太陽・明朗さと発信力",
    summaryEn:
      "Warm, expressive, and catalytic. Naturally energizes rooms and teams, though pacing energy prevents burnout.",
    summaryZhTw:
      "性格開朗直爽、具感染力與舞台感，樂於分享資源與提攜他人，留意情緒節奏便能成為團隊的核心光源。",
    summaryJa:
      "明るく裏表のない情熱家。場を自然と華やかにし周囲を巻き込む発信力が強みですが、意識的な休息が持続力を高めます。",
  },
  丁: {
    char: "丁",
    pinyin: "Ding",
    element: "fire",
    polarity: "yin",
    enName: "Yin Fire",
    zhTwName: "丁火（陰火）",
    jaName: "丁（ひのと・陰火）",
    jaReading: "ひのと",
    archetypeEn: "The Hearth Flame",
    archetypeZhTw: "燭火燈光・細膩洞察",
    archetypeJa: "静かに灯る燭火・洞察力と美意識",
    summaryEn:
      "Perceptive, refined, and quietly intense. Excels at focused craft, mentorship, and reading subtle human dynamics.",
    summaryZhTw:
      "外柔內熱、觀察力敏銳，擅長在細節與專業領域持續發光，對文化、心理、設計與策略判斷極具天賦。",
    summaryJa:
      "穏やかな外見の内側に鋭い直感と情熱を秘めています。専門領域の探究や人の機微を読む力に優れ、丁寧な仕事で評価を得ます。",
  },
  戊: {
    char: "戊",
    pinyin: "Wu",
    element: "earth",
    polarity: "yang",
    enName: "Yang Earth",
    zhTwName: "戊土（陽土）",
    jaName: "戊（つちのえ・陽土）",
    jaReading: "つちのえ",
    archetypeEn: "The Mountain Ridge",
    archetypeZhTw: "高山厚土・沉穩守信",
    archetypeJa: "どっしりとした山岳・包容力と信頼感",
    summaryEn:
      "Grounded, dependable, and protective. Acts as an anchor during turbulence; benefits from deliberate openness to fresh ideas.",
    summaryZhTw:
      "氣度穩重、重視承諾與安全感，能扛起大型專案或家庭責任，適度接受新工具與外部建議能放大格局。",
    summaryJa:
      "揺るぎない安心感と広い度量を持つタイプ。大きな組織や家庭の要となりやすく、新しい視点を取り入れることで器がさらに広がります。",
  },
  己: {
    char: "己",
    pinyin: "Ji",
    element: "earth",
    polarity: "yin",
    enName: "Yin Earth",
    zhTwName: "己土（陰土）",
    jaName: "己（つちのと・陰土）",
    jaReading: "つちのと",
    archetypeEn: "The Fertile Garden",
    archetypeZhTw: "田園沃土・包容務實",
    archetypeJa: "豊かな田園の大地・実務力と育成力",
    summaryEn:
      "Resourceful, nurturing, and detail-oriented. Turns raw ingredients into organized systems and lasting personal relationships.",
    summaryZhTw:
      "心思縝密且善於整合資源，能默默把雜亂事務整理得井井有條，在實務營運與照顧夥伴上特別令人安心。",
    summaryJa:
      "きめ細やかな気配りと堅実な実務能力が魅力。バラバラな要素を整えて形にする力に長け、人や組織を育てる現場で信頼を集めます。",
  },
  庚: {
    char: "庚",
    pinyin: "Geng",
    element: "metal",
    polarity: "yang",
    enName: "Yang Metal",
    zhTwName: "庚金（陽金）",
    jaName: "庚（かのえ・陽金）",
    jaReading: "かのえ",
    archetypeEn: "The Forged Blade",
    archetypeZhTw: "剛健精鋼・果斷執行",
    archetypeJa: "鍛え抜かれた鋼鉄・決断力と突破力",
    summaryEn:
      "Decisive, direct, and justice-minded. Cuts through ambiguity fast and performs best when forged by real challenges.",
    summaryZhTw:
      "講求效率與是非分明，面對難題不拖泥帶水，越是在有挑戰與高標準的戰場越能淬鍊出不可取代的實力。",
    summaryJa:
      "白黒をはっきりつける潔さと行動力の持ち主。停滞した状況を切り開く突破力があり、高い目標に挑むほど持ち味が磨かれます。",
  },
  辛: {
    char: "辛",
    pinyin: "Xin",
    element: "metal",
    polarity: "yin",
    enName: "Yin Metal",
    zhTwName: "辛金（陰金）",
    jaName: "辛（かのと・陰金）",
    jaReading: "かのと",
    archetypeEn: "The Polished Jewel",
    archetypeZhTw: "珠玉金飾・精緻敏銳",
    archetypeJa: "研ぎ澄まされた宝石・洗練と審美眼",
    summaryEn:
      "Discerning, articulate, and quality-focused. Values craftsmanship, clarity, and recognition for distinctive taste.",
    summaryZhTw:
      "重視質感、分寸與自我價值，對細節與邏輯有獨到眼光，適合以專業品牌、顧問或高附加價值作品立足。",
    summaryJa:
      "繊細な感性と高い美意識、的確な言語化能力を兼備。専門性や品質へのこだわりを貫くことで、唯一無二のポジションを築けます。",
  },
  壬: {
    char: "壬",
    pinyin: "Ren",
    element: "water",
    polarity: "yang",
    enName: "Yang Water",
    zhTwName: "壬水（陽水）",
    jaName: "壬（みずのえ・陽水）",
    jaReading: "みずのえ",
    archetypeEn: "The Open Ocean",
    archetypeZhTw: "江河湖海・宏觀流動",
    archetypeJa: "雄大な大海・俯瞰力と変化への適応",
    summaryEn:
      "Strategic, restless, and wide-ranging. Sees macro currents early and excels when channeling momentum toward a clear shore.",
    summaryZhTw:
      "思維跳躍開闊、敢於跨界與承擔變動，對趨勢嗅覺敏銳，若能搭配紀律與落地節點，往往成就寬廣格局。",
    summaryJa:
      "スケールの大きな発想力と時代の流れを読む嗅覚を備えます。自由な環境や越境領域で伸びやすく、明確な到達点を設けると大きく結実します。",
  },
  癸: {
    char: "癸",
    pinyin: "Gui",
    element: "water",
    polarity: "yin",
    enName: "Yin Water",
    zhTwName: "癸水（陰水）",
    jaName: "癸（みずのと・陰水）",
    jaReading: "みずのと",
    archetypeEn: "The Morning Dew",
    archetypeZhTw: "雨露清泉・靈巧深思",
    archetypeJa: "潤す恵みの雨露・知性と深い共感力",
    summaryEn:
      "Intuitive, observant, and quietly persuasive. Penetrates complex problems gently and thrives in research, strategy, and healing.",
    summaryZhTw:
      "內心通透、善於傾聽與換位思考，能以柔和方式化解僵局，適合研究策劃、內容創作或深度諮詢型工作。",
    summaryJa:
      "静かな観察眼と柔らかな知性が持ち味。複雑な課題の本質を丁寧に見抜き、企画・研究・カウンセリングなど深い対話の場で光ります。",
  },
};

export const STEM_LIST: StemChar[] = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];

export interface BranchInfo {
  char: BranchChar;
  pinyin: string;
  zodiacEn: string;
  zodiacZhTw: string;
  zodiacJa: string;
  element: ElementKey;
  polarity: Polarity;
  hourRange: string;
  hiddenStems: Array<{ stem: StemChar; role: "main" | "middle" | "residual"; weight: number }>;
  season: "spring" | "summer" | "autumn" | "winter" | "earth-transition";
}

export const BRANCHES: Record<BranchChar, BranchInfo> = {
  子: {
    char: "子",
    pinyin: "Zi",
    zodiacEn: "Rat",
    zodiacZhTw: "鼠",
    zodiacJa: "ね（鼠）",
    element: "water",
    polarity: "yang",
    hourRange: "23:00–01:00",
    hiddenStems: [{ stem: "癸", role: "main", weight: 1.0 }],
    season: "winter",
  },
  丑: {
    char: "丑",
    pinyin: "Chou",
    zodiacEn: "Ox",
    zodiacZhTw: "牛",
    zodiacJa: "うし（牛）",
    element: "earth",
    polarity: "yin",
    hourRange: "01:00–03:00",
    hiddenStems: [
      { stem: "己", role: "main", weight: 0.6 },
      { stem: "癸", role: "middle", weight: 0.3 },
      { stem: "辛", role: "residual", weight: 0.1 },
    ],
    season: "earth-transition",
  },
  寅: {
    char: "寅",
    pinyin: "Yin",
    zodiacEn: "Tiger",
    zodiacZhTw: "虎",
    zodiacJa: "とら（虎）",
    element: "wood",
    polarity: "yang",
    hourRange: "03:00–05:00",
    hiddenStems: [
      { stem: "甲", role: "main", weight: 0.6 },
      { stem: "丙", role: "middle", weight: 0.3 },
      { stem: "戊", role: "residual", weight: 0.1 },
    ],
    season: "spring",
  },
  卯: {
    char: "卯",
    pinyin: "Mao",
    zodiacEn: "Rabbit",
    zodiacZhTw: "兔",
    zodiacJa: "う（兎）",
    element: "wood",
    polarity: "yin",
    hourRange: "05:00–07:00",
    hiddenStems: [{ stem: "乙", role: "main", weight: 1.0 }],
    season: "spring",
  },
  辰: {
    char: "辰",
    pinyin: "Chen",
    zodiacEn: "Dragon",
    zodiacZhTw: "龍",
    zodiacJa: "たつ（龍）",
    element: "earth",
    polarity: "yang",
    hourRange: "07:00–09:00",
    hiddenStems: [
      { stem: "戊", role: "main", weight: 0.6 },
      { stem: "乙", role: "middle", weight: 0.3 },
      { stem: "癸", role: "residual", weight: 0.1 },
    ],
    season: "earth-transition",
  },
  巳: {
    char: "巳",
    pinyin: "Si",
    zodiacEn: "Snake",
    zodiacZhTw: "蛇",
    zodiacJa: "み（蛇）",
    element: "fire",
    polarity: "yin",
    hourRange: "09:00–11:00",
    hiddenStems: [
      { stem: "丙", role: "main", weight: 0.6 },
      { stem: "庚", role: "middle", weight: 0.3 },
      { stem: "戊", role: "residual", weight: 0.1 },
    ],
    season: "summer",
  },
  午: {
    char: "午",
    pinyin: "Wu",
    zodiacEn: "Horse",
    zodiacZhTw: "馬",
    zodiacJa: "うま（馬）",
    element: "fire",
    polarity: "yang",
    hourRange: "11:00–13:00",
    hiddenStems: [
      { stem: "丁", role: "main", weight: 0.7 },
      { stem: "己", role: "middle", weight: 0.3 },
    ],
    season: "summer",
  },
  未: {
    char: "未",
    pinyin: "Wei",
    zodiacEn: "Goat",
    zodiacZhTw: "羊",
    zodiacJa: "ひつじ（羊）",
    element: "earth",
    polarity: "yin",
    hourRange: "13:00–15:00",
    hiddenStems: [
      { stem: "己", role: "main", weight: 0.6 },
      { stem: "丁", role: "middle", weight: 0.3 },
      { stem: "乙", role: "residual", weight: 0.1 },
    ],
    season: "earth-transition",
  },
  申: {
    char: "申",
    pinyin: "Shen",
    zodiacEn: "Monkey",
    zodiacZhTw: "猴",
    zodiacJa: "さる（猿）",
    element: "metal",
    polarity: "yang",
    hourRange: "15:00–17:00",
    hiddenStems: [
      { stem: "庚", role: "main", weight: 0.6 },
      { stem: "壬", role: "middle", weight: 0.3 },
      { stem: "戊", role: "residual", weight: 0.1 },
    ],
    season: "autumn",
  },
  酉: {
    char: "酉",
    pinyin: "You",
    zodiacEn: "Rooster",
    zodiacZhTw: "雞",
    zodiacJa: "とり（鶏）",
    element: "metal",
    polarity: "yin",
    hourRange: "17:00–19:00",
    hiddenStems: [{ stem: "辛", role: "main", weight: 1.0 }],
    season: "autumn",
  },
  戌: {
    char: "戌",
    pinyin: "Xu",
    zodiacEn: "Dog",
    zodiacZhTw: "狗",
    zodiacJa: "いぬ（犬）",
    element: "earth",
    polarity: "yang",
    hourRange: "19:00–21:00",
    hiddenStems: [
      { stem: "戊", role: "main", weight: 0.6 },
      { stem: "辛", role: "middle", weight: 0.3 },
      { stem: "丁", role: "residual", weight: 0.1 },
    ],
    season: "earth-transition",
  },
  亥: {
    char: "亥",
    pinyin: "Hai",
    zodiacEn: "Pig",
    zodiacZhTw: "豬",
    zodiacJa: "いのしし（猪）",
    element: "water",
    polarity: "yin",
    hourRange: "21:00–23:00",
    hiddenStems: [
      { stem: "壬", role: "main", weight: 0.7 },
      { stem: "甲", role: "middle", weight: 0.3 },
    ],
    season: "winter",
  },
};

export const BRANCH_LIST: BranchChar[] = [
  "子",
  "丑",
  "寅",
  "卯",
  "辰",
  "巳",
  "午",
  "未",
  "申",
  "酉",
  "戌",
  "亥",
];

export type TenGodCode = "F" | "RW" | "EG" | "HO" | "IW" | "DW" | "7K" | "DO" | "IR" | "DR";

export interface TenGodMeta {
  code: TenGodCode;
  en: string;
  zhTw: string;
  /** Authentic Japanese Shichu Suimei 通変星 names (e.g. 偏官, 印綬) */
  ja: string;
  categoryEn: "Companion" | "Output" | "Wealth" | "Power" | "Resource";
  categoryZhTw: "比劫" | "食傷" | "財星" | "官殺" | "印星";
  categoryJa: "比劫星" | "食傷星" | "財星" | "官星" | "印星";
}

export const TEN_GODS: Record<TenGodCode, TenGodMeta> = {
  F: { code: "F", en: "Friend", zhTw: "比肩", ja: "比肩", categoryEn: "Companion", categoryZhTw: "比劫", categoryJa: "比劫星" },
  RW: { code: "RW", en: "Rob Wealth", zhTw: "劫財", ja: "劫財", categoryEn: "Companion", categoryZhTw: "比劫", categoryJa: "比劫星" },
  EG: { code: "EG", en: "Eating God", zhTw: "食神", ja: "食神", categoryEn: "Output", categoryZhTw: "食傷", categoryJa: "食傷星" },
  HO: { code: "HO", en: "Hurting Officer", zhTw: "傷官", ja: "傷官", categoryEn: "Output", categoryZhTw: "食傷", categoryJa: "食傷星" },
  IW: { code: "IW", en: "Indirect Wealth", zhTw: "偏財", ja: "偏財", categoryEn: "Wealth", categoryZhTw: "財星", categoryJa: "財星" },
  DW: { code: "DW", en: "Direct Wealth", zhTw: "正財", ja: "正財", categoryEn: "Wealth", categoryZhTw: "財星", categoryJa: "財星" },
  "7K": { code: "7K", en: "Seven Killings", zhTw: "七殺", ja: "偏官", categoryEn: "Power", categoryZhTw: "官殺", categoryJa: "官星" },
  DO: { code: "DO", en: "Direct Officer", zhTw: "正官", ja: "正官", categoryEn: "Power", categoryZhTw: "官殺", categoryJa: "官星" },
  IR: { code: "IR", en: "Indirect Resource", zhTw: "偏印", ja: "偏印", categoryEn: "Resource", categoryZhTw: "印星", categoryJa: "印星" },
  DR: { code: "DR", en: "Direct Resource", zhTw: "正印", ja: "印綬", categoryEn: "Resource", categoryZhTw: "印星", categoryJa: "印星" },
};

export function getTenGod(dayStem: StemChar, targetStem: StemChar): TenGodMeta {
  const dm = STEMS[dayStem];
  const tg = STEMS[targetStem];
  const samePol = dm.polarity === tg.polarity;
  const dmEl = ELEMENTS[dm.element];

  if (tg.element === dm.element) {
    return samePol ? TEN_GODS.F : TEN_GODS.RW;
  }
  if (tg.element === dmEl.generates) {
    return samePol ? TEN_GODS.EG : TEN_GODS.HO;
  }
  if (tg.element === dmEl.controls) {
    return samePol ? TEN_GODS.IW : TEN_GODS.DW;
  }
  if (tg.element === dmEl.controlledBy) {
    return samePol ? TEN_GODS["7K"] : TEN_GODS.DO;
  }
  return samePol ? TEN_GODS.IR : TEN_GODS.DR;
}

export interface LifeStageMeta {
  zhTw: string;
  /** Authentic Japanese Shichu Suimei 十二運 names (e.g. 建禄, 冠帯, 絶) */
  ja: string;
  en: string;
  strength: "peak" | "rising" | "resting" | "fading";
}

const LIFE_STAGES: LifeStageMeta[] = [
  { zhTw: "長生", ja: "長生", en: "Growth", strength: "rising" },
  { zhTw: "沐浴", ja: "沐浴", en: "Bath", strength: "rising" },
  { zhTw: "冠帶", ja: "冠帯", en: "Crown", strength: "rising" },
  { zhTw: "臨官", ja: "建禄", en: "Prosperity", strength: "peak" },
  { zhTw: "帝旺", ja: "帝旺", en: "Peak", strength: "peak" },
  { zhTw: "衰", ja: "衰", en: "Decline", strength: "resting" },
  { zhTw: "病", ja: "病", en: "Weakening", strength: "resting" },
  { zhTw: "死", ja: "死", en: "Stillness", strength: "fading" },
  { zhTw: "墓", ja: "墓", en: "Storage", strength: "resting" },
  { zhTw: "絕", ja: "絶", en: "Reset", strength: "fading" },
  { zhTw: "胎", ja: "胎", en: "Conception", strength: "rising" },
  { zhTw: "養", ja: "養", en: "Nurturing", strength: "rising" },
];

const GROWTH_START: Record<StemChar, { startIndex: number; dir: 1 | -1 }> = {
  甲: { startIndex: 11, dir: 1 },
  乙: { startIndex: 6, dir: -1 },
  丙: { startIndex: 2, dir: 1 },
  丁: { startIndex: 9, dir: -1 },
  戊: { startIndex: 2, dir: 1 },
  己: { startIndex: 9, dir: -1 },
  庚: { startIndex: 5, dir: 1 },
  辛: { startIndex: 0, dir: -1 },
  壬: { startIndex: 8, dir: 1 },
  癸: { startIndex: 3, dir: -1 },
};

export function getLifeStage(dayStem: StemChar, branch: BranchChar): LifeStageMeta {
  const bIdx = BRANCH_LIST.indexOf(branch);
  const { startIndex, dir } = GROWTH_START[dayStem];
  const offset = (((bIdx - startIndex) * dir) % 12 + 12) % 12;
  return LIFE_STAGES[offset];
}

const NAYIN_PAIRS: Array<{ zhTw: string; ja: string; en: string }> = [
  { zhTw: "海中金", ja: "海中金", en: "Sea Metal" },
  { zhTw: "爐中火", ja: "炉中火", en: "Furnace Fire" },
  { zhTw: "大林木", ja: "大林木", en: "Forest Wood" },
  { zhTw: "路旁土", ja: "路傍土", en: "Roadside Earth" },
  { zhTw: "劍鋒金", ja: "剣鋒金", en: "Sword-Edge Metal" },
  { zhTw: "山頭火", ja: "山頭火", en: "Volcano Fire" },
  { zhTw: "澗下水", ja: "澗下水", en: "Ravine Water" },
  { zhTw: "城頭土", ja: "城頭土", en: "Fortress Earth" },
  { zhTw: "白蠟金", ja: "白蠟金", en: "White Wax Metal" },
  { zhTw: "楊柳木", ja: "楊柳木", en: "Willow Wood" },
  { zhTw: "泉中水", ja: "泉中水", en: "Spring Water" },
  { zhTw: "屋上土", ja: "屋上土", en: "Rooftop Earth" },
  { zhTw: "霹靂火", ja: "霹靂火", en: "Thunderbolt Fire" },
  { zhTw: "松柏木", ja: "松柏木", en: "Pine & Cypress Wood" },
  { zhTw: "長流水", ja: "長流水", en: "Long River Water" },
  { zhTw: "沙中金", ja: "砂中金", en: "Sand Metal" },
  { zhTw: "山下火", ja: "山下火", en: "Foothill Fire" },
  { zhTw: "平地木", ja: "平地木", en: "Plains Wood" },
  { zhTw: "壁上土", ja: "壁上土", en: "Wall Earth" },
  { zhTw: "金箔金", ja: "金箔金", en: "Gold Foil Metal" },
  { zhTw: "覆燈火", ja: "覆燈火", en: "Lantern Fire" },
  { zhTw: "天河水", ja: "天河水", en: "Milky Way Water" },
  { zhTw: "大驛土", ja: "大駅土", en: "Post-Road Earth" },
  { zhTw: "釵釧金", ja: "釵釧金", en: "Hairpin Metal" },
  { zhTw: "桑柘木", ja: "桑柘木", en: "Mulberry Wood" },
  { zhTw: "大溪水", ja: "大渓水", en: "Canyon Stream Water" },
  { zhTw: "沙中土", ja: "砂中土", en: "Desert Sand Earth" },
  { zhTw: "天上火", ja: "天上火", en: "Celestial Fire" },
  { zhTw: "石榴木", ja: "石榴木", en: "Pomegranate Wood" },
  { zhTw: "大海水", ja: "大海水", en: "Great Ocean Water" },
];

export function getNaYin(
  stem: StemChar,
  branch: BranchChar
): { zhTw: string; ja: string; en: string } {
  const sIdx = STEM_LIST.indexOf(stem);
  const bIdx = BRANCH_LIST.indexOf(branch);
  let jiaZiIdx = 0;
  for (let i = 0; i < 60; i++) {
    if (i % 10 === sIdx && i % 12 === bIdx) {
      jiaZiIdx = i;
      break;
    }
  }
  return NAYIN_PAIRS[Math.floor(jiaZiIdx / 2)];
}

export function toTraditionalLunarLabel(raw: string): string {
  return raw
    .replace(/闰/g, "閏")
    .replace(/腊/g, "臘")
    .replace(/〇/g, "零")
    .replace(/惊蛰/g, "驚蟄")
    .replace(/谷雨/g, "穀雨")
    .replace(/小满/g, "小滿")
    .replace(/芒种/g, "芒種")
    .replace(/处暑/g, "處暑");
}
