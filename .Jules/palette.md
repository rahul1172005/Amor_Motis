## 2026-06-04 - Framer Motion Components Accessibility
**Learning:** Framer Motion components (like `<motion.button>`) often lose default browser focus outlines. This breaks keyboard navigation for users relying on visual focus indicators.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2`) and ensure ARIA labels are present on icon-only buttons when using Framer Motion to ensure keyboard accessibility.
