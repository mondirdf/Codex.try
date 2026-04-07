# Palette Journal

## 2025-05-14 - Character counter and accessibility in RTL forms
**Learning:** In RTL layouts, numeric fractions like "0 / 500" can be reversed or look awkward if the direction isn't explicitly set to LTR for that specific element. Additionally, using Flexbox on labels with `justify-content: space-between` is an effective way to separate label text and secondary information (like counters) while maintaining semantic association.
**Action:** Always apply `dir="ltr"` to numeric counters or fractions in RTL projects and use a `<span>` wrapper for label text within a flex-enabled `<label>` to allow proper spacing of counters or helper text.
