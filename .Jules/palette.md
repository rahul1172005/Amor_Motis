
## 2026-06-12 - Framer Motion Mobile Menu Accessibility
**Learning:** Icon-only Framer Motion components (like `<motion.button>`) used for mobile menus often lose default focus outlines and lack ARIA labels, making them completely invisible to screen readers and difficult to use for keyboard navigators. Furthermore, the `focus-visible` ring on these buttons must use existing design tokens (e.g. `var(--accent)`) to blend well.
**Action:** Always add dynamic `aria-label` (e.g., "Open menu" / "Close menu"), `aria-expanded`, and explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md`) to icon-only Framer Motion buttons.
