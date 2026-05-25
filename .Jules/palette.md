# Palette Journal

## 2025-05-14 - Character Counters in RTL Layouts
**Learning:** In RTL (Right-to-Left) documents, numeric ranges like "0 / 500" can be displayed incorrectly (e.g., "500 / 0") if the direction isn't explicitly managed.
**Action:** Always wrap character counters in an element with `dir="ltr"` when working on RTL sites to ensure numeric formatting remains intuitive.

## 2025-05-14 - Form Reset Event Timing
**Learning:** The HTML `reset` event fires *before* the form fields are actually cleared. Updating UI elements (like character counters) immediately within the listener will capture the old values.
**Action:** Use `setTimeout(() => updateUI(), 0)` inside `reset` event listeners to ensure the UI updates reflect the cleared state of the form.
