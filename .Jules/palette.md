## 2024-05-18 - Framer Motion Keyboard Accessibility
**Learning:** Framer Motion components (e.g., `<motion.button>`) in this project lack default focus outline styles which can cause keyboard focus to be invisible, hampering accessibility.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`) to these components to ensure proper keyboard navigation visibility.
