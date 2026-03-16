# Claude Code — Scope Control Rules

This file enforces strict scope constraints for all Claude coding sessions on this project.

---

## Project Identity

**Final Exam Knowledge Map** — a local-first web app for mapping exam topics and tracking study progress.

Stack: Next.js 15, TypeScript, Tailwind CSS, Zustand, localStorage.

---

## Hard Rules (never violate)

1. **No backend.** Do not add API routes, databases, ORMs, or server actions that persist data externally.
2. **No authentication.** Do not add login, sessions, OAuth, or any user identity system.
3. **No cloud sync.** Do not integrate any cloud storage, sync service, or remote data fetching.
4. **No AI/LLM integration.** Do not call Claude API or any other AI service.
5. **No scope creep.** Only implement the exact feature described in the task prompt. Stop when done.
6. **No broad refactors.** Do not refactor code unrelated to the current task.
7. **No unnecessary abstractions.** Do not create helpers, HOCs, or utilities unless they are directly required.
8. **No premature generalization.** Three similar lines of code is better than a premature abstraction.

---

## Implementation Guidelines

- Follow the folder structure defined in `ARCHITECTURE.md`.
- New domain types go in `types/index.ts`.
- localStorage access goes through `lib/storage.ts` only.
- Zustand stores go inside `features/<feature>/store.ts`.
- Shared UI components go in `components/`.
- Feature-specific UI goes in `features/<feature>/`.
- Keep components small and typed.
- Use Tailwind for all styling — no CSS modules, no styled-components.

---

## Workflow

- Check `TASKS.md` to understand what phase is being worked on.
- Implement only the specific task requested.
- After finishing, summarize the files changed and stop.
- Do not speculatively implement future phases.

---

## What "Done" Means

A task is done when:
- The requested feature works with mock/local data.
- TypeScript compiles without errors.
- No console errors at runtime.
- No unrelated files were modified.
