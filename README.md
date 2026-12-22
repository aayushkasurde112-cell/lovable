<div align="center">

# Lovable

### Type a prompt. Get a React app.

A learning project that builds a [Lovable](https://lovable.dev)-style **prompt-to-app builder** from scratch.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)
![Express](https://img.shields.io/badge/Express-404040?style=for-the-badge&logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![E2B](https://img.shields.io/badge/E2B_Sandbox-FF8800?style=for-the-badge)

</div>

---

## ◆ The idea in 30 seconds

1. You send a **prompt**, such as *"make me a todo app"*.
2. The **backend** saves your project and creates a **sandbox** (a safe, separate computer in the cloud).
3. The **orchestrator** picks a **worker** machine to handle the job.
4. The **worker** runs an AI agent that writes the code inside the sandbox.
5. You see your app running live.

> Think of a restaurant: the **backend** is the waiter, the **orchestrator** is the manager, the **worker** is the chef and the **sandbox** is the kitchen.

---

## ◈ Architecture

This is the design the project is being built towards. The numbers show the order of steps. The numbers show the order of steps. Dotted lines are **not built yet**.

<p align="center">
  <img src="docs/architecture.png" alt="Architecture diagram" width="520">
</p>

---

## ↳ What happens to a prompt

<p align="center">
  <img src="docs/request-flow.png" alt="Request flow diagram" width="850">
</p>

---

## ▤ Project structure

```text
lovable/
├── backend/                 # Public API: receives prompts
│   └── index.ts
│
├── agent_runner/
│   ├── orchestrator/        # Decides which worker gets the job
│   │   └── index.ts
│   └── worker/              # Will run the AI agent
│       └── index.ts
│
├── packages/
│   └── database/            # Shared by all the apps
│       ├── prisma/             # Schema and migrations
│       ├── generated/          # Auto-generated Prisma client
│       └── src/index.ts        # Exports `prisma`
│
├── e2b_template/            # Blueprint for the React sandbox
│   └── Dockerfile
│
├── package.json                # Bun workspaces
└── turbo.json                  # Turborepo tasks
```

This is a **monorepo**: several apps live in one repository and share code. Each app imports the same database client:

```ts
import { prisma } from "@workspace/database";
```

---

## ⛁ Database

<p align="center">
  <img src="docs/database.png" alt="Database diagram" width="520">
</p>

| Table | What it remembers |
|---|---|
| `projects` | Each app a user is building, its sandbox and its worker |
| `messages` | The chat history of a project |
| `worker_nodes` | The machines that can run agents |

`aliveAgentNodeId` points to a worker node by its ID. It is not a foreign key in the schema.

---

## ▸ Getting started

**You need:** [Bun](https://bun.sh), a PostgreSQL database and an [E2B](https://e2b.dev) API key.

**1. Clone and install**

```bash
git clone https://github.com/aayushkasurde112-cell/lovable.git
cd lovable
bun install
```

**2. Create a `.env` file in the root folder**

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/lovable"
E2B_API_KEY="your-e2b-api-key"
```

**3. Set up the database**

```bash
bun run db:generate
bun run db:migrate
```

**4. Start the orchestrator** (from the root folder, so `.env` is loaded)

```bash
bun run agent_runner/orchestrator/index.ts
```

It listens on `http://localhost:3001`.

> **Note:** this project is still being built. The backend does not start a server yet, and the worker is not implemented.

---

<div align="center">

Built while learning, one block at a time.

</div>
