## 2024-05-18 - Framer Motion Component Focus Issues
**Learning:** By default, when `<motion.button>` or `<motion.a>` are used, they can sometimes lose the default browser focus outlines making them keyboard inaccessible.
**Action:** Always manually apply explicit Tailwind keyboard focus utilities (e.g., `focus-visible:outline-none focus-visible:ring-2`) to Framer Motion interactive elements to preserve keyboard accessibility.
