## 2024-05-22 - Framer Motion Components Keyboard Accessibility
**Learning:** Framer Motion components (like `<motion.button>`) often lose default focus outlines, which degrades keyboard accessibility. This can result in invisible focus states, making the site difficult or impossible to navigate for keyboard users.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg`) to interactive Framer Motion components to ensure keyboard accessibility.
