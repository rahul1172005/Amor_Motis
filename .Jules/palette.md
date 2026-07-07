## 2026-07-07 - Framer Motion Interactions Lose Default Focus
**Learning:** When replacing native elements with Framer Motion components (e.g., `<motion.button>`), they often lose default browser focus outlines, creating an accessibility regression for keyboard navigation.
**Action:** Always explicitly re-apply focus styles using Tailwind utilities (e.g., `focus-visible:outline-none focus-visible:ring-2`) and ensure proper ARIA labels are added for icon-only buttons built with Framer Motion.
