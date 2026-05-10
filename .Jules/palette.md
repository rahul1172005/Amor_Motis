## 2026-05-10 - Next.js Build Requirements
**Learning:** Next.js `pnpm build` fails if there are unresolved ESLint warnings (like unescaped quotes or missing exhaustive-deps).
**Action:** Always run `pnpm lint` and `pnpm build` to verify code modifications, and use eslint-disable directives if necessary to prevent build failures during micro-UX improvements.
