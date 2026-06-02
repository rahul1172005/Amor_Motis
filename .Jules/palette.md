## 2024-06-25 - Framer Motion Component Focus States
**Learning:** Framer Motion components (like `<motion.a>` and `<motion.button>`) frequently lose their native focus outlines, making keyboard navigation difficult or invisible.
**Action:** Always explicitly apply Tailwind's `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm`) to interactive `motion.*` components to ensure accessibility is maintained during animations.
