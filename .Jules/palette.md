# Palette Journal

## 2025-05-15 - Accessible Character Counters in RTL Layouts
**Learning:** For numeric or fractional character counters (e.g., "0 / 500") in an Arabic (RTL) context, the fraction can sometimes be visually reversed by browser rendering engines if not explicitly handled. Applying `direction: ltr` to the counter element ensures the sequence "current / max" remains intuitive. Additionally, using `aria-live="polite"` instead of relying solely on `aria-describedby` provides immediate feedback to screen reader users as they type.
**Action:** Always apply `direction: ltr` to fractional counters in RTL sites and include `aria-live="polite"` for real-time accessibility updates.
