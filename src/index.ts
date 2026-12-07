#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { TorrentClawClient } from "./api-client.js";
import { config } from "./config.js";
import { registerSearchContent } from "./tools/search-content.js";
import { registerGetPopular } from "./tools/get-popular.js";
import { registerGetRecent } from "./tools/get-recent.js";
import { registerGetTorrentUrl } from "./tools/get-torrent-url.js";
import { registerAutocomplete } from "./tools/autocomplete.js";
import { registerStatsResource } from "./resources/stats.js";
import { registerPresentationGuideResource } from "./resources/presentation-guide.js";
import { registerPrompts } from "./prompts.js";

const client = new TorrentClawClient();

const server = new McpServer({
  name: "torrentclaw",
  version: config.version,
  description:
    "Search and discover movies and TV shows with torrent downloads and streaming availability. Start with autocomplete to validate titles, then search_content for full results with torrents (pass country to include where to stream). Use get_popular/get_recent to browse and get_torrent_url for a .torrent file.",
});

// Register tools
registerSearchContent(server, client);
registerAutocomplete(server, client);
registerGetPopular(server, client);
registerGetRecent(server, client);
registerGetTorrentUrl(server, client);

// Register resources
registerStatsResource(server, client);
registerPresentationGuideResource(server);

// Register prompts
registerPrompts(server);

// Graceful shutdown
process.on("SIGTERM", () => process.exit(0));
process.on("SIGINT", () => process.exit(0));

// Connect via STDIO
const transport = new StdioServerTransport();
await server.connect(transport);
console.error("TorrentClaw MCP server running on stdio");
