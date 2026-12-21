# TaskFlow — Learn-by-Building Mini Project

One evolving project that covers every topic in the 26-week Europe backend plan.
Each week you add a feature, commit it, and write a short learning log.
By June 2027 this repo is your portfolio proof: Java depth, design patterns,
Spring Boot, Kafka, React/TypeScript, testing, Docker/Kubernetes, CI/CD.

**Domain:** a task & learning tracker — users create tasks, assign priorities,
get notified on completion, and see weekly progress analytics.

## How to use this repo
1. Follow the week-by-week map below (matches your calendar sessions).
2. Implement the week's feature yourself — scaffolds have `TODO(week-N)` markers.
3. Commit daily: `git commit -m "W3: HashMap internals + task index by status"`.
4. Copy `docs/learning-log/TEMPLATE.md` to `docs/learning-log/week-NN.md`, fill it in.
5. Push to GitHub at least every Sunday.

## Week → feature map
| Weeks | Topics | What you build here |
|---|---|---|
| 1 | Java basics, OOP pillars | `java-core/model`: Task, User, Project with encapsulation/inheritance/polymorphism |
| 2 | SOLID, design patterns | `java-core/patterns`: Singleton, Factory, Builder, Strategy, Observer, Decorator, Adapter, Facade, Command, Template Method |
| 3 | Collections, generics, lambdas | Task repository with List/Map/Set; custom generic `Repository<T>` |
| 4 | Streams, modern Java | `java-core/streams`: analytics over tasks (groupingBy, partitioningBy); records/sealed classes |
| 5 | Concurrency | `java-core/concurrency`: notification dispatcher with ExecutorService, CompletableFuture, virtual threads |
| 6 | JVM/GC | Profile the app, heap dump notes in learning log |
| 7 | SQL, JDBC | `sql/schema.sql` + queries; JDBC repository implementation |
| 8 | DSA, Python, C | DSA solutions folder; `scripts/` Python report generator; `c-examples/` memory demo |
| 9 | Spring Core, Maven/Gradle | `backend/` skeleton: DI, bean lifecycle, AOP logging aspect |
| 10 | Spring Boot REST, JPA | CRUD API + PostgreSQL, validation, exception handling, Testcontainers tests |
| 11 | Security, JWT, testing, Sonar | JWT auth, JUnit5/Mockito/AssertJ tests, SonarQube gate |
| 12 | GraphQL, Redis, Docker | GraphQL endpoint, Redis cache, Dockerfile + compose |
| 13 | Microservices, saga/outbox | Split notification service; outbox events |
| 14 | Kafka | Task-completed events via Kafka, idempotent consumer |
| 15 | Kubernetes, Jenkins CI/CD | `k8s/` manifests, `Jenkinsfile`, GitHub Actions workflow |
| 16 | AWS, observability | Deploy to AWS, metrics/tracing/logging dashboards |
| 17 | JavaScript, HTML, SCSS | `frontend/` static slice, ES6+ exercises |
| 18 | TypeScript, React | Typed React app consuming the API |
| 19 | Redux, Jest, Playwright, Selenium | Redux store, unit + E2E tests |
| 20–22 | System design, mocks | `docs/system-design/` write-ups per design |
| 23–26 | Applications | README polish, demo video/GIF, architecture diagram |

## Design patterns included (Week 2, reused throughout)
Singleton (config), Factory (notification channel), Builder (Task builder),
Strategy (priority scoring), Observer (task events), Decorator (logging task service),
Adapter (legacy CSV import), Facade (TaskFlowFacade), Command (undoable actions),
Template Method (report generator). Each pattern file explains: problem, solution,
when to use, interview talking points.

## Run (once backend weeks are done)
```bash
docker compose up --build     # API + PostgreSQL + Redis + Kafka
cd frontend && npm install && npm run dev
```

## Learning log
See `docs/learning-log/` — one file per week: what I learned, code I wrote,
what confused me, interview explanation in my own words.

## PWA: daily progress + analytics (`pwa/`)
A working Progressive Web App version of TaskFlow — no build step, vanilla
HTML/CSS/JS (Week 17), ready to port to TypeScript/React (Week 18) and Redux (Week 19).
- To-do tasks with category, priority, due date, search/filter
- Daily check-in: study minutes, energy, learning notes
- Analytics: today %, streak, last-7-days completions, 14-day study minutes,
  completion by category, 12-week consistency heatmap, insights
- Offline-first (service worker), installable, data in localStorage, JSON export/import
- "Load Week 1 study tasks" seeds the first week of the study plan

Run locally:
```bash
cd pwa && python3 -m http.server 8000   # open http://localhost:8000
```
Later evolution: sync to the Spring Boot API (Weeks 10-14), analytics endpoint
with SQL aggregations, charts from real backend data.
