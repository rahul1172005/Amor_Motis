## 2024-05-18 - Missing ARIA Labels on Icon-only Buttons
**Learning:** Icon-only interactive elements like the mobile menu button (Hamburger/X icons) and social icons often lack accessibility context, causing screen readers to announce unhelpful descriptions or nothing at all.
**Action:** Always verify that buttons or links containing only icons have an `aria-label` attribute (e.g. `aria-label="Open menu"`) to provide clear intent for assistive technologies.
