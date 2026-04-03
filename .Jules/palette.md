## 2025-04-03 - Framer Motion Component Focus Rings
**Learning:** In this project, Framer Motion interactive components (like `<motion.button>` and `<motion.a>`) do not retain native browser focus rings automatically. Relying purely on framer-motion interactions leaves keyboard navigation practically invisible.
**Action:** When adding or updating interactive `<motion.*>` components, ALWAYS explicitly add Tailwind's `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black`) to ensure clear focus indicators for keyboard navigation users.
