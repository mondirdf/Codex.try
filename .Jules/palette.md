# Palette Journal

## 2025-05-15 - Responsive Navigation Accessibility
**Learning:** In responsive layouts using `aria-hidden` for mobile menus, resizing the window to desktop often leaves the menu hidden from screen readers if the attribute isn't explicitly removed or updated.
**Action:** Always ensure window resize listeners remove `aria-hidden` when the viewport exceeds the mobile breakpoint to maintain accessibility on desktop.

## 2025-05-15 - Atomic Accessible Form Validation
**Learning:** In vanilla JS projects, form validation often lacks proper ARIA feedback. Using a `setError` helper that manages `aria-invalid`, `aria-describedby`, and `focus` ensures a consistent and accessible experience.
**Action:** Implement `setError` and `clearErrors` helpers to atomically update both visual and semantic state during form validation, and use `input` listeners to clear error states in real-time.
