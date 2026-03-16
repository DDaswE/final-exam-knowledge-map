# Final Exam Knowledge Map

An open-source, local-first web app that helps you break a final exam into topic clusters, map dependencies between them, and track structured review progress.

## Features (MVP)

- Break exams into topic clusters with dependency relationships
- Track study progress and confidence per topic
- Visualize the knowledge map as a graph
- Review queue for topics flagged for re-study
- Fully local — no backend, no auth, no cloud sync

## Tech Stack

- **Next.js 15** (App Router) — framework
- **TypeScript** — type safety
- **Tailwind CSS** — styling
- **Zustand** — client-side state management
- **localStorage** — local-first persistence

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/           # Next.js App Router pages
components/    # Shared UI components
features/      # Feature-scoped modules (state + UI)
lib/           # Utilities and storage helpers
types/         # Shared TypeScript types
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for a full structural overview.

## License

MIT
