# Implementation Checklist

Phased task list for building the Final Exam Knowledge Map MVP incrementally.

---

## Phase 1 — Project Skeleton

- [x] Initialize Next.js with TypeScript and Tailwind CSS
- [x] Set up folder structure (`app`, `components`, `features`, `lib`, `types`)
- [x] Add placeholder pages (Dashboard, Course Map, Session, Review Queue)
- [x] Define core domain types (`Course`, `TopicCluster`, `Topic`)
- [x] Add README.md, ARCHITECTURE.md, TASKS.md, CLAUDE.md

---

## Phase 2 — Data Layer

- [ ] Implement `lib/storage.ts` — localStorage read/write helpers
- [ ] Add mock seed data in `lib/mock-data.ts`
- [ ] Create Zustand store for courses and clusters (`features/courses/store.ts`)
- [ ] Hydrate store from localStorage on mount; persist on change

---

## Phase 3 — Course & Cluster Management

- [ ] UI to create a new course with exam date
- [ ] UI to add topic clusters to a course
- [ ] UI to add topics to a cluster
- [ ] UI to define cluster dependencies (prerequisite links)
- [ ] Display course list on Dashboard

---

## Phase 4 — Study Session

- [ ] Session page: select a cluster to study
- [ ] List topics in the selected cluster
- [ ] Mark topic as studied; log confidence level (1–5)
- [ ] Flag topic for review
- [ ] Persist session progress to store/localStorage

---

## Phase 5 — Review Queue

- [ ] Show all topics flagged for review
- [ ] Sort by priority (low confidence first, then oldest last-studied)
- [ ] Allow clearing a topic from the review queue after re-study
- [ ] Show last-studied date and current confidence

---

## Phase 6 — Knowledge Map Visualization

- [ ] Render topic clusters as nodes in a canvas/SVG graph
- [ ] Draw dependency edges between clusters
- [ ] Color-code nodes by study status
- [ ] Click node to navigate to session for that cluster

---

## Phase 7 — Dashboard Stats

- [ ] Display total courses, clusters, topics
- [ ] Display overall progress (% confident)
- [ ] Display count of topics due for review
- [ ] Show upcoming exam dates

---

## Out of Scope (MVP)

- No backend / API
- No authentication
- No cloud sync
- No AI/LLM integration
- No mobile-specific layout
- No collaboration features
