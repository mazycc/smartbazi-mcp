import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SERVER_PATH = join(__dirname, "..", "dist", "server.js");

function runRpcBatch(messages) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [SERVER_PATH], {
      stdio: ["pipe", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => (stdout += d.toString()));
    child.stderr.on("data", (d) => (stderr += d.toString()));
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) return reject(new Error(`Exited ${code}: ${stderr}`));
      const lines = stdout
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((ln) => JSON.parse(ln));
      resolve(lines);
    });

    for (const msg of messages) {
      child.stdin.write(JSON.stringify(msg) + "\n");
    }
    child.stdin.end();
  });
}

describe("smartbazi-mcp compiled stdio JSON-RPC server", () => {
  it("handles initialize, ping, tools/list, chart with NY historical DST, compatibility, and invalid dates", async () => {
    const replies = await runRpcBatch([
      { jsonrpc: "2.0", id: 1, method: "initialize" },
      { jsonrpc: "2.0", id: 2, method: "ping" },
      { jsonrpc: "2.0", id: 3, method: "tools/list" },
      {
        jsonrpc: "2.0",
        id: 4,
        method: "tools/call",
        params: {
          name: "calculate_bazi_chart",
          arguments: {
            year: 1992,
            month: 8,
            day: 16,
            hour: 10,
            minute: 30,
            gender: "female",
            cityId: "new-york",
          },
        },
      },
      {
        jsonrpc: "2.0",
        id: 5,
        method: "tools/call",
        params: {
          name: "check_bazi_compatibility",
          arguments: {
            personA: { year: 1990, month: 5, day: 15, hour: 14, minute: 30, gender: "male", cityId: "taipei" },
            personB: { year: 1990, month: 5, day: 10, hour: 10, minute: 0, gender: "female", cityId: "taipei" },
          },
        },
      },
      {
        jsonrpc: "2.0",
        id: 6,
        method: "tools/call",
        params: {
          name: "calculate_bazi_chart",
          arguments: { year: 2023, month: 2, day: 29, gender: "female" },
        },
      },
      {
        jsonrpc: "2.0",
        id: 7,
        method: "tools/call",
        params: { name: "list_supported_cities", arguments: {} },
      },
    ]);

    assert.equal(replies.length, 7);
    assert.equal(replies[0].result.serverInfo.name, "smartbazi-mcp");
    assert.equal(replies[0].result.serverInfo.version, "1.0.1");
    assert.deepEqual(replies[1].result, {});
    assert.equal(replies[2].result.tools.length, 4);

    const chart = JSON.parse(replies[3].result.content[0].text);
    assert.equal(chart.inputSummary.effectiveUtcOffsetHours, -4);
    assert.equal(chart.inputSummary.dstActive, true);
    assert.equal(chart.trueSolarTime.trueSolarTime.hour, 9);

    const compat = JSON.parse(replies[4].result.content[0].text);
    assert.ok(compat.overallScore >= 60 && compat.overallScore <= 98);

    assert.equal(replies[5].result.isError, true);

    const cities = JSON.parse(replies[6].result.content[0].text);
    assert.equal(cities.length, 45);
    assert.ok(cities.some((c) => c.id === "sapporo" && c.nameJa === "札幌"));
    assert.ok(cities.some((c) => c.id === "naha" && c.nameJa.includes("那覇")));
  });
});
