# Lovable

This repository uses Bun workspaces and Turborepo. Applications are in
`backend`, `agent_runner/orchestrator`, and `agent_runner/worker`; shared
packages are in `packages/`.

Install dependencies from the root:

```bash
bun install
```

The Prisma schema, migrations, generated client, and PostgreSQL client factory
are in `packages/database`. Configure `DATABASE_URL` in a root `.env` file or
the shell environment. The Prisma config also accepts the previous
`backend/.env` location.

Run shared database commands from the root:

```bash
bun run db:generate
bun run db:validate
bun run db:migrate
bun run --filter @workspace/database db:deploy
bun run --filter @workspace/database db:studio
```
