## 2024-03-24 - Framer Motion Mobile Navigation Accessibility
**Learning:** Mobile menu buttons wrapped in `<motion.button>` often lose default focus outlines, making them invisible to keyboard users. They also lack context for screen readers when using icon-only content (like Lucide's `<Menu />`).
**Action:** Always add `aria-label` (toggling based on state), `aria-expanded`, and explicit Tailwind focus classes (e.g., `focus-visible:ring-2 focus-visible:ring-[var(--accent)]`) to interactive icon-only motion elements.
