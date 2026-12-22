# Orchestrator

Install all workspace dependencies from the repository root:

```bash
bun install
```

The shared database client is provided by `@workspace/database`. From the
repository root, run:

```bash
bun run agent_runner/orchestrator/index.ts
```

To type-check all workspace applications:

```bash
bun run typecheck
```
