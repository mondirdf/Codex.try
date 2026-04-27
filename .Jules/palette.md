# Palette Journal

## 2025-05-14 - Character Counter in RTL Layouts
**Learning:** In RTL (Arabic) interfaces, numeric counters like "0 / 500" should use `dir="ltr"` to ensure the numbers and slash are displayed in the expected order. Additionally, when resetting a form, the character counter update should be wrapped in `setTimeout(..., 0)` to ensure it captures the field state *after* the browser's native reset action has completed.
**Action:** Always apply `dir="ltr"` to fraction-based counters in RTL contexts and use a zero-delay timeout on form reset listeners for UI sync.
