# Palette Journal

## 2025-05-14 - Accessible Form Validation and Real-time Counters in RTL
**Learning:** In RTL layouts (Arabic), numeric counters (e.g., "10 / 15") can be visually reversed by the browser's directionality logic if not handled carefully. Applying `dir="ltr"` to the counter element ensures the logical "current / max" format is preserved. Additionally, micro-UX improvements for forms should always pair visual feedback (counters) with accessibility (moving focus to errors and using `aria-invalid`) to be truly effective.
**Action:** Always use `dir="ltr"` for numeric fractions/counters in RTL sites and ensure form validation logic manages both focus and ARIA states atomically.
