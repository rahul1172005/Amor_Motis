## 2024-06-21 - Accessible Mobile Menu Button
**Learning:** `motion.button` and other Framer Motion interactive components often lose default browser focus outlines. Icon-only buttons also require explicit `aria-label` and `aria-expanded` attributes for screen readers to properly interpret state and purpose.
**Action:** Always manually add explicit `focus-visible` Tailwind classes (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg`) and required `aria-*` attributes when building custom interactive components with Framer Motion.
