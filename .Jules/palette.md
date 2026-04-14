# Palette Journal

## 2025-04-14 - Character Counter Accessibility
**Learning:** Using `aria-live="polite"` on real-time character counters can be disruptive for screen reader users as it announces the count on every keystroke. A better approach for high-frequency updates is using `aria-describedby` to link the counter to the input, allowing users to query the count without forced interruptions.
**Action:** Use `aria-describedby` for real-time counters and reserve `aria-live` for significant state changes or low-frequency updates.
