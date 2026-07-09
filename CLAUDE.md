\# CLAUDE.md



\## Project

AI Chat Widget — a vanilla JS embeddable chat component powered by the OpenAI API.



\## Stack

\- HTML, CSS, JavaScript (no frameworks)

\- OpenAI API (chat completions, streaming)

\- No build tools — keep it dependency-light



\## Conventions

\- Commit messages follow Conventional Commits (feat, fix, docs, chore, style, refactor, test)

\- Keep JS modular: separate files for API logic, DOM rendering, and event handling

\- Use `const`/`let`, no `var`

\- API keys never committed — use `.env` and load via a small server-side proxy (never expose the key client-side in production)

\- Comment non-obvious logic, especially around streaming/async handling



\## Notes for AI assistant

\- Prioritize readability over cleverness — this is a learning capstone

\- Suggest one improvement at a time when reviewing code, don't rewrite wholesale

