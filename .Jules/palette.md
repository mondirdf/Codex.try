# Palette Journal

## 2025-05-15 - Improving RTL Form Feedback and Visual Semantics
**Learning:** In Right-to-Left (RTL) layouts, numeric fractions (e.g., "0 / 500") for character counters can be visually confusing or inverted due to bidirectional text rendering. Additionally, browser `reset` events clear field values *after* listeners fire, meaning dependent UI won't reflect the empty state immediately. Finally, decorative spans used as color swatches are completely invisible to assistive technology.
**Action:**
1. Always apply `dir="ltr"` to numeric counters in RTL sites to ensure standard left-to-right reading of counts.
2. Use `setTimeout(updateFn, 0)` in form `reset` listeners to ensure the UI updates after the browser has cleared the input values.
3. For empty tags used as visual color indicators, apply `role="img"` and a descriptive `aria-label` (e.g., "لون #FFFFFF") to ensure accessibility.
