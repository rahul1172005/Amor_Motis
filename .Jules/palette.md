## 2024-05-18 - Framer Motion Nav Links lose keyboard focus
**Learning:** `motion.a` and `motion.button` components naturally swallow default focus-visible outlines in this codebase.
**Action:** Always explicitly apply `focus-visible:outline-none focus-visible:ring-2` to these interactive components.
