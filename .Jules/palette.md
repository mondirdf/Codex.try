# Palette Journal

## 2025-05-14 - [Accessible RTL Character Counters & Real-time Validation]
**Learning:** In RTL (Arabic) layouts, numeric fractions like "0 / 500" can be reversed or look awkward if text direction isn't explicitly handled. Using `dir="ltr"` on the counter element ensures correct numeric display. Additionally, linking counters via `aria-describedby` provides non-intrusive accessibility, and real-time validation clearing via `input` listeners significantly reduces user frustration after an error.
**Action:** Always apply `dir="ltr"` to numeric counters in RTL sites and implement immediate `aria-invalid` resets on input fields to improve the "correction" experience.
