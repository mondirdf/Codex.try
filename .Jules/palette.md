# Palette Journal

## 2025-05-14 - [RTL Character Counter Alignment & Logic]
**Learning:** In RTL layouts, numeric/fractional indicators (like "0 / 500") can become confusing if flipped. Using `direction: ltr` specifically on these elements preserves the intuitive "current / max" reading order. Additionally, when resetting forms, a `setTimeout(updateCounter, 0)` is required to ensure the UI state reflects the empty field *after* the browser's native reset action.
**Action:** Always apply `direction: ltr` to numeric counters in RTL sites, and use async delays for reset listeners to keep UI state in sync.
