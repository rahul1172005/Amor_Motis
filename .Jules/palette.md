
## 2024-05-15 - Interactive Framer Motion Element Focus & Accessibility
**Learning:** Found that custom Framer Motion components (`<motion.button>`) used for icon-only actions (like mobile menus) often lack default focus outlines and essential ARIA attributes, breaking keyboard navigation and screen reader support.
**Action:** Always ensure custom interactive elements have explicitly applied Tailwind `focus-visible` classes (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AA8D6F] rounded-lg`), as well as `aria-label` for icon-only buttons and `aria-expanded` when acting as a toggle.
