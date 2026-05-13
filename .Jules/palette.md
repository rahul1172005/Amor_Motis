## 2024-05-14 - Navbar Accessibility
**Learning:** Icon-only buttons using Lucide React (`<Menu />`, `<X />`) in Framer Motion components (`<motion.button>`) lack accessible names and default keyboard focus outlines.
**Action:** Always add dynamic `aria-label` based on state and apply explicit `focus-visible` Tailwind utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg`) to ensure keyboard users and screen readers can interact with them.
