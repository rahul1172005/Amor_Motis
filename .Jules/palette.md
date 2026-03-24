
## 2024-05-24 - Missing ARIA attributes on mobile menu buttons
**Learning:** Found that custom animated buttons (like framer-motion's motion.button) used for mobile menus often omit basic accessibility attributes like aria-label, aria-expanded, and focus styles, making them invisible or confusing to screen reader and keyboard users.
**Action:** Always verify that icon-only interactive elements, especially those controlling disclosures or dialogs, have explicit ARIA labels, expanded states, and visible focus styles.
