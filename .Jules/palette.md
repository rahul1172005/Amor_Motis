
## 2026-06-10 - Added ARIA attributes to mobile menu button
**Learning:** Icon-only buttons used for mobile menus in Framer Motion components often lack screen reader accessibility. Using an explicit \`aria-label\` based on state, along with \`aria-expanded\` and \`aria-controls\`, greatly improves context for screen readers.
**Action:** Always add stateful ARIA attributes to interactive toggle buttons, and ensure proper focus styling is applied for keyboard users.
