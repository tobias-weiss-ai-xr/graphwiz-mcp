#!/usr/bin/env python3
"""Minimal GraphWiz MCP client, Python stdlib only.

Usage: export GW_API_KEY=gw_live_YOUR_KEY && python3 python.py
"""
import json
import os
import urllib.request

URL = "https://graphwiz.ai/mcp"
KEY = os.environ["GW_API_KEY"]


def rpc(payload, session_id=None):
    req = urllib.request.Request(
        URL, data=json.dumps(payload).encode("utf-8"), method="POST"
    )
    req.add_header("Authorization", f"Bearer {KEY}")
    req.add_header("Content-Type", "application/json")
    req.add_header("Accept", "application/json, text/event-stream")
    if session_id:
        req.add_header("Mcp-Session-Id", session_id)
    with urllib.request.urlopen(req) as resp:
        session_id = resp.headers.get("Mcp-Session-Id") or session_id
        body = resp.read().decode("utf-8")
    for line in body.splitlines():  # streamable HTTP may answer as SSE
        if line.startswith("data: "):
            return json.loads(line[6:]), session_id
    return json.loads(body), session_id


msg, sid = rpc({
    "jsonrpc": "2.0", "id": 1, "method": "initialize",
    "params": {"protocolVersion": "2025-03-26", "capabilities": {},
               "clientInfo": {"name": "python-example", "version": "0.1.0"}},
})
print("server:", msg["result"]["serverInfo"])

rpc({"jsonrpc": "2.0", "method": "notifications/initialized"}, sid)

tools, sid = rpc({"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}}, sid)
print("tools:", [t["name"] for t in tools["result"]["tools"]])

result, _ = rpc({
    "jsonrpc": "2.0", "id": 3, "method": "tools/call",
    "params": {"name": "web_search",
               "arguments": {"query": "CISA KEV latest additions", "limit": 3}},
}, sid)
print(json.dumps(result["result"], indent=2)[:800])
