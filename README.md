# Apply Jet

Apply Jet is an AI-first academic application platform being explored by **Omid** and **Sina**.

This repository is the canonical, agent-readable memory for the venture. It exists so founders and AI agents can start new sessions without reconstructing the company from chat history.

## Start here

1. Read [`AGENTS.md`](AGENTS.md).
2. Read [`docs/00-working-model.md`](docs/00-working-model.md).
3. Read the file related to the current task.
4. Check [`sprints/CURRENT.md`](sprints/CURRENT.md) before proposing work.

## Live workspaces

- **Notion:** https://app.notion.com/p/39a3e09bcaf581d597c3ee6275cdc7bb
- **Miro:** Add the Apply Jet Venture Map URL after the board is created.

## Tool roles

- **Miro:** visual venture map, stage rooms, workflows, brainstorming.
- **Notion:** durable documentation, decisions, backlog, sprints, and task tracking.
- **GitHub:** canonical AI-agent context, version history, structured plans, and future product code.

## Repository map

| Path | Purpose |
|---|---|
| `AGENTS.md` | Mandatory instructions and context for AI agents |
| `docs/00-working-model.md` | One-screen summary of the venture |
| `docs/01-company-thesis.md` | Vision, scope, users, and durable assets |
| `docs/02-founder-operating-model.md` | Omid/Sina responsibilities and collaboration rules |
| `docs/03-venture-building-stages.md` | Stages used to build the company |
| `docs/04-product-pipeline.md` | Applicant-facing product and service pipeline |
| `docs/05-tooling-and-workflow.md` | How Miro, Notion, and GitHub interact |
| `docs/06-attention-safe-design.md` | Rules that keep the system usable |
| `docs/07-opportunity-landscape.md` | Modules, segments, and business-model options |
| `docs/08-risks-and-open-questions.md` | Major strategic risks and unresolved questions |
| `docs/09-decisions-and-constraints.md` | Current official decisions and non-decisions |
| `sprints/CURRENT.md` | Current founder sprint and next actions |
| `templates/` | Reusable stage, decision, sprint, and agent-handoff templates |
| `decisions/` | Individual architecture/strategy decision records |

## Status

**Venture stage:** Working model and full service-system mapping  
**MVP:** Not selected  
**Priority country for exploration:** Italy, without exclusivity  
**Primary product focus:** Discovery & Strategy plus Application Assembly

## Product-vision build

This repository also contains an exploratory bilingual product prototype. It is not an MVP decision or a production deployment. The catalog now reads real open-source institution and Italian program records from local PostgreSQL; funding, workflow, review, and assistant surfaces remain deterministic illustrative data and stay labeled at the point of use.

```bash
npm install
npm run db:up
npm run db:migrate
npm run dev
```

Open `http://localhost:3000/en` or `http://localhost:3000/fa`.

Verification commands:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Key routes: `/en`, `/fa`, `/en/demo`, `/fa/demo`, `/en/vision`, `/en/design-system`, `/en/catalog`, `/en/profile`, `/en/estimator`, `/en/account`, and `/en/history`.

The catalog and estimator remain noindexed while they are tested. Catalog records declare `source-backed-catalog`, confirmed applicant records declare `user-provided`, and the original fixtures retain `illustrative-demo` for isolated tests and demo workflows. See [`docs/CATALOG_ESTIMATOR.md`](docs/CATALOG_ESTIMATOR.md) for APIs, persistence, scoring behavior, acquisition safeguards, and deployment boundaries. Current source coverage and blocked acquisitions are recorded in [`docs/SOURCE_COVERAGE.md`](docs/SOURCE_COVERAGE.md).
