# Palette Journal

## 2025-05-14 - [Accessible numeric counters in RTL layouts]
**Learning:** For numeric fractions or counters in RTL Arabic layouts (e.g., '10 / 15'), apply `dir="ltr"` to the specific element to prevent text direction logic from reversing the logical display order of numbers and separators.
**Action:** Always wrap numeric counters or fractions in an element with `dir="ltr"` when working in an RTL context.
