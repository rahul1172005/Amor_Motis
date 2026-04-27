## 2026-04-27 - Focus Outlines on Framer Motion Components
**Learning:** Framer Motion components (like `<motion.button>`) often lose their default browser focus outlines. This can inadvertently make interactive elements inaccessible to keyboard users.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-md`) to Framer Motion components to ensure visible focus states are maintained for keyboard navigation.
