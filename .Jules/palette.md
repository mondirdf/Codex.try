# Palette Journal

## 2025-05-14 - [RTL Character Counter Alignment]
**Learning:** In RTL (Right-to-Left) layouts, numeric character counters (e.g., "10 / 500") can be displayed in reverse order or look confusing if not explicitly handled. Using `dir="ltr"` on the counter element itself ensures the numbers and the separator are displayed in the expected logical order regardless of the page's overall direction.
**Action:** Always apply `dir="ltr"` to numeric counters and similar data-heavy small elements in RTL interfaces to maintain readability.
