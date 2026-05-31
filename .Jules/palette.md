# Palette Journal

## 2025-05-14 - Accessible RTL Form Enhancements
**Learning:** In RTL (Arabic) layouts, numeric counters or formats like "0 / 500" can become confusing if the slash and numbers flip unexpectedly. Using `dir="ltr"` on these specific inline elements ensures they remain readable while the surrounding context remains RTL. Additionally, using a flexbox container (`.label-row`) with `justify-content: space-between` is a robust way to align labels and counters across different text directions.
**Action:** Always apply `dir="ltr"` to numeric counters in RTL projects and use logical properties (like `margin-inline-start`) for required field markers.
