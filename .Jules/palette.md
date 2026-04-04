## 2024-04-04 - Framer Motion Interactive Element Focus Loss
**Learning:** Interactive Framer Motion elements (like `<motion.button>`) in this app appear to lose standard keyboard focus indicators, rendering them invisible to keyboard-only users navigating the UI.
**Action:** Always explicitly apply Tailwind `focus-visible` utility classes (e.g., `focus-visible:outline-none focus-visible:ring-2`) and any necessary `aria-*` attributes (like `aria-label` and `aria-expanded`) to `<motion.*>` interactive components to maintain WCAG accessibility compliance.
