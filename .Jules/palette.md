# Palette Journal


## 2026-05-24 - [Character Counter in RTL Layouts]
**Learning:** In RTL (Right-to-Left) interfaces, numeric indicators like character counters (e.g., "12 / 500") can appear reversed or confusing if not explicitly handled. Using `dir="ltr"` on the counter element ensures the numbers and separator maintain a standard, readable visual hierarchy regardless of the document's direction.
**Action:** Always apply `dir="ltr"` to fraction-based numeric displays in RTL projects to ensure correct reading order.
