# Palette Journal

## 2025-05-15 - Numeric counters in RTL layouts
**Learning:** Numeric sequences and fractional counters (e.g., "current / max") are more intuitive and readable when displayed in LTR direction, even within a primary RTL interface, as they follow standard mathematical notation.
**Action:** Always apply `direction: ltr` to character counters and similar numeric indicators in RTL projects.

## 2025-05-15 - Synchronizing UI with form reset events
**Learning:** Browser-native form reset events clear input values *after* the event listeners are triggered. Updating a character counter during the `reset` event results in a stale count.
**Action:** Use `setTimeout(updateCounter, 0)` in form reset listeners to ensure the counter reflects the cleared state of the input.
