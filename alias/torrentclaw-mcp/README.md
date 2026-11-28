# torrentclaw-mcp (alias)

This package only exists so that `npx torrentclaw-mcp` cannot be squatted. It depends on and runs the official package, **[`@torrentclaw/mcp`](https://www.npmjs.com/package/@torrentclaw/mcp)**.

Use the official package directly:

```bash
npx -y @torrentclaw/mcp@0.2.3
```

Docs: https://github.com/torrentclaw/torrentclaw-mcp#readme

## Publishing (maintainers)

Keep `version` and the `@torrentclaw/mcp` dependency equal to the latest published official version, then:

```bash
cd alias/torrentclaw-mcp && npm publish --access public
```
