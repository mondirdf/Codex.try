# Palette Journal

## 2025-05-15 - Numeric counters in RTL layouts
**Learning:** In RTL (Arabic) interfaces, numeric patterns like character counters ("49 / 500") can appear visually reversed or confusing. Using `dir="ltr"` on these specific elements ensures they maintain a standard, readable numeric order.
**Action:** Always wrap numeric fractions or ranges in an element with `dir="ltr"` when working on RTL projects to preserve natural reading order for numbers.
