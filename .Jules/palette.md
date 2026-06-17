## 2025-02-14 - Framer Motion Default Focus Loss
**Learning:** In this Next.js project, `<motion.button>` components often lose the default browser focus outlines, making them inaccessible to keyboard users unless explicitly styled.
**Action:** Always apply explicit Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`) and necessary ARIA attributes when using Framer Motion interactive elements.
