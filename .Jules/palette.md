# Palette Journal

## 2025-05-13 - [Accessible Form Validation & Character Counters]
**Learning:** Real-time character counters and accessible validation (using `aria-invalid` and `aria-describedby`) significantly improve the "feel" of forms. When using a `reset` event listener, a `setTimeout(..., 0)` is necessary to ensure the UI updates *after* the browser has cleared the field values.
**Action:** Always pair `aria-invalid` with visual CSS hooks and ensure state-dependent UI (like counters) correctly reflects the post-reset state.
