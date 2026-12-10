import { Lunar, LunarMonth, LunarYear, Solar } from "lunar-typescript";
import {
  BRANCHES,
  ELEMENT_ORDER,
  ELEMENTS,
  getLifeStage,
  getNaYin,
  getTenGod,
  STEMS,
  toTraditionalLunarLabel,
  type BranchChar,
  type ElementKey,
  type LifeStageMeta,
  type StemChar,
  type TenGodMeta,
} from "./constants";
import {
  calculateTrueSolarTime,
  formatDateTime,
  formatTimeHM,
  getHistoricalUtcOffsetHours,
  toChinaStandardTime,
  type TrueSolarTimeResult,
} from "./solar-time";

export type CalendarType = "solar" | "lunar";
export type Gender = "male" | "female";
export type ZiHourMode = "late-zi-same-day" | "early-next-day";
export type StrengthTier = "very-strong" | "strong" | "balanced" | "weak" | "very-weak";

export interface BaZiInput {
  calendarType: CalendarType;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  isLeapMonth?: boolean;
  unknownHour?: boolean;
  gender: Gender;
  utcOffsetHours: number;
  longitudeDeg: number;
  useTrueSolarTime: boolean;
  /** Optional IANA timezone for automatic historical DST adjustment */
  ianaTimeZone?: string;
  /** When true (default if ianaTimeZone is provided), auto-adjusts civil UTC offset for historical DST */
  autoDst?: boolean;
  ziHourMode?: ZiHourMode;
  cityLabel?: string;
}

export interface HiddenStemDetail {
  stem: StemChar;
  pinyin: string;
  element: ElementKey;
  role: "main" | "middle" | "residual";
  tenGod: TenGodMeta;
}

export interface PillarDetail {
  position: "year" | "month" | "day" | "hour";
  stem: StemChar;
  branch: BranchChar;
  ganZhi: string;
  stemPinyin: string;
  branchPinyin: string;
  stemElement: ElementKey;
  branchElement: ElementKey;
  stemPolarity: "yang" | "yin";
  branchPolarity: "yang" | "yin";
  stemTenGod: TenGodMeta | null; // null on Day Pillar (Day Master itself)
  hiddenStems: HiddenStemDetail[];
  lifeStage: LifeStageMeta;
  naYin: { zhTw: string; ja: string; en: string };
  zodiacEn: string;
  zodiacZhTw: string;
  zodiacJa: string;
}

export interface ElementBreakdownItem {
  element: ElementKey;
  rawScore: number;
  percentage: number;
  visibleCount: number;
  status: "dominant" | "balanced" | "low" | "missing";
}

export interface AnnualLuckItem {
  year: number;
  age: number;
  stem: StemChar;
  branch: BranchChar;
  ganZhi: string;
  stemElement: ElementKey;
  branchElement: ElementKey;
  stemTenGod: TenGodMeta;
  branchMainTenGod: TenGodMeta;
  isFocusYear: boolean; // highlights 2026 & 2027
}

export interface DaYunCycle {
  index: number;
  stem: StemChar;
  branch: BranchChar;
  ganZhi: string;
  stemElement: ElementKey;
  branchElement: ElementKey;
  stemTenGod: TenGodMeta;
  branchMainTenGod: TenGodMeta;
  lifeStage: LifeStageMeta;
  startAge: number;
  endAge: number;
  startYear: number;
  endYear: number;
  annualLuck: AnnualLuckItem[];
}

export interface DayMasterAnalysis {
  stem: StemChar;
  element: ElementKey;
  polarity: "yang" | "yin";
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
  strengthScore: number; // 0..100 support ratio
  strengthTier: StrengthTier;
  strengthLabelEn: string;
  strengthLabelZhTw: string;
  strengthLabelJa: string;
  deLing: boolean;
  deDi: boolean;
  deShi: boolean;
  favorableElements: ElementKey[];
  unfavorableElements: ElementKey[];
  reasoningEn: string;
  reasoningZhTw: string;
  reasoningJa: string;
}

export interface BaZiChartResult {
  inputSummary: {
    solarDateFormatted: string;
    lunarDateZhTw: string;
    lunarDateEn: string;
    lunarDateJa: string;
    zodiacEn: string;
    zodiacZhTw: string;
    zodiacJa: string;
    gender: Gender;
    unknownHour: boolean;
    useTrueSolarTime: boolean;
    ziHourMode: ZiHourMode;
    effectiveUtcOffsetHours: number;
    dstActive: boolean;
    civilClockHM: string;
    trueSolarClockHM: string;
    cityLabel?: string;
  };
  trueSolarTime: TrueSolarTimeResult;
  pillars: {
    year: PillarDetail;
    month: PillarDetail;
    day: PillarDetail;
    hour: PillarDetail | null;
  };
  dayMaster: DayMasterAnalysis;
  fiveElements: ElementBreakdownItem[];
  luckMeta: {
    forward: boolean;
    startYears: number;
    startMonths: number;
    startDays: number;
    firstDaYunYear: number;
  };
  daYun: DaYunCycle[];
}

function buildPillar(
  position: "year" | "month" | "day" | "hour",
  ganZhi: string,
  dayMasterStem: StemChar
): PillarDetail {
  const stem = ganZhi[0] as StemChar;
  const branch = ganZhi[1] as BranchChar;
  const stemInfo = STEMS[stem];
  const branchInfo = BRANCHES[branch];

  const hiddenStems: HiddenStemDetail[] = branchInfo.hiddenStems.map((h) => ({
    stem: h.stem,
    pinyin: STEMS[h.stem].pinyin,
    element: STEMS[h.stem].element,
    role: h.role,
    tenGod: getTenGod(dayMasterStem, h.stem),
  }));

  return {
    position,
    stem,
    branch,
    ganZhi,
    stemPinyin: stemInfo.pinyin,
    branchPinyin: branchInfo.pinyin,
    stemElement: stemInfo.element,
    branchElement: branchInfo.element,
    stemPolarity: stemInfo.polarity,
    branchPolarity: branchInfo.polarity,
    stemTenGod: position === "day" ? null : getTenGod(dayMasterStem, stem),
    hiddenStems,
    lifeStage: getLifeStage(dayMasterStem, branch),
    naYin: getNaYin(stem, branch),
    zodiacEn: branchInfo.zodiacEn,
    zodiacZhTw: branchInfo.zodiacZhTw,
    zodiacJa: branchInfo.zodiacJa,
  };
}

function normalizePercentages(scores: Record<ElementKey, number>): Record<ElementKey, number> {
  const total = ELEMENT_ORDER.reduce((sum, el) => sum + scores[el], 0);
  if (total <= 0) {
    return { wood: 20, fire: 20, earth: 20, metal: 20, water: 20 };
  }
  const exact = ELEMENT_ORDER.map((el) => ({
    el,
    raw: (scores[el] / total) * 100,
    floor: Math.floor((scores[el] / total) * 100),
  }));
  let remainder = 100 - exact.reduce((s, x) => s + x.floor, 0);
  const byFrac = [...exact].sort((a, b) => (b.raw - b.floor) - (a.raw - a.floor));
  const out = {} as Record<ElementKey, number>;
  for (const item of exact) {
    out[item.el] = item.floor;
  }
  for (let i = 0; i < remainder; i++) {
    out[byFrac[i % byFrac.length].el] += 1;
  }
  return out;
}

export class InvalidCalendarDateError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidCalendarDateError";
  }
}

export function getLeapMonthForLunarYear(year: number): number {
  try {
    return LunarYear.fromYear(year).getLeapMonth();
  } catch {
    return 0;
  }
}

export function validateBirthCalendarDate(opts: {
  calendarType: CalendarType;
  year: number;
  month: number;
  day: number;
  isLeapMonth?: boolean;
}): void {
  const { calendarType, year, month, day, isLeapMonth } = opts;
  if (!Number.isInteger(year) || year < 1900 || year > 2100) {
    throw new InvalidCalendarDateError("Birth year must be an integer between 1900 and 2100.");
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new InvalidCalendarDateError("Birth month must be an integer between 1 and 12.");
  }
  if (!Number.isInteger(day) || day < 1 || day > 31) {
    throw new InvalidCalendarDateError("Birth day must be an integer between 1 and 31.");
  }

  if (calendarType === "solar") {
    const check = new Date(Date.UTC(year, month - 1, day));
    if (
      check.getUTCFullYear() !== year ||
      check.getUTCMonth() !== month - 1 ||
      check.getUTCDate() !== day
    ) {
      throw new InvalidCalendarDateError(
        `Invalid Gregorian date: ${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")} does not exist.`
      );
    }
    return;
  }

  const leapMonth = getLeapMonthForLunarYear(year);
  if (isLeapMonth && leapMonth !== month) {
    throw new InvalidCalendarDateError(
      `Lunar year ${year} does not have a leap month ${month}.`
    );
  }
  const lunarMonthArg = isLeapMonth ? -month : month;
  const lunarMonthObj = LunarMonth.fromYm(year, lunarMonthArg);
  if (!lunarMonthObj) {
    throw new InvalidCalendarDateError(`Invalid Chinese Lunar month ${month} for year ${year}.`);
  }
  const maxDays = lunarMonthObj.getDayCount();
  if (day > maxDays) {
    throw new InvalidCalendarDateError(
      `Chinese Lunar ${year} month ${isLeapMonth ? `Leap ${month}` : month} only has ${maxDays} days.`
    );
  }
}

export function calculateBaZiChart(input: BaZiInput): BaZiChartResult {
  const unknownHour = Boolean(input.unknownHour);
  const ziHourMode: ZiHourMode = input.ziHourMode ?? "late-zi-same-day";
  const effectiveHour = unknownHour ? 12 : input.hour;
  const effectiveMinute = unknownHour ? 0 : input.minute;

  if (!unknownHour) {
    if (!Number.isInteger(effectiveHour) || effectiveHour < 0 || effectiveHour > 23) {
      throw new InvalidCalendarDateError("Birth hour must be between 0 and 23.");
    }
    if (!Number.isInteger(effectiveMinute) || effectiveMinute < 0 || effectiveMinute > 59) {
      throw new InvalidCalendarDateError("Birth minute must be between 0 and 59.");
    }
  }

  // Strictly validate date existence in the chosen Gregorian or Chinese Lunar calendar
  validateBirthCalendarDate({
    calendarType: input.calendarType,
    year: input.year,
    month: input.month,
    day: input.day,
    isLeapMonth: input.isLeapMonth,
  });

  // 1. Resolve Gregorian civil birth date/time if input is Lunar
  let solarYear = input.year;
  let solarMonth = input.month;
  let solarDay = input.day;

  if (input.calendarType === "lunar") {
    const leapMonth = getLeapMonthForLunarYear(input.year);
    const lunarMonthArg =
      input.isLeapMonth && leapMonth === input.month ? -input.month : input.month;
    const lunarObj = Lunar.fromYmdHms(
      input.year,
      lunarMonthArg,
      input.day,
      effectiveHour,
      effectiveMinute,
      0
    );
    const convertedSolar = lunarObj.getSolar();
    solarYear = convertedSolar.getYear();
    solarMonth = convertedSolar.getMonth();
    solarDay = convertedSolar.getDay();
  }

  // 2. Resolve exact historical civil UTC offset (auto-accounting for historical DST when IANA timezone is set)
  let effectiveUtcOffsetHours = input.utcOffsetHours;
  let dstActive = false;
  if (input.ianaTimeZone && input.autoDst !== false) {
    const resolvedTz = getHistoricalUtcOffsetHours({
      ianaTimeZone: input.ianaTimeZone,
      year: solarYear,
      month: solarMonth,
      day: solarDay,
      hour: effectiveHour,
      minute: effectiveMinute,
      fallbackOffsetHours: input.utcOffsetHours,
    });
    effectiveUtcOffsetHours = resolvedTz.utcOffsetHours;
    dstActive = resolvedTz.dstActive;
  }

  // 3. Compute True Solar Time for local Day/Hour pillars
  const tst = calculateTrueSolarTime({
    year: solarYear,
    month: solarMonth,
    day: solarDay,
    hour: effectiveHour,
    minute: effectiveMinute,
    utcOffsetHours: effectiveUtcOffsetHours,
    longitudeDeg: input.longitudeDeg,
  });

  // 4. Universal astronomical instant (UTC+8) for exact Solar Term boundaries (Year, Month, Da Yun)
  const cstInstant = toChinaStandardTime({
    year: solarYear,
    month: solarMonth,
    day: solarDay,
    hour: effectiveHour,
    minute: effectiveMinute,
    utcOffsetHours: effectiveUtcOffsetHours,
  });

  const astroSolar = Solar.fromYmdHms(
    cstInstant.year,
    cstInstant.month,
    cstInstant.day,
    cstInstant.hour,
    cstInstant.minute,
    cstInstant.second
  );
  const astroLunar = astroSolar.getLunar();
  const astroEightChar = astroLunar.getEightChar();

  // 4. Local solar clock (True Solar Time if enabled & hour known, else civil local clock) for Day & Hour pillars
  const localClock =
    input.useTrueSolarTime && !unknownHour ? tst.trueSolarTime : tst.civilTime;
  const localSolar = Solar.fromYmdHms(
    localClock.year,
    localClock.month,
    localClock.day,
    localClock.hour,
    localClock.minute,
    localClock.second
  );
  const localLunar = localSolar.getLunar();
  const localEightChar = localLunar.getEightChar();
  localEightChar.setSect(ziHourMode === "early-next-day" ? 1 : 2);

  const yearGZ = astroEightChar.getYear();
  const monthGZ = astroEightChar.getMonth();
  const dayGZ = localEightChar.getDay();
  const hourGZ = unknownHour ? null : localEightChar.getTime();

  const dayMasterStem = dayGZ[0] as StemChar;
  const yearPillar = buildPillar("year", yearGZ, dayMasterStem);
  const monthPillar = buildPillar("month", monthGZ, dayMasterStem);
  const dayPillar = buildPillar("day", dayGZ, dayMasterStem);
  const hourPillar = hourGZ ? buildPillar("hour", hourGZ, dayMasterStem) : null;

  const activePillars = [yearPillar, monthPillar, dayPillar, ...(hourPillar ? [hourPillar] : [])];

  // 5. Compute Five Elements weighted breakdown
  const rawScores: Record<ElementKey, number> = {
    wood: 0,
    fire: 0,
    earth: 0,
    metal: 0,
    water: 0,
  };
  const visibleCounts: Record<ElementKey, number> = {
    wood: 0,
    fire: 0,
    earth: 0,
    metal: 0,
    water: 0,
  };

  const stemWeights: Record<PillarDetail["position"], number> = {
    year: 10,
    month: 12,
    day: 10,
    hour: 10,
  };
  const branchWeights: Record<PillarDetail["position"], number> = {
    year: 12,
    month: 36, // Month Command (月令) carries dominant seasonal Qi
    day: 16,
    hour: 14,
  };

  for (const p of activePillars) {
    rawScores[p.stemElement] += stemWeights[p.position];
    visibleCounts[p.stemElement] += 1;
    visibleCounts[p.branchElement] += 1;

    const bInfo = BRANCHES[p.branch];
    const bWeight = branchWeights[p.position];
    for (const h of bInfo.hiddenStems) {
      rawScores[STEMS[h.stem].element] += bWeight * h.weight;
    }
  }

  const pcts = normalizePercentages(rawScores);
  const fiveElements: ElementBreakdownItem[] = ELEMENT_ORDER.map((el) => {
    const pct = pcts[el];
    const score = Math.round(rawScores[el] * 10) / 10;
    const status: ElementBreakdownItem["status"] =
      score === 0 ? "missing" : pct >= 30 ? "dominant" : pct <= 11 ? "low" : "balanced";
    return {
      element: el,
      rawScore: score,
      percentage: pct,
      visibleCount: visibleCounts[el],
      status,
    };
  });

  // 6. Deterministic Day Master Strength & Useful God (喜用神) Analysis
  const dmInfo = STEMS[dayMasterStem];
  const dmEl = dmInfo.element;
  const resourceEl = ELEMENTS[dmEl].generatedBy;
  const outputEl = ELEMENTS[dmEl].generates;
  const wealthEl = ELEMENTS[dmEl].controls;
  const powerEl = ELEMENTS[dmEl].controlledBy;

  const isSupportEl = (el: ElementKey) => el === dmEl || el === resourceEl;

  // Exclude Day Master stem's own 10 pts when computing external support vs drain ratio
  const externalScores: Record<ElementKey, number> = { ...rawScores };
  externalScores[dmEl] = Math.max(0, externalScores[dmEl] - stemWeights.day);

  const supportTotal = externalScores[dmEl] + externalScores[resourceEl];
  const drainTotal =
    externalScores[outputEl] + externalScores[wealthEl] + externalScores[powerEl];
  const strengthScore = Math.round(
    (supportTotal / Math.max(supportTotal + drainTotal, 1)) * 100
  );

  const monthMainStem = BRANCHES[monthPillar.branch].hiddenStems[0].stem;
  const deLing = isSupportEl(STEMS[monthMainStem].element);
  const deDi = [yearPillar, dayPillar, ...(hourPillar ? [hourPillar] : [])].some((p) =>
    BRANCHES[p.branch].hiddenStems.some((h) => isSupportEl(STEMS[h.stem].element))
  );
  const deShi = [yearPillar, monthPillar, ...(hourPillar ? [hourPillar] : [])].some((p) =>
    isSupportEl(p.stemElement)
  );

  let strengthTier: StrengthTier;
  let strengthLabelEn: string;
  let strengthLabelZhTw: string;
  let strengthLabelJa: string;
  if (strengthScore >= 62) {
    strengthTier = "very-strong";
    strengthLabelEn = "Very Strong Day Master";
    strengthLabelZhTw = "身極旺（從強偏旺）";
    strengthLabelJa = "極身強（日干が非常に強い）";
  } else if (strengthScore >= 54) {
    strengthTier = "strong";
    strengthLabelEn = "Strong Day Master";
    strengthLabelZhTw = "身強（日主偏旺）";
    strengthLabelJa = "身強（日干が強い）";
  } else if (strengthScore >= 46) {
    strengthTier = "balanced";
    strengthLabelEn = "Balanced Day Master";
    strengthLabelZhTw = "中和（五行相對平衡）";
    strengthLabelJa = "中和（五行バランス良好）";
  } else if (strengthScore >= 38) {
    strengthTier = "weak";
    strengthLabelEn = "Weak Day Master";
    strengthLabelZhTw = "身弱（日主偏弱）";
    strengthLabelJa = "身弱（日干がやや弱い）";
  } else {
    strengthTier = "very-weak";
    strengthLabelEn = "Very Weak Day Master";
    strengthLabelZhTw = "身偏弱（亟需生扶）";
    strengthLabelJa = "極身弱（生扶が必要）";
  }

  let favorableElements: ElementKey[];
  let unfavorableElements: ElementKey[];

  if (strengthTier === "very-strong" || strengthTier === "strong") {
    // Channel excess Day Master energy through Output, Wealth, or Power (prioritizing scarcer elements)
    const drainCandidates: ElementKey[] = [outputEl, wealthEl, powerEl].sort(
      (a, b) => rawScores[a] - rawScores[b]
    );
    favorableElements = drainCandidates.slice(0, 2);
    unfavorableElements = [resourceEl, dmEl];
  } else if (strengthTier === "weak" || strengthTier === "very-weak") {
    // Reinforce Day Master with Resource & Self
    favorableElements = [resourceEl, dmEl];
    const drainSorted: ElementKey[] = [powerEl, wealthEl, outputEl].sort(
      (a, b) => rawScores[b] - rawScores[a]
    );
    unfavorableElements = drainSorted.slice(0, 2);
  } else {
    // Balanced chart: support the 2 lowest-representation elements to maintain cyclical flow
    const sortedByAsc = [...ELEMENT_ORDER].sort((a, b) => rawScores[a] - rawScores[b]);
    favorableElements = sortedByAsc.slice(0, 2);
    unfavorableElements = sortedByAsc.slice(-1);
  }

  const favEn = favorableElements.map((e) => ELEMENTS[e].en).join(" & ");
  const favZh = favorableElements.map((e) => ELEMENTS[e].zhTw).join("、");
  const favJa = favorableElements.map((e) => ELEMENTS[e].ja).join("・");
  const unfavEn = unfavorableElements.map((e) => ELEMENTS[e].en).join(" & ");
  const unfavZh = unfavorableElements.map((e) => ELEMENTS[e].zhTw).join("、");
  const unfavJa = unfavorableElements.map((e) => ELEMENTS[e].ja).join("・");

  const reasoningEn =
    strengthTier === "strong" || strengthTier === "very-strong"
      ? `Your ${dmInfo.enName} (${dmInfo.char}) Day Master receives ${strengthScore}% seasonal and structural support (${deLing ? "in-season Month Command" : "rooted across branches/stems"}). Channeling surplus momentum through ${favEn} creates constructive output and clarity, while excess ${unfavEn} can create rigidity.`
      : strengthTier === "weak" || strengthTier === "very-weak"
        ? `Your ${dmInfo.enName} (${dmInfo.char}) Day Master holds ${strengthScore}% structural support relative to surrounding demands (${deLing ? "aided by the Month Branch" : "born outside its peak season"}). Nourishing the chart with ${favEn} restores resilience and focus, whereas heavy ${unfavEn} increases pressure.`
        : `Your ${dmInfo.enName} (${dmInfo.char}) Day Master sits near equilibrium at ${strengthScore}% support. Gently bolstering ${favEn} keeps the Five Elements cycle circulating smoothly across changing luck periods.`;

  const reasoningZhTw =
    strengthTier === "strong" || strengthTier === "very-strong"
      ? `你的日主為「${dmInfo.zhTwName}」，綜合月令與四柱生扶比重達 ${strengthScore}%（${deLing ? "得令當權" : "通根得勢"}），屬於能量充沛的身強格局。實務上宜以「${favZh}」作為喜用神來洩秀生財或雕琢成器，較忌過多「${unfavZh}」造成固執與資源停滯。`
      : strengthTier === "weak" || strengthTier === "very-weak"
        ? `你的日主為「${dmInfo.zhTwName}」，在四柱中生扶比重約為 ${strengthScore}%（${deLing ? "雖得月令相助但外圍消耗較多" : "失令偏弱，外圍財官食傷耗洩較大"}）。命局喜見「${favZh}」作為喜用神生扶補氣、穩固根基，遇「${unfavZh}」過旺之年份則宜保守節奏、善用團隊協作。`
        : `你的日主為「${dmInfo.zhTwName}」，四柱生扶與剋洩比重為 ${strengthScore}%，落在難得的中和區間。命局調候重點在於補足偏少的「${favZh}」，讓五行流通有情，大運流年切換時更能平穩借勢。`;

  const reasoningJa =
    strengthTier === "strong" || strengthTier === "very-strong"
      ? `あなたの日干は「${dmInfo.jaName}」です。月令と命式全体の生扶バランスは ${strengthScore}%（${deLing ? "月令を得て勢いあり" : "地支の通根や比劫・印星に支えられる配置"}）で、エネルギーに満ちた身強タイプです。余剰な力を「${favJa}」の五行（喜神・用神）へ流して表現や成果へつなげるのが開運の鍵となり、「${unfavJa}」が過多になる時期は柔軟な調整を意識すると安定します。`
      : strengthTier === "weak" || strengthTier === "very-weak"
        ? `あなたの日干は「${dmInfo.jaName}」です。命式全体における生扶の比重は約 ${strengthScore}%（${deLing ? "月令の助けはあるものの外からの消耗が多め" : "月令を外れており財・官・食傷による消耗が大きめ"}）の身弱タイプです。「${favJa}」の五行（喜神・用神）で日干を補い土台を固めることで本来の力を発揮しやすく、「${unfavJa}」が強まる年は無理をせず周囲との協働を活かすのが得策です。`
        : `あなたの日干は「${dmInfo.jaName}」です。生扶と消耗のバランスが ${strengthScore}% と理想的な中和ゾーンに位置しています。命式内で控えめな「${favJa}」を適度に補うことで五行の循環が整い、大運や年運の切り替わりにもしなやかに対応できます。`;

  // 7. 10-Year Da Yun Luck Pillars & Annual Luck (Liu Nian)
  const yun = astroEightChar.getYun(input.gender === "male" ? 1 : 0);
  const rawDaYuns = yun.getDaYun(9); // index 0 is pre-DaYun childhood, 1..8 are 8 full 10-year cycles
  const daYun: DaYunCycle[] = [];

  for (const dy of rawDaYuns) {
    const gz = dy.getGanZhi();
    if (!gz || gz.length !== 2) continue;
    const dStem = gz[0] as StemChar;
    const dBranch = gz[1] as BranchChar;
    const mainHidden = BRANCHES[dBranch].hiddenStems[0].stem;

    const annualLuck: AnnualLuckItem[] = dy.getLiuNian().map((ln) => {
      const lgz = ln.getGanZhi();
      const lStem = lgz[0] as StemChar;
      const lBranch = lgz[1] as BranchChar;
      const lMainHidden = BRANCHES[lBranch].hiddenStems[0].stem;
      const yr = ln.getYear();
      return {
        year: yr,
        age: ln.getAge(),
        stem: lStem,
        branch: lBranch,
        ganZhi: lgz,
        stemElement: STEMS[lStem].element,
        branchElement: BRANCHES[lBranch].element,
        stemTenGod: getTenGod(dayMasterStem, lStem),
        branchMainTenGod: getTenGod(dayMasterStem, lMainHidden),
        isFocusYear: yr === 2026 || yr === 2027,
      };
    });

    daYun.push({
      index: dy.getIndex(),
      stem: dStem,
      branch: dBranch,
      ganZhi: gz,
      stemElement: STEMS[dStem].element,
      branchElement: BRANCHES[dBranch].element,
      stemTenGod: getTenGod(dayMasterStem, dStem),
      branchMainTenGod: getTenGod(dayMasterStem, mainHidden),
      lifeStage: getLifeStage(dayMasterStem, dBranch),
      startAge: dy.getStartAge(),
      endAge: dy.getEndAge(),
      startYear: dy.getStartYear(),
      endYear: dy.getEndYear(),
      annualLuck,
    });
  }

  const lunarMonthStr = toTraditionalLunarLabel(localLunar.getMonthInChinese());
  const lunarDayStr = toTraditionalLunarLabel(localLunar.getDayInChinese());
  const lunarYearNum = localLunar.getYear();

  return {
    inputSummary: {
      solarDateFormatted: unknownHour
        ? `${solarYear}-${String(solarMonth).padStart(2, "0")}-${String(solarDay).padStart(2, "0")}`
        : formatDateTime(tst.civilTime),
      lunarDateZhTw: `農曆 ${lunarYearNum} 年 ${lunarMonthStr}月${lunarDayStr}`,
      lunarDateEn: `Lunar ${lunarYearNum} · ${Math.abs(localLunar.getMonth())}${localLunar.getMonth() < 0 ? " (Leap)" : ""}/${localLunar.getDay()}`,
      lunarDateJa: `旧暦 ${lunarYearNum}年 ${localLunar.getMonth() < 0 ? "閏" : ""}${Math.abs(localLunar.getMonth())}月${localLunar.getDay()}日`,
      zodiacEn: yearPillar.zodiacEn,
      zodiacZhTw: yearPillar.zodiacZhTw,
      zodiacJa: yearPillar.zodiacJa,
      gender: input.gender,
      unknownHour,
      useTrueSolarTime: input.useTrueSolarTime,
      ziHourMode,
      effectiveUtcOffsetHours,
      dstActive,
      civilClockHM: unknownHour ? "--:--" : formatTimeHM(tst.civilTime),
      trueSolarClockHM: unknownHour ? "--:--" : formatTimeHM(tst.trueSolarTime),
      cityLabel: input.cityLabel,
    },
    trueSolarTime: tst,
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    dayMaster: {
      stem: dayMasterStem,
      element: dmEl,
      polarity: dmInfo.polarity,
      enName: dmInfo.enName,
      zhTwName: dmInfo.zhTwName,
      jaName: dmInfo.jaName,
      jaReading: dmInfo.jaReading,
      archetypeEn: dmInfo.archetypeEn,
      archetypeZhTw: dmInfo.archetypeZhTw,
      archetypeJa: dmInfo.archetypeJa,
      summaryEn: dmInfo.summaryEn,
      summaryZhTw: dmInfo.summaryZhTw,
      summaryJa: dmInfo.summaryJa,
      strengthScore,
      strengthTier,
      strengthLabelEn,
      strengthLabelZhTw,
      strengthLabelJa,
      deLing,
      deDi,
      deShi,
      favorableElements,
      unfavorableElements,
      reasoningEn,
      reasoningZhTw,
      reasoningJa,
    },
    fiveElements,
    luckMeta: {
      forward: yun.isForward(),
      startYears: yun.getStartYear(),
      startMonths: yun.getStartMonth(),
      startDays: yun.getStartDay(),
      firstDaYunYear: daYun[0]?.startYear ?? solarYear + yun.getStartYear(),
    },
    daYun,
  };
}
