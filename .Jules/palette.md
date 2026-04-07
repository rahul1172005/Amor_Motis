## 2026-04-07 - Framer Motion Icon Buttons
**Learning:** Icon-only buttons animated with Framer Motion (e.g., `<motion.button>`) often lack accessible names (ARIA labels) and visible focus states, making them difficult to use for screen reader and keyboard users.
**Action:** Always add `aria-label` (and related attributes like `aria-expanded` for menus) and explicit `focus-visible` utility classes (e.g., `focus-visible:outline-none focus-visible:ring-2`) to `<motion.button>` components used for icons.
