# Palette Journal

## 2026-05-18 - Character Counter in RTL Layout
**Learning:** For numeric character counters (e.g., "0 / 500") in RTL websites, applying `dir="ltr"` ensures that the slash and numbers are displayed in the conventional left-to-right sequence, which is often more readable for technical constraints. Additionally, when listening to a form `reset` event, using `setTimeout(fn, 0)` ensures the counter updates only after the browser has cleared the input values.
**Action:** Use `dir="ltr"` for numeric displays in RTL forms and utilize `setTimeout` for UI updates triggered by the `reset` event.

## 2026-05-18 - Accessible Required Markers
**Learning:** Visual "required" markers (like a red asterisk) should be hidden from screen readers using `aria-hidden="true"` if the `required` attribute is already present on the input. This prevents redundant announcements while providing the necessary visual cue.
**Action:** Use `<span aria-hidden="true">*</span>` inside labels for required fields to improve visual scanability without cluttering screen reader output.
