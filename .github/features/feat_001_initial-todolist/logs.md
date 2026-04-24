| Agent | State | Action |
| --- | --- | --- |
| pm | BRIEF_READY | — | "Created brief.md with 4 user stories (US-01 infra, US-02 CRUD backend, US-03 frontend, US-04 tests)" |
| lead | ROADMAP_READY | — | "ADR written in brief.md, backlog planned (19 tasks) in impl.md" |
| dev | IN_PROGRESS | — | "TASK-01 implemented ✓ — .gitignore créé (.env, node_modules/, dist/)" |
| dev | IN_PROGRESS | — | "TASK-02 implemented ✓ — .env.example créé (7 variables documentées)" |
| dev | IN_PROGRESS | — | "TASK-03 implemented ✓ — docker-compose.yml (3 services, build.args VITE_API_URL)" |
| dev | IN_PROGRESS | — | "TASK-04 implemented ✓ — NestJS init + TypeORM fail-fast (pas de fallback DB)" |
| dev | IN_PROGRESS | — | "TASK-05 implemented ✓ — Task entity + TaskStatus enum (À faire/En cours/Terminé)" |
| dev | IN_PROGRESS | — | "TASK-06 implemented ✓ — POST /tasks + CreateTaskDto (fail-fast titre)" |
| dev | IN_PROGRESS | — | "TASK-07 implemented ✓ — GET /tasks trié dueDate ASC" |
| dev | IN_PROGRESS | — | "TASK-08 implemented ✓ — PATCH /tasks/:id + UpdateTaskDto" |
| dev | IN_PROGRESS | — | "TASK-09 implemented ✓ — DELETE /tasks/:id" |
| dev | IN_PROGRESS | — | "TASK-10 implemented ✓ — ValidationPipe global + CORS fail-fast (CORS_ORIGIN)" |
| dev | IN_PROGRESS | — | "TASK-11 implemented ✓ — Dockerfile backend (multi-stage)" |
| dev | IN_PROGRESS | — | "TASK-12 implemented ✓ — React/Vite init + vitest config" |
| dev | IN_PROGRESS | — | "TASK-13 implemented ✓ — Dockerfile frontend (ARG VITE_API_URL + ENV avant build)" |
| dev | IMPL_DONE | — | "TASK-14..19 implementés ✓ — App.tsx (vue principale, formulaire, statut rapide, modale), 7 tests backend (tasks.service.spec.ts), 8 tests frontend RTL (App.test.tsx)" |
| lead | REVIEW_DONE | — | "Code review APPROVED — 0 CRITICAL, 0 MAJOR, 4 MINOR (synchronize:true, fallback vide VITE_API_URL, test titre manquant, STATUS_LABELS inutilisé)" |
| lead | VALIDATED | — | "Technical conformity confirmed — 7/7 ADR decisions met, 2 implicit drifts documented, spec.md updated with consolidated patterns" |
| pm | CLOSED | — | "Functional validation complete — 4 US / 23 AC, all satisfied. 4 MINOR gaps documented. feedback.md updated (+2 AVOID, +1 REINFORCE)" |
