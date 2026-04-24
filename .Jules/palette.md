# Palette Journal

## 2026-04-24 - Responsive Navigation Accessibility Synchronization
**Learning:** Responsive navigation menus often use `aria-hidden` to hide links on mobile, but this attribute can persist incorrectly on desktop viewports if not explicitly managed during window resizing and the initial script execution. This hides essential navigation from screen reader users despite the links being visually present.
**Action:** Always include an explicit initial state check for `aria-hidden` on script load and ensure resize listeners remove the attribute when the viewport exceeds the mobile breakpoint.

## 2026-04-24 - Accessible Character Counter Placement
**Learning:** Placing a real-time character counter inside a `<label>` element causes screen readers to announce the current count (e.g., "0 / 500") as part of the label text every time the field is focused or queried. This creates a verbose and confusing user experience.
**Action:** Position character counters as siblings to the `<label>` or `<textarea>` and associate them via `aria-describedby` on the input element for a cleaner, more targeted announcement.
