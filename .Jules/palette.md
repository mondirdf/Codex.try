# Palette Journal

## 2025-05-14 - Character Counter UX in RTL Layouts
**Learning:** For numeric character counters (e.g., "0 / 500") in Arabic (RTL) interfaces, applying `direction: ltr` ensures the numbers and slash remain in the intuitive order. Additionally, using `setTimeout(updateCounter, 0)` in a form `reset` listener is necessary because the browser clears input values *after* the reset event fires.
**Action:** Always wrap labels and metadata (like counters) in a flex container with `align-items: baseline` and use CSS logical properties or specific direction overrides for numeric data in RTL.
