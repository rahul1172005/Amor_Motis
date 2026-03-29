## 2024-03-29 - Framer Motion Default Outlines
**Learning:** Framer Motion `<motion.button>` components in this project lose default focus outlines, making them inaccessible for keyboard navigation.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2`) along with `rounded-*` to ensure proper keyboard accessibility.
