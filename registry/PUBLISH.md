# Publishing to the official MCP Registry

The server is published as `ai.graphwiz/mcp` (custom-domain namespace via
HTTP auth against graphwiz.ai).

## Auth (domain-based)

- Private key: Ed25519 seed, stored in the ansible sops vault
  (`weissto--ansible/secrets/production.enc.yaml`, key
  `marketplace_registrations.official_mcp_registry.private_key_hex`).
- Public proof record: `v=MCPv1; k=ed25519; p=juiydlM9dwT5Gix2Xd0oe/c7aXl8aDRbPeexxcjLb5w=`
  served at `https://graphwiz.ai/.well-known/mcp-registry-auth`
  (source: contextual-intelligence repo,
  `packages/client/public/.well-known/mcp-registry-auth`, deployed by CI).
- Login: `mcp-publisher login http --domain graphwiz.ai --private-key <hex>`

## Publish

```bash
cd registry
mcp-publisher publish
```

Bump `version` in server.json for each release.
