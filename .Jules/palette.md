## 2024-05-18 - Framer Motion Mobile Menu Accessibility
**Learning:** Icon-only framer-motion buttons (like mobile hamburger menus) lack basic accessibility (ARIA labels/expanded states) and keyboard focus styles by default.
**Action:** Always verify `aria-label`, `aria-expanded` and add explicit `focus-visible` Tailwind classes to interactive `motion.button` components to maintain keyboard accessibility.
