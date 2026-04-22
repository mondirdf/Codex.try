# Palette Journal

## 2025-05-14 - [Character Counter in RTL Layouts]
**Learning:** For numeric fractions like character counters (e.g., '0 / 500') in RTL Arabic layouts, the browser's direction logic may reverse the display order of numbers and separators. Applying `dir="ltr"` directly to the counter element ensures it remains logically readable for both sighted and screen reader users.
**Action:** Always wrap numeric counters in a `dir="ltr"` container when working in RTL environments.

## 2025-05-14 - [Accessible Counter Feedback]
**Learning:** Associating a character counter with its input via `aria-describedby` is often superior to using `aria-live="polite"`. It allows screen reader users to query the limit when they need it without being interrupted by announcements on every single keystroke.
**Action:** Prefer `aria-describedby` for real-time counters unless immediate, assertive feedback is specifically required by the UX flow.
