# Palette Journal

## 2026-03-27 - [Accessible Form Feedback & Nav Consistency]
**Learning:** Real-time character counters in RTL layouts should use `dir="ltr"` for numeric fractions (e.g., '10 / 15') to prevent incorrect reversal by the browser's directionality logic. Additionally, `aria-hidden` management on navigation menus must account for viewport resize events to ensure accessibility is maintained when switching to desktop views.
**Action:** Always apply `dir="ltr"` to numeric counters in RTL projects and explicitly remove `aria-hidden` attributes during viewport resize handlers if the breakpoint exceeds mobile limits.
