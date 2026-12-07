# torrentclaw-mcp

[![npm version](https://img.shields.io/npm/v/%40torrentclaw%2Fmcp)](https://www.npmjs.com/package/@torrentclaw/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![CI](https://github.com/torrentclaw/torrentclaw-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/torrentclaw/torrentclaw-mcp/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](https://nodejs.org)

TorrentClaw is a torrent search engine for movies and TV shows that aggregates 30+ sources and verifies what is really inside each file with TrueSpec, available on the web, as a Stremio addon, as Torznab for Sonarr/Radarr, and through its API and MCP server.

**torrentclaw-mcp** (`@torrentclaw/mcp`) is the official [Model Context Protocol](https://modelcontextprotocol.io/) server for [TorrentClaw](https://torrentclaw.com). It is for people who use AI assistants such as Claude Desktop, Claude Code, Cursor or VS Code and want them to find movies and TV shows, compare torrent releases by verified quality, get magnet links and check where a title is streaming. It runs locally over stdio (`npx -y @torrentclaw/mcp@0.2.3`) and calls the public TorrentClaw API at `https://torrentclaw.com`; it does not download anything itself. Search works without an API key, but a free TorrentClaw API key (`TORRENTCLAW_API_KEY`, from https://torrentclaw.com/register) is recommended: without it results omit info hashes and magnet links, and rate limits are lower. To download, organize and play what you find, use [unarr](https://unarr.app): one app to discover, organize and play movies and series from the sources you connect, with an optional agent on your PC or NAS that streams your library to any screen. TorrentClaw PRO includes an unarr+ account.

## Quick Start

```bash
TORRENTCLAW_API_KEY=your-key npx -y @torrentclaw/mcp@0.2.3
```

The npm package is **`@torrentclaw/mcp`** (scoped). Pin the version so `npx` never resolves an unexpected release.

An API key is **recommended**: get a free one at https://torrentclaw.com/register and set it in `TORRENTCLAW_API_KEY`. Without it, search still works but results omit info hashes and magnet links, and rate limits are lower.

## What can it do?

### Tools

| Tool                  | Description                                                                                                                                                                             |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `search_content`      | Search movies/shows with filters (query, type, genre, year, rating, quality, language, audio, HDR, season, episode, sort). Returns torrents, magnet links, and optional streaming info. |
| `autocomplete`        | Type-ahead search suggestions (up to 8 results). Use to validate titles before a full search.                                                                                           |
| `get_popular`         | Get popular content ranked by user clicks                                                                                                                                               |
| `get_recent`          | Get recently added content                                                                                                                                                              |
| `get_watch_providers` | Streaming availability by country (Netflix, Disney+, etc.)                                                                                                                              |
| `get_credits`         | Cast and director for a title                                                                                                                                                           |
| `get_torrent_url`     | Get .torrent file download URL from info hash                                                                                                                                           |
| `track_interaction`   | Track user interaction with a torrent (magnet click, download, copy)                                                                                                                    |
| `submit_scan_request` | Submit a torrent for audio/video quality analysis via [TrueSpec](https://github.com/torrentclaw/truespec)                                                                               |
| `get_scan_status`     | Check the status of a torrent scan request                                                                                                                                              |

### Resources

| URI                                | Description                                           |
| ---------------------------------- | ----------------------------------------------------- |
| `torrentclaw://stats`              | Catalog statistics (content/torrent counts by source) |
| `torrentclaw://presentation-guide` | How to present search results to users                |

### Prompts

| Prompt               | Description                                              |
| -------------------- | -------------------------------------------------------- |
| `search_movie`       | Search for a movie by title and get torrents + streaming |
| `search_show`        | Search for a TV show by title and get torrents           |
| `whats_new`          | Discover recently added movies and TV shows              |
| `where_to_watch`     | Find where to stream, rent, or buy a title               |
| `presentation_guide` | Guide for presenting torrent search results              |

## Configuration

### Claude Desktop

Add to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "torrentclaw": {
      "command": "npx",
      "args": ["-y", "@torrentclaw/mcp@0.2.3"],
      "env": { "TORRENTCLAW_API_KEY": "your-key" }
    }
  }
}
```

### Claude Code

Add to `.mcp.json` or `~/.claude/settings.json`:

```json
{
  "mcpServers": {
    "torrentclaw": {
      "command": "npx",
      "args": ["-y", "@torrentclaw/mcp@0.2.3"],
      "env": { "TORRENTCLAW_API_KEY": "your-key" }
    }
  }
}
```

### Environment Variables

| Variable              | Default                   | Description                                                           |
| --------------------- | ------------------------- | --------------------------------------------------------------------- |
| `TORRENTCLAW_API_URL` | `https://torrentclaw.com` | Base URL of the TorrentClaw API                                       |
| `TORRENTCLAW_API_KEY` | _(none)_                  | Recommended. Enables info hashes, magnet links and higher rate limits |

## FAQ

**Do I need an API key?**
No, but it is recommended. Without a key, search and streaming availability work, but results omit info hashes and magnet links and rate limits are lower. Get a free key at https://torrentclaw.com/register and set `TORRENTCLAW_API_KEY`.

**Does it download torrents?**
No. It only searches and returns metadata, magnet links and `.torrent` URLs. To download, organize and play, use [unarr](https://unarr.app) or your own client.

**Which clients does it work with?**
Any MCP client that can launch a stdio server: Claude Desktop, Claude Code, Cursor, Windsurf, VS Code and others. The package is `@torrentclaw/mcp`; the unscoped `torrentclaw-mcp` package is only an alias.

**What makes it different from other torrent MCP servers?**
Results come from TorrentClaw, which aggregates 30+ sources, matches them to TMDB metadata, scores each release by quality and can verify the real audio and video tracks of a file with [TrueSpec](https://github.com/torrentclaw/truespec). It also reports legal streaming availability by country.

**What is its MCP Registry name?**
`io.github.torrentclaw/torrentclaw-mcp` (see [`server.json`](server.json)).

## Project Structure

```
.
├── src/
│   ├── index.ts              # MCP server entry point
│   ├── config.ts             # Configuration & URL validation
│   ├── api-client.ts         # TorrentClaw API client with caching
│   ├── types.ts              # TypeScript interfaces for API responses
│   ├── prompts.ts            # MCP prompt definitions
│   ├── tools/                # MCP tool implementations
│   │   ├── search-content.ts
│   │   ├── autocomplete.ts
│   │   ├── get-popular.ts
│   │   ├── get-recent.ts
│   │   ├── get-watch-providers.ts
│   │   ├── get-credits.ts
│   │   ├── get-torrent-url.ts
│   │   ├── track-interaction.ts
│   │   └── scan-request.ts
│   ├── formatters/           # Output formatting
│   │   ├── content.ts
│   │   ├── providers.ts
│   │   └── credits.ts
│   └── resources/            # MCP resources
│       └── stats.ts
├── tests/                    # Test suite (vitest)
├── .github/workflows/        # CI/CD (lint, build, test, release)
├── .husky/                   # Git hooks (commit lint, prettier)
├── server.json               # Official MCP Registry metadata
├── Makefile                  # Dev workflow (build, test, lint, fmt)
├── CONTRIBUTING.md           # Contribution guidelines
├── LICENSE                   # MIT
└── README.md
```

## Development

```bash
git clone https://github.com/torrentclaw/torrentclaw-mcp.git
cd torrentclaw-mcp
make install
make build && make test
```

Test with MCP Inspector:

```bash
npx @modelcontextprotocol/inspector node build/index.js
```

## About TorrentClaw

[TorrentClaw](https://torrentclaw.com) is an open platform focused on improving the quality and reliability of torrent metadata. Our mission is to make torrent search engines more accurate and the torrent ecosystem healthier — by building tools that verify, enrich, and standardize metadata across the network.

torrentclaw-mcp is part of the TorrentClaw open-source ecosystem, alongside [TrueSpec](https://github.com/torrentclaw/truespec) (torrent metadata verification).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT License — see [LICENSE](LICENSE) for details.
