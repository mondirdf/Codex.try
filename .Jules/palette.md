# Palette Journal

## 2025-05-15 - Accessible Character Counters in RTL Layouts
**Learning:** In RTL (Arabic) forms, numeric character counters (e.g., "23 / 500") can become visually garbled if the parent direction is inherited. Setting `dir="ltr"` on the counter element ensures consistent numeric representation. Additionally, using `aria-describedby` instead of `aria-live` for the counter prevents excessive screen reader announcements on every keystroke while remaining accessible on demand.
**Action:** Always explicitly set `dir="ltr"` for numeric displays in RTL contexts and associate counters via `aria-describedby` for a balanced screen reader experience.
