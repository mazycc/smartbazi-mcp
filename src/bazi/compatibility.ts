import { calculateBaZiChart, type BaZiChartResult, type BaZiInput } from "./calculator";
import {
  ELEMENTS,
  STEMS,
  type BranchChar,
  type ElementKey,
  type StemChar,
} from "./constants";

export interface CompatibilityDimension {
  key: "dayMaster" | "spousePalace" | "elements" | "longTerm";
  titleEn: string;
  titleZhTw: string;
  titleJa: string;
  score: number; // 0..100
  badgeEn: string;
  badgeZhTw: string;
  badgeJa: string;
  detailEn: string;
  detailZhTw: string;
  detailJa: string;
}

export interface BaZiCompatibilityResult {
  chartA: BaZiChartResult;
  chartB: BaZiChartResult;
  overallScore: number;
  tierEn: string;
  tierZhTw: string;
  tierJa: string;
  headlineEn: string;
  headlineZhTw: string;
  headlineJa: string;
  dimensions: CompatibilityDimension[];
  mutualSupply: {
    aSuppliesB: ElementKey[];
    bSuppliesA: ElementKey[];
  };
}

const STEM_FIVE_COMBINATIONS: Array<[StemChar, StemChar, ElementKey, string, string, string]> = [
  ["甲", "己", "earth", "Earth of Integrity (Jia–Ji Combination)", "甲己中正合化土", "甲己干合（中正の合・土化）"],
  ["乙", "庚", "metal", "Metal of Loyalty (Yi–Geng Combination)", "乙庚仁義合化金", "乙庚干合（仁義の合・金化）"],
  ["丙", "辛", "water", "Water of Magnetism (Bing–Xin Combination)", "丙辛威制合化水", "丙辛干合（威制の合・水化）"],
  ["丁", "壬", "wood", "Wood of Devotion (Ding–Ren Combination)", "丁壬淫匿合化木", "丁壬干合（親和の合・木化）"],
  ["戊", "癸", "fire", "Fire of Resonance (Wu–Gui Combination)", "戊癸無情合化火", "戊癸干合（情熱の合・火化）"],
];

const BRANCH_SIX_HARMONIES: Array<[BranchChar, BranchChar]> = [
  ["子", "丑"],
  ["寅", "亥"],
  ["卯", "戌"],
  ["辰", "酉"],
  ["巳", "申"],
  ["午", "未"],
];

const BRANCH_THREE_HARMONIES: Array<[BranchChar, BranchChar, BranchChar]> = [
  ["申", "子", "辰"],
  ["亥", "卯", "未"],
  ["寅", "午", "戌"],
  ["巳", "酉", "丑"],
];

const BRANCH_SIX_CLASHES: Array<[BranchChar, BranchChar]> = [
  ["子", "午"],
  ["丑", "未"],
  ["寅", "申"],
  ["卯", "酉"],
  ["辰", "戌"],
  ["巳", "亥"],
];

const BRANCH_SIX_HARMS: Array<[BranchChar, BranchChar]> = [
  ["子", "未"],
  ["丑", "午"],
  ["寅", "巳"],
  ["卯", "辰"],
  ["申", "亥"],
  ["酉", "戌"],
];

function pairMatches<T>(a: T, b: T, pairs: Array<[T, T]>): boolean {
  return pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

function inSameTriad(a: BranchChar, b: BranchChar): boolean {
  if (a === b) return false;
  return BRANCH_THREE_HARMONIES.some((triad) => triad.includes(a) && triad.includes(b));
}

export function calculateBaZiCompatibility(
  personA: BaZiInput,
  personB: BaZiInput
): BaZiCompatibilityResult {
  const chartA = calculateBaZiChart(personA);
  const chartB = calculateBaZiChart(personB);

  // 1. Day Master Stem Interaction (天干五合 / 相生 / 比和 / 相剋)
  const dmA = chartA.dayMaster.stem;
  const dmB = chartB.dayMaster.stem;
  const elA = STEMS[dmA].element;
  const elB = STEMS[dmB].element;

  const fiveCombo = STEM_FIVE_COMBINATIONS.find(
    ([x, y]) => (x === dmA && y === dmB) || (x === dmB && y === dmA)
  );

  let dmScore = 72;
  let dmBadgeEn = "Balanced Autonomy";
  let dmBadgeZh = "獨立互動";
  let dmBadgeJa = "独立した関係";
  let dmDetailEn = "";
  let dmDetailZh = "";
  let dmDetailJa = "";

  if (fiveCombo) {
    dmScore = 94;
    dmBadgeEn = "Five Stem Combination (五合)";
    dmBadgeZh = fiveCombo[4];
    dmBadgeJa = fiveCombo[5];
    dmDetailEn = `${STEMS[dmA].enName} (${dmA}) and ${STEMS[dmB].enName} (${dmB}) form a rare classical ${fiveCombo[3]}. Attraction and intuitive rapport tend to develop rapidly, with natural emotional pull.`;
    dmDetailZh = `雙方日主「${dmA}」與「${dmB}」形成古典命理中的「${fiveCombo[4]}」，屬於極具默契與磁場吸引力的組合，相處上容易一拍即合、願意為了共同目標調整步調。`;
    dmDetailJa = `二人の日干「${dmA}」と「${dmB}」は四柱推命で重視される「${fiveCombo[5]}」を形成します。初対面から強く惹かれ合いやすく、互いのために自然と歩幅を合わせられる縁の深い相性です。`;
  } else if (ELEMENTS[elA].generates === elB || ELEMENTS[elB].generates === elA) {
    const giver = ELEMENTS[elA].generates === elB ? `Person A (${dmA})` : `Person B (${dmB})`;
    const giverZh = ELEMENTS[elA].generates === elB ? `甲方（${dmA}）` : `乙方（${dmB}）`;
    const giverJa = ELEMENTS[elA].generates === elB ? `お一人目（${dmA}）` : `お相手（${dmB}）`;
    dmScore = 86;
    dmBadgeEn = "Productive Cycle (相生)";
    dmBadgeZh = "五行相生";
    dmBadgeJa = "五行相生（支え合い）";
    dmDetailEn = `${STEMS[dmA].enName} and ${STEMS[dmB].enName} sit in a nourishing generating cycle, with ${giver} naturally encouraging the other's confidence and momentum.`;
    dmDetailZh = `雙方日主呈五行相生格局，由${giverZh}自然滋養並帶動對方的想法與行動力，日常溝通順暢且具正向支持感。`;
    dmDetailJa = `二人の日干は五行が巡る「相生」の関係にあり、${giverJa}が相手の自信や行動力を無理なく引き立てます。日常の会話も前向きに弾みやすい組み合わせです。`;
  } else if (elA === elB) {
    dmScore = 78;
    dmBadgeEn = "Kindred Element (比和)";
    dmBadgeZh = "同氣比和";
    dmBadgeJa = "同気比和（同志タイプ）";
    dmDetailEn = `Both Day Masters share the ${ELEMENTS[elA].en} element (${dmA} & ${dmB}). You speak the same instinctual language; clear role division keeps friendly rivalry constructive.`;
    dmDetailZh = `兩位日主同屬「${ELEMENTS[elA].zhTw}」氣，核心價值觀與生活節奏高度相近，容易成為彼此懂事的夥伴，只要分工明確就能減少固執僵持。`;
    dmDetailJa = `二人の日干はいずれも「${ELEMENTS[elA].ja}」の気質を共有しています。価値観やテンポが近く良き理解者になりやすい反面、役割分担を明確にすると意地の張り合いを防げます。`;
  } else {
    // Controlling cycle
    const samePol = STEMS[dmA].polarity === STEMS[dmB].polarity;
    dmScore = samePol ? 64 : 74;
    dmBadgeEn = samePol ? "Dynamic Tension (相剋)" : "Complementary Contrast";
    dmBadgeZh = samePol ? "剛柔磨合（相剋）" : "陰陽互制・張力互補";
    dmBadgeJa = samePol ? "相剋（刺激と成長）" : "陰陽の対比・補完関係";
    dmDetailEn = `${STEMS[dmA].enName} (${dmA}) and ${STEMS[dmB].enName} (${dmB}) interact through a controlling cycle. This creates strong growth tension and complementary perspectives when paired with deliberate listening.`;
    dmDetailZh = `雙方日主呈「${ELEMENTS[elA].zhTw}」與「${ELEMENTS[elB].zhTw}」相剋互動，相處帶有鮮明性格張力與互相提醒的效果；懂得尊重界線與留白，反而能激發彼此成長。`;
    dmDetailJa = `日干どうしが「${ELEMENTS[elA].ja}」と「${ELEMENTS[elB].ja}」の相剋関係にあり、異なる視点から刺激を与え合う相性です。境界線を尊重し丁寧に言葉を重ねることで、互いに大きく成長できます。`;
  }

  // 2. Day Branch Spouse Palace Interaction (日支夫妻宮六合 / 三合 / 六沖 / 相害)
  const spA = chartA.pillars.day.branch;
  const spB = chartB.pillars.day.branch;

  let spScore = 76;
  let spBadgeEn = "Steady Domestic Rhythm";
  let spBadgeZh = "平和安穩";
  let spBadgeJa = "穏やかな生活リズム";
  let spDetailEn = "";
  let spDetailZh = "";
  let spDetailJa = "";

  if (pairMatches(spA, spB, BRANCH_SIX_HARMONIES)) {
    spScore = 95;
    spBadgeEn = "Six Harmony (夫妻宮六合)";
    spBadgeZh = "日支六合";
    spBadgeJa = "日支支合（強い結びつき）";
    spDetailEn = `Spouse Palaces ${spA} and ${spB} form a classical Six Harmony (Liu He), signaling domestic warmth, emotional safety, and strong willingness to compromise in daily life.`;
    spDetailZh = `雙方日支夫妻宮「${spA}」與「${spB}」構成「六合」，代表生活習慣與親密相處磁場契合，遇到摩擦也較容易用柔和方式收尾。`;
    spDetailJa = `二人の配偶者宮（日支）「${spA}」と「${spB}」が「支合」を形成します。生活感覚や安心感の波長が合いやすく、意見が食い違っても穏やかに歩み寄りやすい好相性です。`;
  } else if (inSameTriad(spA, spB)) {
    spScore = 88;
    spBadgeEn = "Three Harmony Affinity (半合)";
    spBadgeZh = "日支三合相助";
    spBadgeJa = "日支三合（チームワーク良好）";
    spDetailEn = `Spouse Palaces ${spA} and ${spB} belong to the same Three Harmony triad, reinforcing shared long-term lifestyle priorities and team cohesion.`;
    spDetailZh = `雙方夫妻宮「${spA}」與「${spB}」同屬三合局，對家庭藍圖、財務規劃與長期經營具有高度共識，越久越能看出團隊默契。`;
    spDetailJa = `二人の配偶者宮「${spA}」と「${spB}」は同じ三合局に属し、将来設計や家計の考え方など長期的なパートナーシップで息の合ったチームワークを発揮します。`;
  } else if (pairMatches(spA, spB, BRANCH_SIX_CLASHES)) {
    spScore = 54;
    spBadgeEn = "Six Clash (夫妻宮六沖)";
    spBadgeZh = "日支六沖（需重溝通）";
    spBadgeJa = "日支冲（距離感の工夫が鍵）";
    spDetailEn = `Spouse Palaces ${spA} and ${spB} form a Six Clash (Liu Chong). Daily rhythms and stress responses move in opposite directions; intentional communication rituals and personal space turn friction into dynamism.`;
    spDetailZh = `雙方夫妻宮「${spA}」與「${spB}」構成「六沖」，代表在生活作息或壓力反應上較容易正面碰撞；並非不能長久，而是需要提早約定溝通規則與適度個人空間（小別勝新婚）。`;
    spDetailJa = `二人の配偶者宮「${spA}」と「${spB}」が「冲」の関係にあります。生活ペースやストレス時の反応が対極になりやすいため、一人の時間や対話のルールを早めに共有すると関係が長続きします。`;
  } else if (pairMatches(spA, spB, BRANCH_SIX_HARMS)) {
    spScore = 62;
    spBadgeEn = "Subtle Friction (相害)";
    spBadgeZh = "日支相害（留心誤解）";
    spBadgeJa = "日支害（すれ違いに注意）";
    spDetailEn = `Spouse Palaces ${spA} and ${spB} carry a Six Harm interaction, meaning small unspoken expectations can accumulate if left unvoiced. Direct, low-ego check-ins prevent resentment.`;
    spDetailZh = `雙方夫妻宮「${spA}」與「${spB}」有相害之象，容易因細節期待沒說開而累積委屈，養成定期坦誠對話的習慣即可大幅化解。`;
    spDetailJa = `配偶者宮「${spA}」と「${spB}」に「害」の作用が見られます。小さな期待を飲み込むと誤解が溜まりやすいため、こまめに素直な気持ちを言葉にすることが円満の秘訣です。`;
  } else if (spA === spB) {
    spScore = 80;
    spBadgeEn = "Mirrored Palace (日支同宮)";
    spBadgeZh = "日支同氣";
    spBadgeJa = "日支同一（居心地の良さ）";
    spDetailEn = `Identical Spouse Palaces (${spA}) create immediate familiarity in home lifestyle and comfort habits; balancing shared routines with fresh experiences keeps vitality high.`;
    spDetailZh = `雙方夫妻宮同為「${spA}」，日常步調與居家偏好相當接近，相處自在少拘束，適度安排新體驗可為關係保鮮。`;
    spDetailJa = `二人の配偶者宮が同じ「${spA}」で、暮らしの心地よさや休日の過ごし方が自然と一致します。安心感が高い一方、時おり新しい体験を取り入れると新鮮さが保てます。`;
  } else {
    spDetailEn = `Spouse Palaces ${spA} and ${spB} sit free of major clashes or harms, offering a calm, drama-free foundation where relationship quality depends cleanly on shared choices.`;
    spDetailZh = `雙方夫妻宮「${spA}」與「${spB}」無刑沖破害，相處基調平實安穩、少有劇烈內耗，能靠日常累積穩定感情厚度。`;
    spDetailJa = `配偶者宮「${spA}」と「${spB}」の間に大きな冲・害はなく、激しい波風の立ちにくい穏やかな土台です。日々の積み重ねで着実に信頼を深められます。`;
  }

  // 3. Five Elements Useful God Complementarity (五行喜用神互補)
  const aAbundant = chartA.fiveElements.filter((e) => e.percentage >= 22).map((e) => e.element);
  const bAbundant = chartB.fiveElements.filter((e) => e.percentage >= 22).map((e) => e.element);

  const aSuppliesB = chartB.dayMaster.favorableElements.filter((el) => aAbundant.includes(el));
  const bSuppliesA = chartA.dayMaster.favorableElements.filter((el) => bAbundant.includes(el));

  const totalMatches = aSuppliesB.length + bSuppliesA.length;
  const elScore = Math.min(96, 62 + totalMatches * 11);
  const elBadgeEn =
    totalMatches >= 3
      ? "Mutual Elemental Nourishment"
      : totalMatches >= 1
        ? "Partial Elemental Support"
        : "Independent Elemental Profiles";
  const elBadgeZh =
    totalMatches >= 3 ? "喜用神雙向高度互補" : totalMatches >= 1 ? "五行部分互補" : "各自獨立型配置";
  const elBadgeJa =
    totalMatches >= 3
      ? "喜神・用神の双方向補完"
      : totalMatches >= 1
        ? "五行の部分補完"
        : "独立した五行バランス";

  const fmtListEn = (arr: ElementKey[]) =>
    arr.length ? arr.map((e) => ELEMENTS[e].en).join(" & ") : "balanced support";
  const fmtListZh = (arr: ElementKey[]) =>
    arr.length ? arr.map((e) => ELEMENTS[e].zhTw).join("、") : "穩定氣場";
  const fmtListJa = (arr: ElementKey[]) =>
    arr.length ? arr.map((e) => ELEMENTS[e].ja).join("・") : "穏やかな安定気";

  const elDetailEn =
    totalMatches > 0
      ? `Person A's chart naturally supplies ${fmtListEn(aSuppliesB)} toward Person B's favorable elements, while Person B contributes ${fmtListEn(bSuppliesA)} for Person A.`
      : `Both charts emphasize similar elemental distributions rather than opposite poles, meaning external lifestyle habits and shared timing matter more than automatic chemical contrast.`;
  const elDetailZh =
    totalMatches > 0
      ? `甲方命盤的強旺五行能為乙方補進喜用神「${fmtListZh(aSuppliesB)}」，乙方亦能回饋甲方所需的「${fmtListZh(bSuppliesA)}」，長期相處具彼此旺運加乘效果。`
      : `雙方五行分佈較為相近，彼此較像並肩作戰的同溫層夥伴，建議透過共同生活環境與作息調整來補足雙方共同缺少的五行能量。`;
  const elDetailJa =
    totalMatches > 0
      ? `お一人目の命式は相手の喜神・用神である「${fmtListJa(aSuppliesB)}」を補い、お相手もお一人目に必要な「${fmtListJa(bSuppliesA)}」を自然にもたらします。一緒に過ごすほど運気を底上げしやすい組み合わせです。`
      : `二人の五行配分は近い傾向にあり、正反対で補うというより同じ目線で歩む同志型です。共通して控えめな五行を生活環境や趣味で取り入れると調和が高まります。`;

  // 4. Year & Month Background Harmony (年柱月柱家庭與價值觀契合度)
  const yrA = chartA.pillars.year.branch;
  const yrB = chartB.pillars.year.branch;
  const moA = chartA.pillars.month.branch;
  const moB = chartB.pillars.month.branch;

  let bgScore = 76;
  if (pairMatches(yrA, yrB, BRANCH_SIX_HARMONIES) || inSameTriad(yrA, yrB)) bgScore += 10;
  if (pairMatches(moA, moB, BRANCH_SIX_HARMONIES) || inSameTriad(moA, moB)) bgScore += 8;
  if (pairMatches(yrA, yrB, BRANCH_SIX_CLASHES)) bgScore -= 8;
  if (pairMatches(moA, moB, BRANCH_SIX_CLASHES)) bgScore -= 8;
  bgScore = Math.max(52, Math.min(95, bgScore));

  const bgBadgeEn = bgScore >= 84 ? "Aligned Family & Career Values" : bgScore >= 70 ? "Workable Alignment" : "Different Upbringing Rhythms";
  const bgBadgeZh = bgScore >= 84 ? "家風與事業節奏契合" : bgScore >= 70 ? "社會觀念平順磨合" : "原生背景差異較明顯";
  const bgBadgeJa =
    bgScore >= 84
      ? "家庭観・仕事観が調和"
      : bgScore >= 70
        ? "価値観を擦り合わせやすい"
        : "育った環境の差に配慮";
  const bgDetailEn = `Comparing Year Pillars (${chartA.pillars.year.ganZhi} vs ${chartB.pillars.year.ganZhi}) and Month Pillars (${chartA.pillars.month.ganZhi} vs ${chartB.pillars.month.ganZhi}) evaluates family expectations, work-life pacing, and social compatibility beyond surface romance.`;
  const bgDetailZh = `綜合比對雙方年柱（${chartA.pillars.year.ganZhi} 與 ${chartB.pillars.year.ganZhi}）及月柱提綱（${chartA.pillars.month.ganZhi} 與 ${chartB.pillars.month.ganZhi}），可看出雙方在原生家庭觀念、職涯節奏與社交圈上的相容程度。`;
  const bgDetailJa = `二人の年柱（${chartA.pillars.year.ganZhi} と ${chartB.pillars.year.ganZhi}）および月柱（${chartA.pillars.month.ganZhi} と ${chartB.pillars.month.ganZhi}）を照合し、育った家庭観・仕事への向き合い方・社会的な距離感の相性を評価しています。`;

  // Weighted overall score (Spouse Palace 32%, Useful God Elements 28%, Day Master 25%, Family/Values 15%)
  const overallScore = Math.round(
    spScore * 0.32 + elScore * 0.28 + dmScore * 0.25 + bgScore * 0.15
  );

  let tierEn: string;
  let tierZhTw: string;
  let tierJa: string;
  let headlineEn: string;
  let headlineZhTw: string;
  let headlineJa: string;
  if (overallScore >= 85) {
    tierEn = "High-Resonance Partnership";
    tierZhTw = "上等契合・相輔相成";
    tierJa = "非常に高い調和・相乗効果タイプ";
    headlineEn = "Strong structural harmony across emotional chemistry, domestic rhythm, and elemental balance.";
    headlineZhTw = "雙方在日主互動、夫妻宮氣場與喜用神互補上均表現亮眼，適合建立深度信任與長期共同規劃。";
    headlineJa = "日干の結びつき・配偶者宮の波長・五行の補完いずれも高水準で、深い信頼関係と長期的な歩みを築きやすい相性です。";
  } else if (overallScore >= 74) {
    tierEn = "Constructive & Balanced Match";
    tierZhTw = "穩健互補・日久生情";
    tierJa = "堅実なバランス型・信頼を深める相性";
    headlineEn = "Solid foundational compatibility with clear areas where complementary traits strengthen the partnership.";
    headlineZhTw = "整體命盤基礎穩健，既有良好默契也保留各自成長空間，透過穩定溝通能越處越順。";
    headlineJa = "命式全体の土台が安定しており、互いの違いが良い補完材料になります。対話を重ねるほど結びつきが強まる堅実な組み合わせです。";
  } else {
    tierEn = "Growth-Oriented Dynamic";
    tierZhTw = "張力磨合・貴在溝通";
    tierJa = "刺激と成長の対比型・対話が鍵";
    headlineEn = "Noticeable polarity between charts; works best with explicit communication agreements and mutual autonomy.";
    headlineZhTw = "雙方氣場帶有明顯對比與張力，若能把差異視為互補提醒並建立清晰溝通界線，反而能激盪出強大成長動能。";
    headlineJa = "二人の気質に鮮やかなコントラストがある組み合わせです。違いを否定せず互いの自立と対話ルールを大切にすることで、大きな成長の原動力になります。";
  }

  return {
    chartA,
    chartB,
    overallScore,
    tierEn,
    tierZhTw,
    tierJa,
    headlineEn,
    headlineZhTw,
    headlineJa,
    dimensions: [
      {
        key: "dayMaster",
        titleEn: "Day Master Chemistry",
        titleZhTw: "日主天干互動",
        titleJa: "日干（天干）の相性",
        score: dmScore,
        badgeEn: dmBadgeEn,
        badgeZhTw: dmBadgeZh,
        badgeJa: dmBadgeJa,
        detailEn: dmDetailEn,
        detailZhTw: dmDetailZh,
        detailJa: dmDetailJa,
      },
      {
        key: "spousePalace",
        titleEn: "Spouse Palace (Day Branch)",
        titleZhTw: "日支夫妻宮契合",
        titleJa: "配偶者宮（日支）の調和",
        score: spScore,
        badgeEn: spBadgeEn,
        badgeZhTw: spBadgeZh,
        badgeJa: spBadgeJa,
        detailEn: spDetailEn,
        detailZhTw: spDetailZh,
        detailJa: spDetailJa,
      },
      {
        key: "elements",
        titleEn: "Useful God Complementarity",
        titleZhTw: "五行喜用神互補",
        titleJa: "五行・喜神用神の補完",
        score: elScore,
        badgeEn: elBadgeEn,
        badgeZhTw: elBadgeZh,
        badgeJa: elBadgeJa,
        detailEn: elDetailEn,
        detailZhTw: elDetailZh,
        detailJa: elDetailJa,
      },
      {
        key: "longTerm",
        titleEn: "Values & Lifestyle Rhythm",
        titleZhTw: "年柱月柱背景相容",
        titleJa: "年柱・月柱（価値観と生活基盤）",
        score: bgScore,
        badgeEn: bgBadgeEn,
        badgeZhTw: bgBadgeZh,
        badgeJa: bgBadgeJa,
        detailEn: bgDetailEn,
        detailZhTw: bgDetailZh,
        detailJa: bgDetailJa,
      },
    ],
    mutualSupply: {
      aSuppliesB,
      bSuppliesA,
    },
  };
}
