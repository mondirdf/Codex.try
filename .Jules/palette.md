# Palette Journal

## 2025-05-14 - Inline styles for constraint compliance
**Learning:** In repositories with strict "no custom CSS" rules and no utility-first framework (like Tailwind), essential layout styling for micro-UX additions must be handled via inline styles to ensure the feature remains functional and visually correct while adhering to project boundaries.
**Action:** Always check for project-specific CSS constraints before adding rules to global stylesheets; use inline styles as a fallback for high-impact micro-UX changes if new classes are forbidden.

## 2025-05-14 - Character counters in RTL
**Learning:** For numeric counters in RTL layouts (e.g., "0 / 500"), applying `dir="ltr"` is crucial to prevent the number order and separators from being reversed by the browser's RTL logic, ensuring the count remains intuitive for users.
**Action:** Always wrap numeric fraction displays in `dir="ltr"` when working within an RTL primary context.
