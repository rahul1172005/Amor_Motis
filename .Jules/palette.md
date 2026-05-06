## 2026-05-06 - Combining ARIA and Focus Visibility on Framer Motion Components
**Learning:** Framer Motion components (`<motion.button>`, `<motion.a>`) often lose default focus outlines in this Next.js project. In addition, interactive elements like mobile menu toggles frequently lack semantic labeling.
**Action:** Always verify that Framer Motion interactive elements include both `focus-visible:outline-none focus-visible:ring-2` (using project variables like `--accent`) and appropriate ARIA attributes (`aria-label`, `aria-expanded`) to ensure full keyboard and screen reader accessibility.
