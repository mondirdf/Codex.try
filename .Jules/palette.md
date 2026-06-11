# Palette Journal

## 2025-06-11 - RTL-Friendly Character Counters
**Learning:** In RTL layouts, numeric character counters (e.g., "0 / 500") can appear confusing or flipped if not explicitly handled. Using `direction: ltr` on the counter element ensures the visual sequence remains intuitive across all languages.
**Action:** Always apply `direction: ltr` to fractional or numeric counters in RTL environments to maintain a consistent "current / total" reading order.
