# Palette Journal

## 2025-05-14 - RTL Form Micro-UX and Accessibility
**Learning:** In RTL (Arabic) layouts, numeric fractions or counters (e.g., "10 / 15") can be visually confusing if the text direction logic reverses the numbers. Applying `dir="ltr"` specifically to these small counter elements ensures the logical order of "current / max" is maintained. Proactive validation (clearing error states on `input` events) and focus management (moving focus to the first invalid field) significantly reduce friction in small forms.
**Action:** Always use `dir="ltr"` for numeric fractions in RTL sites. Link form feedback messages to inputs via `aria-describedby` and manage `aria-invalid` states dynamically to assist screen reader users.
