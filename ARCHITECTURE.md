# Architecture

## Overview

Final Exam Knowledge Map is a local-first single-page web application built with Next.js. There is no backend, no authentication, and no cloud sync. All data is stored in `localStorage`.

## Folder Structure

```
/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with nav
│   ├── page.tsx            # Dashboard (/)
│   ├── map/page.tsx        # Course Map (/map)
│   ├── session/page.tsx    # Study Session (/session)
│   └── review/page.tsx     # Review Queue (/review)
│
├── components/             # Shared, reusable UI components
│   └── (e.g. Button, Badge, Card, ProgressBar)
│
├── features/               # Feature-scoped modules
│   ├── courses/            # Course and cluster management
│   ├── session/            # Study session logic
│   └── review/             # Review queue logic
│
├── lib/                    # Pure utilities
│   ├── storage.ts          # localStorage read/write helpers
│   └── mock-data.ts        # Mock seed data for development
│
└── types/
    └── index.ts            # Shared domain types
```

## State Management

Zustand stores are defined inside `features/` alongside the UI components that use them. Each store is responsible for a single feature domain (courses, session, review).

## Persistence

A thin `lib/storage.ts` abstraction wraps `localStorage`. Zustand stores hydrate from storage on mount and persist on state changes.

## Data Model (core types)

| Entity | Key fields |
|---|---|
| `Course` | id, title, examDate, clusterIds |
| `TopicCluster` | id, title, courseId, topicIds, dependsOn |
| `Topic` | id, title, status, confidence, clusterId, lastStudied |

See `types/index.ts` for the full type definitions.

## Routing

| Route | Purpose |
|---|---|
| `/` | Dashboard — summary stats and quick access |
| `/map` | Course Map — knowledge graph visualization |
| `/session` | Study Session — active topic study + confidence logging |
| `/review` | Review Queue — topics flagged for re-study |
