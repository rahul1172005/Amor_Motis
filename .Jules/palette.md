## 2024-05-15 - Framer Motion & Focus Outlines
**Learning:** Framer Motion components (`<motion.button>`, `<motion.a>`) often lose default browser focus outlines, creating critical accessibility barriers for keyboard users who cannot see their tab position.
**Action:** Always explicitly apply `focus-visible:outline-none focus-visible:ring-2` (and optionally a ring color like `focus-visible:ring-[#AA8D6F]`) to interactive `motion.*` components to ensure a clear, consistent focus state during keyboard navigation.
