## 2024-06-25 - Focus States in Framer Motion Components
**Learning:** Default browser focus outlines are often suppressed or stripped when using Framer Motion components (like `<motion.button>`), which significantly impacts keyboard accessibility.
**Action:** Always explicitly apply Tailwind `focus-visible` utility classes (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-md`) to interactive Framer Motion components to restore visible focus states for keyboard users.
