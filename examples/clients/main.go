// Minimal GraphWiz MCP client in Go, stdlib only.
// Usage: export GW_API_KEY=gw_live_YOUR_KEY && go run main.go
package main

import (
	"bufio"
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"
)

const url = "https://graphwiz.ai/mcp"

func rpc(client *http.Client, payload map[string]any, sessionID string) (map[string]any, string) {
	body, _ := json.Marshal(payload)
	req, _ := http.NewRequest("POST", url, bytes.NewReader(body))
	req.Header.Set("Authorization", "Bearer "+os.Getenv("GW_API_KEY"))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json, text/event-stream")
	if sessionID != "" {
		req.Header.Set("Mcp-Session-Id", sessionID)
	}
	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()
	if sid := resp.Header.Get("Mcp-Session-Id"); sid != "" {
		sessionID = sid
	}
	sc := bufio.NewScanner(resp.Body)
	for sc.Scan() {
		line := sc.Text()
		if strings.HasPrefix(line, "data: ") {
			var msg map[string]any
			json.Unmarshal([]byte(strings.TrimPrefix(line, "data: ")), &msg)
			return msg, sessionID
		}
	}
	var msg map[string]any
	json.NewDecoder(resp.Body).Decode(&msg)
	return msg, sessionID
}

func main() {
	client := &http.Client{}
	init, sid := rpc(client, map[string]any{
		"jsonrpc": "2.0", "id": 1, "method": "initialize",
		"params": map[string]any{"protocolVersion": "2025-03-26", "capabilities": map[string]any{},
			"clientInfo": map[string]any{"name": "go-example", "version": "0.1.0"}},
	}, "")
	fmt.Println("server:", init["result"].(map[string]any)["serverInfo"])

	rpc(client, map[string]any{"jsonrpc": "2.0", "method": "notifications/initialized"}, sid)

	tools, _ := rpc(client, map[string]any{"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": map[string]any{}}, sid)
	fmt.Println("tools list received, count:", len(tools["result"].(map[string]any)["tools"].([]any)))

	result, _ := rpc(client, map[string]any{
		"jsonrpc": "2.0", "id": 3, "method": "tools/call",
		"params": map[string]any{"name": "web_search",
			"arguments": map[string]any{"query": "CISA KEV latest additions", "limit": 3}},
	}, sid)
	out, _ := json.Marshal(result["result"])
	fmt.Println(string(out)[:min(800, len(out))])
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
