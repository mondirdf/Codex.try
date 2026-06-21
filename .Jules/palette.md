# Palette Journal

## 2025-05-14 - Character Counters in RTL Layouts
**Learning:** For numeric or fractional character counters (e.g., "39 / 500") in RTL (Arabic) interfaces, applying `direction: ltr` ensures the numbers and slash are displayed in the intuitive "current / max" sequence rather than being flipped by the RTL context. Using a flex container (`.label-row`) with `justify-content: space-between` and `align-items: baseline` provides a clean, professional alignment between the field label and its metadata.
**Action:** Always wrap labels and counters in a flex row and force LTR direction on numeric counters in RTL projects.
