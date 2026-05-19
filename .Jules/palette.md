## 2024-03-01 - Framer Motion Focus Management
**Learning:** Framer Motion components drop default focus outlines when active. Keyboard accessibility is heavily compromised for standard buttons. Icon-only buttons also require specific labelling.
**Action:** Always add explicit `focus-visible:outline-none focus-visible:ring-2` Tailwind classes to `motion.button` instances, along with dynamic `aria-label` attributes where text content is visually hidden or icons are used instead.
