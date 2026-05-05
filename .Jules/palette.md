## 2024-05-05 - Focus rings on Framer Motion elements
**Learning:** `motion.button` components often lack visible focus outlines, even when keyboard focus is active, which causes a failure in a11y focus state visibility.
**Action:** Always explicitly append `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]` classes to interactive `motion.*` components to restore visible keyboard focus states.
