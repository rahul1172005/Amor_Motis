## 2024-05-18 - Framer Motion Focus Outlines
**Learning:** Framer Motion components (e.g., `<motion.button>`, `<motion.a>`) often lose default focus outlines, creating significant keyboard accessibility issues.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black`) to Framer Motion interactive elements to ensure clear focus indicators.
