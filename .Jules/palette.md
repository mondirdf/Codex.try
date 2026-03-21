# Palette Journal

## 2026-05-18 - Improved Real-time Form Feedback and Accessibility
**Learning:** For RTL (Right-to-Left) Arabic sites, character counters benefit from `dir="ltr"` to ensure numeric fractions (e.g., "5 / 15") are displayed intuitively. Additionally, clearing `aria-invalid` and feedback messages on the `input` event provides immediate, delightful reinforcement that the user is correcting an error.
**Action:** Always apply `dir="ltr"` to numeric counters and implement real-time validation resets alongside submission-time focus management.
