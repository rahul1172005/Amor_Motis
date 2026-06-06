## 2024-06-06 - Unused Prop Spreading
**Learning:** Removing an unused prop like `asChild` from a destructured argument list in a component that spreads `...props` to a DOM element will cause the prop to be forwarded to the DOM, triggering a React "unrecognized prop" warning.
**Action:** When fixing unused variables in this scenario, alias the prop to a discarded name (e.g., `asChild: _asChild`) instead of removing it from the destructuring assignment.
