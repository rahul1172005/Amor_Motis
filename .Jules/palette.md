## 2025-02-28 - Framer Motion Component Keyboard Accessibility
**Learning:** Custom Framer Motion components (like `<motion.button>` or `<motion.a>`) often strip default browser focus outlines, making keyboard navigation completely invisible to users relying on tab targeting.
**Action:** Always verify keyboard focus manually. For these components, apply explicit Tailwind classes like `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm` to guarantee accessible, clear visual focus rings without impacting mouse interactions.
