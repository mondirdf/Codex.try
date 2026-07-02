# Palette Journal

## 2025-05-14 - [Constraint] No New CSS Classes
**Learning:** The project has a strict boundary against adding new CSS classes to `styles.css`. Any micro-UX enhancement must rely exclusively on semantic HTML, ARIA attributes, or existing classes.
**Action:** Before implementing a feature like a character counter, check if the necessary layout classes (like `.label-row`) already exist. If not, pivot to a semantic/ARIA-only improvement (e.g., swatch accessibility) to respect the architectural boundaries.
