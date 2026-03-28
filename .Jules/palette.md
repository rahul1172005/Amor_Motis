
## 2025-02-14 - Framer Motion Keyboard Accessibility
**Learning:** Framer Motion components (like `<motion.a>` or `<motion.button>`) lose the browser's default focus outlines, making keyboard navigation difficult or impossible to see.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-sm`) to interactive `motion.*` elements.
