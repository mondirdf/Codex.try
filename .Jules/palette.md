# Palette Journal

## 2025-05-14 - Character Counter for RTL Forms
**Learning:** In RTL layouts, character counters are most intuitive when placed opposite the label text (using `justify-content: space-between`) and associated via `aria-describedby` to provide accessible status without interrupting typing flow with `aria-live`.
**Action:** Use a `.label-row` flex container for labels that need secondary info (counters, required markers) and ensure `maxlength` is set on both HTML and JS.
