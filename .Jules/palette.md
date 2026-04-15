## 2024-05-24 - Framer Motion Focus Outlines
**Learning:** Framer Motion components (like `<motion.button>` and `<motion.a>`) in this project lose their default focus outlines, making them inaccessible to keyboard users navigating via Tab.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-sm`) to interactive Framer Motion components to ensure keyboard accessibility.
