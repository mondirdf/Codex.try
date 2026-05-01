# Palette Journal

## 2025-05-14 - RTL Character Counter Display
**Learning:** In RTL (Right-to-Left) layouts, numeric character counters (e.g., "0 / 500") can display in the wrong order if not explicitly handled.
**Action:** Always apply `dir="ltr"` to character counter elements in RTL projects to ensure the numeric count and limit are readable in the expected order.

## 2025-05-14 - Responsive aria-hidden Management
**Learning:** Attributes like `aria-hidden="true"` used for mobile menus must be removed when the viewport expands to desktop sizes, otherwise the menu remains hidden from screen readers even if visually visible.
**Action:** Synchronize accessibility attributes during both window resize events and initial script execution to match visual visibility across breakpoints.
