
## 2026-07-08 - Focus Ring Visibility for Mobile Controls
**Learning:** When using Framer Motion on unstyled buttons (like mobile menu toggles), default browser focus rings are often suppressed. We must explicitly re-apply them.
**Action:** Use `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md` for all interactive icon-buttons.
