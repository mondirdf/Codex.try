# Palette Journal

## 2025-03-31 - [RTL Character Counter]
**Learning:** For numeric fractions or counters in RTL Arabic layouts (e.g., '10 / 15'), apply `dir="ltr"` to the specific element to prevent text direction logic from reversing the logical display order of numbers and separators.
**Action:** Always wrap counters in elements with `dir="ltr"` when the surrounding context is RTL.
