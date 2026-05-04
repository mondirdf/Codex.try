# Palette Journal

## 2026-05-04 - [Responsive Navigation Accessibility & RTL Counter Formatting]
**Learning:** Responsive navigation menus often incorrectly persist `aria-hidden="true"` when transitioning from mobile to desktop views, making them inaccessible to screen readers on larger screens. Additionally, in RTL layouts, character counters (e.g., "10 / 500") can have their numeric order swapped visually; using `dir="ltr"` on the counter element preserves the correct logical order while `text-align: left` (in RTL) ensures proper visual alignment at the end of the line.

**Action:** Always synchronize `aria-hidden` with the visual state during both the initial load and resize events. Use `dir="ltr"` for numeric fraction displays in RTL contexts to ensure readability.
