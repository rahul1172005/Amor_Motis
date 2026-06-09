## 2026-06-09 - Framer Motion Focus Styles
**Learning:** Framer Motion components (like `<motion.a>` and `<motion.button>`) drop native focus rings when customized. It requires explicit Tailwind utilities (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`) to restore them for keyboard navigation.
**Action:** Always test keyboard navigation (Tab order) on Framer Motion elements using Playwright's `page.keyboard.press('Tab')`.
