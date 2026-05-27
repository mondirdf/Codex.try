# Palette Journal

## 2026-05-27 - Decoupling UI logic from state-dependent components
**Learning:** Initializing UI helpers (like a character counter) inside conditional blocks for unrelated elements (like a form feedback area) creates fragile code. If the feedback element is renamed or removed, the counter fails to initialize even if the textarea is present.
**Action:** Define logic-driven UI helper functions in the global scope and initialize them independently to ensure robust functionality regardless of optional UI component changes.

## 2026-05-27 - Character Counter A11y in RTL Layouts
**Learning:** When adding character counters to RTL forms, placing the counter inside the `<label>` can lead to redundant or confusing screen reader announcements. Using `dir="ltr"` on the counter ensures numeric values (like "15 / 500") are displayed correctly while the overall form remains RTL.
**Action:** Use `aria-describedby` to link counters to inputs and position them as siblings to labels for cleaner accessibility and visual control.
