# Palette Journal

## 2025-05-14 - [Navigation Menu Accessibility]
**Learning:** Using `aria-hidden="true"` on a navigation menu that is only hidden on mobile but visible on desktop can permanently hide the menu from screen readers if not correctly toggled or removed based on the viewport size.
**Action:** Ensure `aria-hidden` is only applied when the menu is truly hidden (mobile, closed) and removed or set to `false` when the menu is visible (mobile, open, or desktop).
