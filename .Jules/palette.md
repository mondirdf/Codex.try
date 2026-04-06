# Palette Journal

## 2025-05-22 - [Numeric counters in RTL layouts]
**Learning:** In RTL Arabic layouts, numeric fractions like "10 / 500" can be reversed by text direction logic (displaying as "500 / 10"). Applying `dir="ltr"` to the specific counter element ensures the logical display order of numbers is preserved.
**Action:** Always apply `dir="ltr"` to numeric counters or fractions within RTL containers.

## 2025-05-22 - [Resetting UI counters on form reset]
**Learning:** When using a `reset` event listener on a form, the input values are not yet cleared when the event handler executes. Using `setTimeout(updateUI, 0)` allows the browser to finish its native reset action before the custom UI logic runs, ensuring counters correctly return to zero.
**Action:** Use `setTimeout(..., 0)` within form `reset` listeners to synchronize custom UI elements with the cleared state.
