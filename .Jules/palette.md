# Palette Journal

## 2025-05-15 - [Accessible RTL Character Counters]
**Learning:** In RTL (Arabic) layouts, numeric fractions or counters (like "0 / 15") can be visually reversed by the browser's BIDI algorithm. Applying `dir="ltr"` to the specific counter element ensures the logical order of numbers and the separator remains correct regardless of the page direction.
**Action:** Use `dir="ltr"` and `aria-live="polite"` for all real-time numeric counters in RTL forms to maintain readability and accessibility.
