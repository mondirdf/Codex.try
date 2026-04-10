# Palette Journal

## 2025-05-15 - [Persistent aria-hidden on Navigation]
**Learning:** In responsive designs where a mobile drawer becomes a horizontal nav on desktop, an `aria-hidden="true"` set during mobile interaction can persist, making the navigation invisible to screen readers on desktop even if it's visually present.
**Action:** Explicitly remove the `aria-hidden` attribute or set it to `false` when the viewport exceeds the mobile breakpoint.

## 2025-05-15 - [RTL Character Counters]
**Learning:** In RTL layouts (like Arabic), numeric fractions (e.g., "10 / 500") can be reversed by the browser's directionality logic.
**Action:** Apply `dir="ltr"` to the character counter element to ensure the "current / max" format remains logically consistent for all users.
