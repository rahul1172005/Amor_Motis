## 2024-03-27 - Framer Motion Focus Outline Bug
**Learning:** Framer Motion components (like `<motion.button>`) strip default focus outlines when interacting via keyboard navigation, leading to a loss of accessibility context for interactive elements.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-md`) to ensure clear keyboard focus states on all `motion` interactive elements.
