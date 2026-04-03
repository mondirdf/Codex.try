# Palette Journal

## 2026-04-03 - [RTL Character Counter Alignment]
**Learning:** For numeric fractions or counters in RTL Arabic layouts (e.g., '10 / 500'), apply `dir="ltr"` to the specific element to prevent text direction logic from reversing the logical display order of numbers and separators. To align these counters with label text, use `display: flex` with `justify-content: space-between` on the `<label>` element, wrapping the text in a `<span>` and the counter in a `<small>`.
**Action:** Use `dir="ltr"` and Flexbox alignment for all future numeric counters in RTL contexts to ensure visual and logical consistency.
