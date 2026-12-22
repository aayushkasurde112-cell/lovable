# Backend

Install dependencies from the repository root with `bun install`.

The shared Prisma schema, client, and migrations live in `packages/database`.
Set `DATABASE_URL` in the root `.env` file or in the shell environment, then run
database commands from the repository root:

```bash
bun run db:generate
bun run db:migrate
```

Run the backend entry point with `bun run backend/index.ts` from the repository
root.
