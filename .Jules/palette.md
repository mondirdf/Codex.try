# Palette Journal

## 2025-05-14 - Accessible Character Counters in RTL Layouts
**Learning:** When adding character counters to RTL (Arabic) forms, using `dir="ltr"` on the counter ensures that numeric ranges (e.g., "0 / 500") are displayed correctly and don't flip based on the document direction. Associating the counter with the input via `aria-describedby` provides context for screen reader users without the need for intrusive `aria-live` announcements on every keystroke.
**Action:** Always use `dir="ltr"` for numeric counters in RTL contexts and prefer `aria-describedby` for non-critical status indicators.
