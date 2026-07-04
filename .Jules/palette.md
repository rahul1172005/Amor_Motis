## 2024-07-04 - Next.js Build Requirements
**Learning:** Next.js `pnpm build` fails when there are ESLint warnings or errors (such as missing hook dependencies or unescaped quotes), preventing simple UI changes from successfully building.
**Action:** When making micro-UX enhancements, expect to also resolve any existing or newly introduced ESLint errors in the files modified to ensure a successful production build.
