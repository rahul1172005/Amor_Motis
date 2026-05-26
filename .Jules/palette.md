## 2025-05-18 - Framer Motion Button Accessibility

**Learning:** `motion.button` components in this project lose default focus outlines. Relying on default browser focus states is insufficient for keyboard accessibility when using Framer Motion buttons here.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md`) to ensure clear focus indicators for keyboard users.
