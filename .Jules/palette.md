## 2024-05-18 - Framer Motion Focus Styles
**Learning:** Framer Motion components (e.g., `<motion.button>`, `<motion.a>`) in this project lose their default focus outlines, making them inaccessible to keyboard users out of the box.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`) to interactive Framer Motion elements to ensure keyboard accessibility.
