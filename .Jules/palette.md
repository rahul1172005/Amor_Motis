## 2024-05-20 - Missing Focus States on Framer Motion Components
**Learning:** Framer Motion components (e.g., `<motion.button>`, `<motion.a>`) may lose default focus outlines when animated or styled, hurting keyboard accessibility.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2`) to interactive Framer Motion elements to ensure they remain keyboard accessible.
