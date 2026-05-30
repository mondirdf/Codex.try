# Palette Journal

## 2025-05-14 - Accessible RTL Form Validation & Feedback
**Learning:** Transitioning `aria-live` from `assertive` (for validation errors) to `polite` (for success messages) ensures critical issues are prioritized by screen readers while non-disruptive feedback is given for successful outcomes. Additionally, placing character counters outside labels but associated via `aria-describedby` prevents redundant label announcements.
**Action:** Implement dynamic `aria-live` level switching on feedback containers based on message severity.
