// Minimal GraphWiz MCP client, Node 18+ (global fetch). No dependencies.
// Usage: export GW_API_KEY=gw_live_YOUR_KEY && npx tsx client.ts   (or compile)
const URL = "https://graphwiz.ai/mcp";
const KEY = process.env.GW_API_KEY!;

async function rpc(payload: object, sessionId?: string) {
  const resp = await fetch(URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${KEY}`,
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      ...(sessionId ? { "Mcp-Session-Id": sessionId } : {}),
    },
    body: JSON.stringify(payload),
  });
  const sid = resp.headers.get("mcp-session-id") ?? sessionId;
  const text = await resp.text();
  for (const line of text.split("\n")) {
    if (line.startsWith("data: ")) return [JSON.parse(line.slice(6)), sid] as const;
  }
  return [JSON.parse(text), sid] as const;
}

const [init, sid] = await rpc({
  jsonrpc: "2.0", id: 1, method: "initialize",
  params: { protocolVersion: "2025-03-26", capabilities: {},
            clientInfo: { name: "ts-example", version: "0.1.0" } },
});
console.log("server:", init.result.serverInfo);

await rpc({ jsonrpc: "2.0", method: "notifications/initialized" }, sid);

const [tools] = await rpc({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }, sid);
console.log("tools:", tools.result.tools.map((t: any) => t.name));

const [result] = await rpc({
  jsonrpc: "2.0", id: 3, method: "tools/call",
  params: { name: "web_search",
            arguments: { query: "CISA KEV latest additions", limit: 3 } },
}, sid);
console.log(JSON.stringify(result.result).slice(0, 800));
