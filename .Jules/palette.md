## 2024-05-18 - Framer Motion Default Focus Rings
**Learning:** `<motion.button>` components often lack default browser focus indicators, hiding keyboard navigation state.
**Action:** Always explicitly apply `focus-visible:outline-none focus-visible:ring-2` to framer motion interactive elements, ideally tying into existing CSS variables for color consistency.