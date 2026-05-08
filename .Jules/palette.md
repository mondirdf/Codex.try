# Palette Journal

## 2026-05-08 - Character Counter in RTL Layouts
**Learning:** In RTL layouts, numeric character counters (e.g., "0 / 500") can display in reverse order or look awkward if not explicitly handled. Using `dir="ltr"` on the counter element ensures the numbers and separator are always read correctly (left-to-right) regardless of the page direction.
**Action:** Always apply `dir="ltr"` to numeric indicators and counters in RTL projects to maintain readable sequences.
