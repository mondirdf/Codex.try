# Palette Journal

## 2025-05-15 - [Numeric Counters in RTL Layouts]
**Learning:** Numeric fractions or counters (e.g., '10 / 500') in RTL Arabic layouts can be incorrectly reversed by the browser's bidirectional algorithm if not explicitly handled.
**Action:** Apply `dir="ltr"` to specific numeric counter elements in RTL contexts to ensure the logical display order of numbers and separators is preserved.
