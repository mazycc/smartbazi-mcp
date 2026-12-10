#!/usr/bin/env node
import { createInterface } from "node:readline";
import {
  BIRTH_CITIES,
  calculateBaZiChart,
  calculateBaZiCompatibility,
  calculateTrueSolarTime,
  findCityById,
  type BaZiInput,
} from "./bazi";

const SERVER_INFO = {
  name: "smartbazi-mcp",
  version: "1.0.1",
};

const TOOLS = [
  {
    name: "calculate_bazi_chart",
    description:
      "Deterministically calculates an astronomical Four Pillars of Destiny (BaZi / 八字排盤) chart using 24 Solar Terms, True Solar Time, and automatic historical IANA Daylight Saving Time. Returns Year/Month/Day/Hour Pillars, Hidden Stems (藏干), Ten Gods (十神), Twelve Life Stages (十二長生), Na Yin (納音), Day Master strength & Useful God (喜用神), Five Elements percentages, and 80-year Da Yun & annual Liu Nian luck cycles.",
    inputSchema: {
      type: "object",
      required: ["year", "month", "day", "gender"],
      properties: {
        calendarType: {
          type: "string",
          enum: ["solar", "lunar"],
          default: "solar",
          description: "Gregorian (solar) or Chinese Lunar (lunar) input calendar.",
        },
        year: { type: "integer", minimum: 1900, maximum: 2100 },
        month: { type: "integer", minimum: 1, maximum: 12 },
        day: { type: "integer", minimum: 1, maximum: 31 },
        hour: { type: "integer", minimum: 0, maximum: 23, default: 12 },
        minute: { type: "integer", minimum: 0, maximum: 59, default: 0 },
        isLeapMonth: {
          type: "boolean",
          default: false,
          description: "Set true only when calendarType is lunar and birth fell in that year's leap month.",
        },
        unknownHour: {
          type: "boolean",
          default: false,
          description: "Omit Hour Pillar cleanly (3-pillar mode) when birth hour is unknown.",
        },
        gender: { type: "string", enum: ["male", "female"] },
        cityId: {
          type: "string",
          description:
            "Optional built-in city ID with longitude and IANA timezone for automatic historical DST (e.g. taipei, new-york, los-angeles, london, tokyo, singapore, hong-kong, sydney, beijing).",
        },
        longitudeDeg: {
          type: "number",
          minimum: -180,
          maximum: 180,
          description: "Custom birth longitude in degrees (East positive, West negative).",
        },
        utcOffsetHours: {
          type: "number",
          minimum: -12,
          maximum: 14,
          description: "Optional manual civil UTC offset (disables auto historical DST when supplied).",
        },
        ianaTimeZone: {
          type: "string",
          description: "Optional IANA timezone name (e.g. America/New_York, Asia/Taipei) for historical DST.",
        },
        useTrueSolarTime: { type: "boolean", default: true },
        ziHourMode: {
          type: "string",
          enum: ["late-zi-same-day", "early-next-day"],
          default: "late-zi-same-day",
          description: "Classical 23:00-23:59 Late Zi convention.",
        },
      },
    },
  },
  {
    name: "check_bazi_compatibility",
    description:
      "Computes deterministic two-chart BaZi compatibility synastry (雙人八字合婚配對) across Five Heavenly Stem Combinations (天干五合), Day Branch Spouse Palace harmonies/clashes (夫妻宮六合/三合/六沖/相害), mutual Useful God Five-Element complementarity, and Year/Month alignment.",
    inputSchema: {
      type: "object",
      required: ["personA", "personB"],
      properties: {
        personA: {
          type: "object",
          description: "Birth details object matching calculate_bazi_chart parameters.",
        },
        personB: {
          type: "object",
          description: "Birth details object matching calculate_bazi_chart parameters.",
        },
      },
    },
  },
  {
    name: "calculate_true_solar_time",
    description:
      "Converts local civil clock time into astronomical True Solar Time using geographic longitude offset (4 minutes per degree from standard meridian) plus Spencer's 5-harmonic Equation of Time.",
    inputSchema: {
      type: "object",
      required: ["year", "month", "day", "hour", "minute", "utcOffsetHours", "longitudeDeg"],
      properties: {
        year: { type: "integer", minimum: 1900, maximum: 2100 },
        month: { type: "integer", minimum: 1, maximum: 12 },
        day: { type: "integer", minimum: 1, maximum: 31 },
        hour: { type: "integer", minimum: 0, maximum: 23 },
        minute: { type: "integer", minimum: 0, maximum: 59 },
        utcOffsetHours: { type: "number", minimum: -12, maximum: 14 },
        longitudeDeg: { type: "number", minimum: -180, maximum: 180 },
      },
    },
  },
  {
    name: "list_supported_cities",
    description:
      "Returns the built-in directory of 45 global cities (including 8 major Japanese cities from Sapporo to Naha) with geographic longitude, standard UTC offset, and IANA timezone identifier.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

function normalizePersonInput(raw: Record<string, unknown>): BaZiInput {
  const city = typeof raw.cityId === "string" ? findCityById(raw.cityId) : null;
  return {
    calendarType: raw.calendarType === "lunar" ? "lunar" : "solar",
    year: Number(raw.year),
    month: Number(raw.month),
    day: Number(raw.day),
    hour: raw.hour !== undefined ? Number(raw.hour) : 12,
    minute: raw.minute !== undefined ? Number(raw.minute) : 0,
    isLeapMonth: Boolean(raw.isLeapMonth),
    unknownHour: Boolean(raw.unknownHour),
    gender: raw.gender === "male" ? "male" : "female",
    utcOffsetHours:
      raw.utcOffsetHours !== undefined ? Number(raw.utcOffsetHours) : (city?.utcOffset ?? 8),
    longitudeDeg:
      raw.longitudeDeg !== undefined ? Number(raw.longitudeDeg) : (city?.longitude ?? 120),
    ianaTimeZone:
      typeof raw.ianaTimeZone === "string" ? raw.ianaTimeZone : city?.ianaTimeZone,
    autoDst: raw.utcOffsetHours === undefined,
    useTrueSolarTime: raw.useTrueSolarTime !== false,
    ziHourMode: raw.ziHourMode === "early-next-day" ? "early-next-day" : "late-zi-same-day",
  };
}

export function handleMcpRequest(req: {
  jsonrpc?: string;
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}) {
  const id = req.id ?? null;

  if (req.method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
      },
    };
  }

  if (req.method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }

  if (req.method === "notifications/initialized") {
    return null;
  }

  if (req.method === "tools/list") {
    return {
      jsonrpc: "2.0",
      id,
      result: { tools: TOOLS },
    };
  }

  if (req.method === "tools/call") {
    const name = String(req.params?.name ?? "");
    const args = (req.params?.arguments ?? {}) as Record<string, unknown>;
    try {
      let payload: unknown;
      if (name === "calculate_bazi_chart") {
        payload = calculateBaZiChart(normalizePersonInput(args));
      } else if (name === "check_bazi_compatibility") {
        payload = calculateBaZiCompatibility(
          normalizePersonInput((args.personA ?? {}) as Record<string, unknown>),
          normalizePersonInput((args.personB ?? {}) as Record<string, unknown>)
        );
      } else if (name === "calculate_true_solar_time") {
        payload = calculateTrueSolarTime({
          year: Number(args.year),
          month: Number(args.month),
          day: Number(args.day),
          hour: Number(args.hour),
          minute: Number(args.minute),
          utcOffsetHours: Number(args.utcOffsetHours),
          longitudeDeg: Number(args.longitudeDeg),
        });
      } else if (name === "list_supported_cities") {
        payload = BIRTH_CITIES;
      } else {
        return {
          jsonrpc: "2.0",
          id,
          error: { code: -32601, message: `Unknown tool: ${name}` },
        };
      }

      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
        },
      };
    } catch (err) {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [
            {
              type: "text",
              text: err instanceof Error ? err.message : "BaZi calculation error",
            },
          ],
        },
      };
    }
  }

  return {
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: `Method not found: ${req.method}` },
  };
}

if (require.main === module) {
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const msg = JSON.parse(trimmed);
      const reply = handleMcpRequest(msg);
      if (reply) process.stdout.write(JSON.stringify(reply) + "\n");
    } catch {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "Parse error" },
        }) + "\n"
      );
    }
  });
}
