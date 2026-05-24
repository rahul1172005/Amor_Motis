## 2024-05-24 - Framer Motion Component Focus Accessibility
**Learning:** Framer Motion components (e.g., `<motion.button>`) in this Next.js project lose their default browser focus outlines.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg`) to interactive Framer Motion components to ensure they remain keyboard accessible and have clear focus indicators.
