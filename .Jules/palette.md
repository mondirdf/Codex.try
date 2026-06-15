# Palette Journal

## 2026-06-15 - Character Counter in RTL Layout
**Learning:** When implementing character counters in an RTL context, setting `direction: ltr` on the counter element ensures that the fraction (e.g., "0 / 500") remains readable and follows the expected numeric sequence, even if the surrounding text is RTL. Also, using `setTimeout(updateCounter, 0)` in a form reset listener is critical to ensure the counter reflects the cleared state after the browser's default reset action.
**Action:** Always apply explicit direction to numeric/fractional counters in RTL and use a zero-timeout in reset listeners to synchronize UI state with the DOM.
