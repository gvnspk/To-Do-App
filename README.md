# To-Do App — a PWA with Data Analytics

I am creating a **To-Do application which is a Progressive Web App (PWA) with
data analytics** built into it.

The idea is simple: instead of learning concepts in isolation, I incorporate
every skill I am learning directly into building this application. Each new
topic becomes a real feature of the app — so the codebase grows exactly as my
understanding grows, and every commit is proof of something I learned and applied.

## What the app does
- **Tasks:** create, prioritise, categorise and complete to-dos with due dates
- **Daily progress tracking:** a daily check-in (time spent, energy, notes),
  completion percentage for today, and a consistency streak
- **Data analytics:** last-7-days completions, study/activity minutes over
  14 days, completion by category, a 12-week consistency heatmap, and
  automatic insights (overall completion, best day, overdue warnings)
- **PWA:** installable on phone/desktop, works offline, data saved on-device,
  JSON export/import

## Skills I am incorporating as I learn them
| Area | How it lands in this app |
|---|---|
| Java & OOP | Core domain model (`java-core/model`) built on encapsulation, inheritance, polymorphism, abstraction |
| Design patterns | Singleton, Factory, Builder, Strategy, Observer, Decorator, Adapter, Facade, Command, Template Method — each used where the app genuinely needs it (`java-core/patterns`) |
| Collections, generics, streams | Task repository and analytics computations (`java-core/streams`) |
| Concurrency | Async notification dispatcher with executors and CompletableFuture |
| SQL & JDBC | PostgreSQL schema, indexes, transactions, outbox table (`sql/`) |
| Spring & Spring Boot | REST API, JPA, validation, exception handling (`backend/`) |
| Security | Spring Security + JWT authentication |
| GraphQL, Redis | GraphQL endpoint, caching layer |
| Microservices & Kafka | Notification service, saga/outbox, task-completed events |
| Docker, Kubernetes, CI/CD | Compose stack, K8s manifests, Jenkins + GitHub Actions pipelines |
| AWS & observability | Cloud deployment, metrics, tracing, logging |
| JavaScript, TypeScript, React | The PWA frontend (`pwa/`), evolving into a typed React app |
| Redux, Jest, Playwright, Selenium | State management and unit/E2E testing |
| Python & C | Report-generation script, memory-management examples |
| System design | Architecture write-ups for scaling the app (`docs/`) |

## Project structure
```
pwa/          The Progressive Web App (HTML/CSS/JS, service worker, manifest)
java-core/    Core Java: model, design patterns, streams, concurrency
backend/      Spring Boot API (REST, JPA, Security, GraphQL, Kafka, Redis)
frontend/     React + TypeScript client
sql/          Database schema and queries
k8s/          Kubernetes manifests
docs/         Learning log — one entry per week of building
scripts/      Python utilities
c-examples/   C programming examples
```

## Run the PWA

**On your phone (GitHub Pages):** in this repo go to
*Settings → Pages → Build and deployment → Deploy from a branch*, choose
`main` and `/ (root)`, then save. The app will be served from the repo's
GitHub Pages URL (the root page redirects to `pwa/`). Open that URL in
Safari, tap *Share → Add to Home Screen*, and it installs like a native
app and works offline.

**Locally:**
```bash
cd pwa && python3 -m http.server 8000
# open http://localhost:8000 — installable, works offline after first load
```

## Run the full stack (as the backend grows)
```bash
docker compose up --build     # API + PostgreSQL + Redis + Kafka
cd frontend && npm install && npm run dev
```

## Learning log
`docs/learning-log/` — one file per week: what I learned, what I built into
the app with it, and what I want to revisit. The app and the log grow together.
