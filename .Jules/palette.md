## 2024-06-13 - Focus Styles on Framer Motion Buttons
**Learning:** Framer Motion components (e.g., `<motion.button>`) in this project lose default focus outlines, making them inaccessible via keyboard.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`) to ensure keyboard accessibility.
