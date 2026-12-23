# SmartBaZi MCP Server (`smartbazi-mcp`)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-mazycc-smartbazi-mcp-ad4bf24b/badge.svg)](https://www.tensorblock.co/mcp/servers/github-mazycc-smartbazi-mcp-ad4bf24b)

[![smartbazi-mcp MCP server](https://glama.ai/mcp/servers/mazycc/smartbazi-mcp/badges/score.svg)](https://glama.ai/mcp/servers/mazycc/smartbazi-mcp)

> Deterministic astronomical **BaZi (Four Pillars of Destiny / 八字排盤 / 四柱推命)** Model Context Protocol (MCP) server with **True Solar Time**, **automatic historical IANA Daylight Saving Time**, **Hidden Stems**, **Ten Gods (十神 / 通変星)**, **80-year Da Yun**, and **Two-Chart Compatibility** — open-sourced by [SmartBaZi](https://smartbazi.com).

## Why Use an Astronomical MCP Server?

General-purpose LLMs routinely miscalculate 24 Solar Term cutoffs (such as **Li Chun / 立春**), ignore geographic longitude and the Equation of Time, overlook historical Daylight Saving Time, or hallucinate Hidden Stems and Ten Gods.

**`smartbazi-mcp`** separates math from narrative: every Heavenly Stem, Earthly Branch, Hidden Stem, Ten God, Life Stage, Na Yin, Day Master strength score, and 10-year Luck Pillar is calculated deterministically first so Claude, Cursor, Windsurf, or any MCP client interprets verified astronomical data.

### Interactive Web Studio
- **Free BaZi Calculator (English):** [https://smartbazi.com](https://smartbazi.com)
- **BaZi Chart Explorer & Ten Gods Matrix:** [https://smartbazi.com/bazi-chart](https://smartbazi.com/bazi-chart)
- **BaZi Compatibility Calculator:** [https://smartbazi.com/bazi-compatibility](https://smartbazi.com/bazi-compatibility)
- **免費八字排盤（台灣繁體中文版）：** [https://smartbazi.com/zh-tw](https://smartbazi.com/zh-tw)
- **四柱推命 無料鑑定・精密命式（日本語版）：** [https://smartbazi.com/ja](https://smartbazi.com/ja)

---

## Key Astronomical Capabilities

- **Exact 24 Solar Term Boundaries**: Aligns Year (Li Chun, solar longitude 315°) and Month (12 Jie solar terms) using universal astronomical solar longitude instants across any global birth timezone.
- **True Solar Time + Automatic Historical DST**: Applies `Longitude Correction = 4 min × (Longitude − Standard Meridian)` + Spencer's 5-harmonic Equation of Time, automatically adjusting historical Daylight Saving Time via IANA tzdata (e.g., New York summer EDT, London BST, historical Taiwan 1975 DST).
- **Gregorian & Chinese Lunar Input**: Supports leap lunar months and strictly rejects non-existent calendar dates (e.g., Feb 29 on non-leap years or day 30 on 29-day small lunar months).
- **Unknown Birth Hour Mode**: Cleanly computes 3 Pillars (Year, Month, Day) without inventing a synthetic Hour Pillar.
- **Late Zi Hour (23:00–23:59) Toggle**: Supports both classical Night Zi (`late-zi-same-day`) and Early Zi rollover (`early-next-day`).
- **Two-Chart Synastry Engine**: Scores Five Stem Combinations (天干五合), Day Branch Spouse Palace harmonies/clashes (六合/三合/六沖/相害), and Useful God Five-Element complementarity.

---

## Available MCP Tools

| Tool | Purpose |
|---|---|
| `calculate_bazi_chart` | Full Four Pillars, Hidden Stems, Ten Gods, Twelve Life Stages, Na Yin, Day Master strength, Useful God, Five Elements balance, and 80-year Da Yun + annual Liu Nian. |
| `check_bazi_compatibility` | Deterministic two-chart synastry across Day Master chemistry, Spouse Palace harmony/clash, and elemental complementarity. |
| `calculate_true_solar_time` | Converts civil clock time into astronomical True Solar Time with transparent longitude and Equation of Time offsets. |
| `list_supported_cities` | Lists 45 built-in global cities (including 8 major Japanese cities from Sapporo 141.3°E to Naha 127.7°E) with longitude, standard UTC offset, and IANA timezone identifiers. |

---

## Quick Start

### Run Locally from Source
```bash
git clone https://github.com/mazycc/smartbazi-mcp.git
cd smartbazi-mcp
npm install
npm run build
npm test
```

### Claude Desktop / Cursor MCP Configuration
```json
{
  "mcpServers": {
    "smartbazi": {
      "command": "node",
      "args": ["/absolute/path/to/smartbazi-mcp/dist/server.js"]
    }
  }
}
```

### Run via Docker
```bash
docker build -t smartbazi-mcp .
docker run -i --rm smartbazi-mcp
```

---

## Glama MCP Server Listing

This server is listed on [Glama (`mazycc/smartbazi-mcp`)](https://glama.ai/mcp/servers/mazycc/smartbazi-mcp), where you can:

- browse the server's 4 tools and check its quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

---

## License

MIT © [SmartBaZi](https://smartbazi.com) · Support: `support@smartbazi.com`
