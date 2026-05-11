## 2026-05-11 - Framer Motion Focus Outlines
**Learning:** Framer Motion components (like `<motion.button>`) in this project strip default focus outlines. Keyboard accessibility is compromised unless styles are explicitly applied.
**Action:** Always manually apply `focus-visible` utility classes (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`) when making interactive Framer Motion components.
