export interface DateTimeParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

export interface TrueSolarTimeResult {
  civilTime: DateTimeParts;
  trueSolarTime: DateTimeParts;
  standardMeridianDeg: number;
  longitudeDeg: number;
  longitudeOffsetMinutes: number;
  equationOfTimeMinutes: number;
  totalOffsetMinutes: number;
  crossedDayBoundary: boolean;
  crossedShichen: boolean;
}

function getDayOfYear(year: number, month: number, day: number): number {
  const start = Date.UTC(year, 0, 0);
  const current = Date.UTC(year, month - 1, day);
  return Math.floor((current - start) / 86_400_000);
}

/**
 * Spencer (1971) 5-harmonic astronomical Equation of Time (in minutes).
 * Accurate within ~30 seconds across all calendar years.
 */
export function equationOfTimeMinutes(year: number, month: number, day: number): number {
  const doy = getDayOfYear(year, month, day);
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const daysInYear = isLeap ? 366 : 365;
  const gamma = (2 * Math.PI * (doy - 1)) / daysInYear;

  const eot =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  return Math.round(eot * 100) / 100;
}

function addMinutesUtcCalendar(parts: DateTimeParts, deltaMinutes: number): DateTimeParts {
  const baseMs = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second
  );
  const adjusted = new Date(baseMs + Math.round(deltaMinutes * 60_000));
  return {
    year: adjusted.getUTCFullYear(),
    month: adjusted.getUTCMonth() + 1,
    day: adjusted.getUTCDate(),
    hour: adjusted.getUTCHours(),
    minute: adjusted.getUTCMinutes(),
    second: adjusted.getUTCSeconds(),
  };
}

function getShichenIndex(hour: number): number {
  // 23:00-00:59 -> 0 (Zi), 01:00-02:59 -> 1 (Chou), ..., 21:00-22:59 -> 11 (Hai)
  return Math.floor(((hour + 1) % 24) / 2);
}

/**
 * Computes True Solar Time from local civil clock time, UTC offset, and geographic longitude.
 * Formula: TST = Civil Time + 4 min * (Longitude - 15 * UTC_Offset) + Equation of Time
 */
export function calculateTrueSolarTime(opts: {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  utcOffsetHours: number;
  longitudeDeg: number;
}): TrueSolarTimeResult {
  const civilTime: DateTimeParts = {
    year: opts.year,
    month: opts.month,
    day: opts.day,
    hour: opts.hour,
    minute: opts.minute,
    second: 0,
  };

  const standardMeridianDeg = opts.utcOffsetHours * 15;
  const longitudeOffsetMinutes =
    Math.round((opts.longitudeDeg - standardMeridianDeg) * 4 * 100) / 100;
  const eotMinutes = equationOfTimeMinutes(opts.year, opts.month, opts.day);
  const totalOffsetMinutes = Math.round((longitudeOffsetMinutes + eotMinutes) * 100) / 100;

  const trueSolarTime = addMinutesUtcCalendar(civilTime, totalOffsetMinutes);
  const crossedDayBoundary =
    trueSolarTime.year !== civilTime.year ||
    trueSolarTime.month !== civilTime.month ||
    trueSolarTime.day !== civilTime.day;
  const crossedShichen = getShichenIndex(trueSolarTime.hour) !== getShichenIndex(civilTime.hour);

  return {
    civilTime,
    trueSolarTime,
    standardMeridianDeg,
    longitudeDeg: opts.longitudeDeg,
    longitudeOffsetMinutes,
    equationOfTimeMinutes: eotMinutes,
    totalOffsetMinutes,
    crossedDayBoundary,
    crossedShichen,
  };
}

/**
 * Converts local civil birth time + UTC offset to China Standard Time (UTC+8)
 * so astronomical Solar Term boundaries (Li Chun & 12 Jie) align to the exact universal instant.
 */
export function toChinaStandardTime(opts: {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  utcOffsetHours: number;
}): DateTimeParts {
  const deltaToUtc8Minutes = (8 - opts.utcOffsetHours) * 60;
  return addMinutesUtcCalendar(
    {
      year: opts.year,
      month: opts.month,
      day: opts.day,
      hour: opts.hour,
      minute: opts.minute,
      second: 0,
    },
    deltaToUtc8Minutes
  );
}

export function formatDateTime(parts: DateTimeParts): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${parts.year}-${pad(parts.month)}-${pad(parts.day)} ${pad(parts.hour)}:${pad(parts.minute)}`;
}

export function formatTimeHM(parts: DateTimeParts): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(parts.hour)}:${pad(parts.minute)}`;
}

function parseLongOffsetHours(tz: string, utcMs: number): number | null {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      timeZoneName: "longOffset",
    }).formatToParts(new Date(utcMs));
    const tzPart = parts.find((p) => p.type === "timeZoneName")?.value ?? "";
    if (tzPart === "GMT" || tzPart === "UTC") return 0;
    const match = tzPart.match(/GMT([+-])(\d{1,2}):(\d{2})/);
    if (!match) return null;
    const sign = match[1] === "-" ? -1 : 1;
    return sign * (Number.parseInt(match[2], 10) + Number.parseInt(match[3], 10) / 60);
  } catch {
    return null;
  }
}

/**
 * Resolves the exact historical civil UTC offset (including Daylight Saving Time)
 * for an IANA timezone at a given local civil birth date and clock time.
 */
export function getHistoricalUtcOffsetHours(opts: {
  ianaTimeZone: string;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  fallbackOffsetHours: number;
}): { utcOffsetHours: number; dstActive: boolean } {
  const guessUtc = Date.UTC(opts.year, opts.month - 1, opts.day, opts.hour, opts.minute, 0);
  const firstPass = parseLongOffsetHours(opts.ianaTimeZone, guessUtc);
  if (firstPass === null) {
    return { utcOffsetHours: opts.fallbackOffsetHours, dstActive: false };
  }
  const refinedUtc = guessUtc - firstPass * 3_600_000;
  const resolved = parseLongOffsetHours(opts.ianaTimeZone, refinedUtc) ?? firstPass;

  // Compare against January & July of the same year to determine whether DST was active
  const janOffset = parseLongOffsetHours(opts.ianaTimeZone, Date.UTC(opts.year, 0, 15, 12, 0, 0));
  const julOffset = parseLongOffsetHours(opts.ianaTimeZone, Date.UTC(opts.year, 6, 15, 12, 0, 0));
  const standardBaseline =
    janOffset !== null && julOffset !== null
      ? Math.min(janOffset, julOffset)
      : opts.fallbackOffsetHours;

  const dstActive = resolved > standardBaseline + 0.01;
  return { utcOffsetHours: resolved, dstActive };
}
