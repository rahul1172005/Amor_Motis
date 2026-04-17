## 2026-04-17 - Framer Motion Focus Loss
**Learning:** Framer Motion components (like `<motion.button>`) in this project lose default focus outlines, hindering keyboard accessibility.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2`) to ensure keyboard accessibility when using Framer Motion interactive elements.
