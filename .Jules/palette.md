# Palette Journal

## 2025-05-14 - Character Counter Pattern for RTL
**Learning:** In RTL layouts, character counters (e.g., "0 / 500") should use `dir="ltr"` to ensure the numeric range is displayed correctly, and `text-align: left` to keep it visually positioned at the "end" of the field line (since the layout is RTL, the end is the left side). Linking via `aria-describedby` rather than `aria-live` prevents excessive screen reader noise.
**Action:** Use `dir="ltr"` and `text-align: left` for numeric counters in RTL forms, and associate them using `aria-describedby`.
