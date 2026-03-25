## 2024-03-22 - Framer Motion Default Focus Styles
**Learning:** Framer Motion `<motion.button>` elements often lose their default browser focus outlines, leading to hidden focus states for keyboard users.
**Action:** When implementing interactive Framer Motion elements like `<motion.button>` or `<motion.a>`, explicitly add Tailwind focus-visible utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color] rounded-[x]`) to ensure focus states remain visible and accessible.
