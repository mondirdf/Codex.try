# Palette Journal

## 2026-05-14 - Real-time validation and accessible character counters
**Learning:** Improving form UX involves more than just error messages. Users benefit from immediate feedback as they correct errors (clearing `aria-invalid` on input) and real-time constraints (character counters). Linking these via `aria-describedby` and managing focus on submit failures ensures screen reader users have the same context as sighted users.
**Action:** Always implement input listeners to clear error states as users type, and use `aria-describedby` to associate helper text or counters with form controls.
