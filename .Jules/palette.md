# Palette Journal

## 2026-03-30 - RTL Fraction Display
**Learning:** In RTL (Arabic) layouts, numeric fractions or counters like '10 / 15' can be visually reversed by the text direction logic. Applying `dir="ltr"` specifically to the counter element ensures the logical display of the fraction remains correct while the rest of the UI remains RTL.
**Action:** Always wrap numeric counters in a `dir="ltr"` container when working in RTL projects to maintain readability.

## 2026-03-30 - Real-time Validation Reset
**Learning:** Users in this app's contact form were previously stuck with error messages until the next submission attempt. Implementing immediate `aria-invalid` removal and feedback clearing on the `input` event provides a much more responsive and less frustrating experience.
**Action:** Implement a `resetValidation` helper that triggers as soon as the user starts correcting an invalid field.
