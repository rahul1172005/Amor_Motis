## 2024-06-08 - Keyboard Focus Accessibility for Framer Motion

**Learning:** Framer Motion components (like `<motion.button>`) tend to lose standard browser focus outlines, creating an accessibility issue where keyboard navigation focus is invisible to users navigating with Tab.
**Action:** Always explicitly apply focus visibility styles when using Framer Motion interactive elements (e.g., adding Tailwind utility classes `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg`) to ensure clear visual focus indicators remain intact.
