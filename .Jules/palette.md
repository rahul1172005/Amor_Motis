## 2026-05-28 - Framer Motion Mobile Menu Button Accessibility
**Learning:** Icon-only `<motion.button>` elements generated with Framer Motion frequently lose their default focus outlines, making keyboard navigation difficult for visually impaired users. Furthermore, mobile menus often omit `aria-expanded` attributes.
**Action:** Always explicitly apply Tailwind `focus-visible` outline/ring utilities and dynamic `aria-expanded` / `aria-label` attributes to interactive Framer Motion toggle elements like mobile menus.
