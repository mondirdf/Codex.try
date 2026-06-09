# Palette Journal

## 2025-05-14 - Character Counters in RTL Layouts
**Learning:** In RTL layouts (like Arabic), numeric character counters (e.g., "45 / 500") can be confusing if the browser reverses the sequence. Using `direction: ltr` specifically for the counter element ensures the "current / max" format remains intuitive while the rest of the page flows RTL.
**Action:** Always apply `direction: ltr` to numeric or fractional metadata in RTL projects to maintain logical ordering.
