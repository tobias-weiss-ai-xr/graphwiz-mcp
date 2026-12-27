// Minimal GraphWiz MCP client in Rust.
// Cargo.toml: reqwest = { version = "0.12", features = ["json"] }, tokio = { version = "1", features = ["full"] }
// Usage: export GW_API_KEY=gw_live_YOUR_KEY && cargo run
use reqwest::Client;
use serde_json::{json, Value};

const URL: &str = "https://graphwiz.ai/mcp";

async fn rpc(client: &Client, payload: Value, session_id: Option<String>) -> (Value, Option<String>) {
    let mut req = client
        .post(URL)
        .header("Authorization", format!("Bearer {}", std::env::var("GW_API_KEY").unwrap()))
        .header("Content-Type", "application/json")
        .header("Accept", "application/json, text/event-stream")
        .json(&payload);
    if let Some(sid) = &session_id {
        req = req.header("Mcp-Session-Id", sid);
    }
    let resp = req.send().await.unwrap();
    let sid = resp.headers().get("mcp-session-id").and_then(|v| v.to_str().ok()).map(String::from).or(session_id);
    let text = resp.text().await.unwrap();
    for line in text.lines() {
        if let Some(data) = line.strip_prefix("data: ") {
            return (serde_json::from_str(data).unwrap(), sid);
        }
    }
    (serde_json::from_str(&text).unwrap(), sid)
}

#[tokio::main]
async fn main() {
    let client = Client::new();
    let (init, sid) = rpc(&client, json!({
        "jsonrpc": "2.0", "id": 1, "method": "initialize",
        "params": {"protocolVersion": "2025-03-26", "capabilities": {},
                   "clientInfo": {"name": "rust-example", "version": "0.1.0"}}
    }), None).await;
    println!("server: {}", init["result"]["serverInfo"]);

    rpc(&client, json!({"jsonrpc": "2.0", "method": "notifications/initialized"}), sid.clone()).await;

    let (tools, sid) = rpc(&client, json!({"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}}), sid).await;
    println!("tools: {:?}", tools["result"]["tools"].as_array().unwrap().len());

    let (result, _) = rpc(&client, json!({
        "jsonrpc": "2.0", "id": 3, "method": "tools/call",
        "params": {"name": "web_search",
                   "arguments": {"query": "CISA KEV latest additions", "limit": 3}}
    }), sid).await;
    println!("{}", serde_json::to_string(&result["result"]).unwrap().chars().take(800).collect::<String>());
}
