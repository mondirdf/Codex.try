# Palette Journal

## 2025-05-14 - Accessible Color Swatches
**Learning:** Visual elements implemented as empty `<span>` tags (like color swatches) are invisible to screen readers.
**Action:** Use `role="img"` and a descriptive `aria-label` (e.g., "لون #hex") to ensure they are announced properly.

## 2025-05-14 - Character Counters in RTL
**Learning:** In RTL layouts, numeric character counters (e.g., "0 / 500") can sometimes render with flipped slashes or confusing order depending on the browser engine.
**Action:** Use `dir="ltr"` on the counter element even in RTL sites to ensure the numeric format remains consistent and readable.

## 2025-05-14 - Required Markers and Screen Readers
**Learning:** Decorative required markers (asterisks) can be redundant or confusing if the field already has the `required` attribute and is announced by the screen reader.
**Action:** Use `aria-hidden="true"` on visual markers like `*` to avoid redundant announcements while still providing clear visual cues.
