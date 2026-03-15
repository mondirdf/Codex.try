# Palette Journal

## 2025-05-15 - Accessible Form Validation Feedback
**Learning:** Using `aria-live="polite"` alone on a status message is insufficient for a good UX when validation fails. Linking the invalid field to the error message via `aria-describedby` and programmatically moving focus to the first error ensures that screen reader users are immediately aware of the issue and can resolve it quickly.
**Action:** Always implement a `setError` pattern that manages `aria-invalid`, `aria-describedby`, and `.focus()` simultaneously during form validation.
