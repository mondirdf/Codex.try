# Palette Journal

## 2026-02-13 - [Character Counter RTL Layout]
**Learning:** In an RTL layout, numeric or fractional strings (like "45 / 500") can appear visually flipped or confusing if left to inherit the RTL direction.
**Action:** Always apply `direction: ltr` to character counters or numeric indicators in RTL sites to ensure the "current / max" format remains intuitive and correctly ordered.

## 2026-02-13 - [Flexible Label Spacing]
**Learning:** Removing global margins from shared elements (like `label`) when introducing a wrapper (like `.label-row`) causes regressions in other parts of the form.
**Action:** Maintain global styles for basic elements and use child combinators (e.g., `.label-row label`) to reset specific instances when they are inside a specialized container that handles its own spacing.
