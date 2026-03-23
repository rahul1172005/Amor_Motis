## 2026-03-23 - Mobile Menu Button Accessibility
**Learning:** Icon-only mobile menu buttons in Next.js/framer-motion setups often lack basic ARIA attributes (label, expanded, controls) and visible keyboard focus states, making navigation difficult for screen reader and keyboard users.
**Action:** Always ensure icon-only buttons receive descriptive aria-labels, aria-expanded/controls if they toggle content, and clear focus-visible styles.
