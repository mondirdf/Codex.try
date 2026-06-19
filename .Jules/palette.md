# Palette Journal

## 2025-06-19 - RTL Character Counters
**Learning:** In RTL (Right-to-Left) layouts like Arabic, numeric ratios such as character counters (e.g., "45 / 500") should be displayed using `direction: ltr`. This ensures the sequence of numbers and the separator remains intuitive and correctly ordered (current / max) regardless of the document direction.
**Action:** Always apply `direction: ltr` to numeric or fractional counters in RTL projects.
