# Palette Journal

## 2025-05-15 - RTL-Friendly Numeric Fractions
**Learning:** For numeric fractions or counters in RTL (Right-to-Left) layouts (e.g., '10 / 500'), using `dir="ltr"` on the specific element prevents the text direction logic from reversing the logical display order of numbers and the separator.
**Action:** Always apply `dir="ltr"` to inline character counters or numeric indicators in RTL Arabic sites.

## 2025-05-15 - Required Field Indicators in Forms
**Learning:** Visual markers for required fields (e.g., `*`) should be wrapped in `aria-hidden="true"` to avoid redundant announcements for screen reader users, provided the input itself has the `required` or `aria-required="true"` attribute.
**Action:** Use `<span class="required-mark" aria-hidden="true">*</span>` inside labels to maintain accessible design.
