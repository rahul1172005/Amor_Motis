## 2025-02-26 - Restoring Default Focus Rings on Framer Motion Components
**Learning:** Framer Motion components (like `motion.a`, `motion.button`) sometimes lose their default focus outlines, making them completely inaccessible to keyboard navigation out-of-the-box in certain contexts.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2`) to interactive Framer Motion components to ensure visible focus indicators.
