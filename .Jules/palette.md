## 2026-04-12 - Framer Motion Component Focus Rings
**Learning:** Framer Motion components (e.g., `<motion.button>`) can lose default focus outlines, making them invisible to keyboard users and reducing accessibility.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-md`) to Framer Motion interactive elements to ensure keyboard focus visibility is maintained.
