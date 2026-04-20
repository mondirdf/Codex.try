# Palette Journal

## 2025-05-14 - Character Counters in RTL Arabic Layouts
**Learning:** For numeric counters or fractions (e.g., '10 / 500') in RTL Arabic layouts, applying `dir="ltr"` ensures the numbers and separators stay in the correct logical order and don't get reversed by the browser's RTL logic. Additionally, associating the counter with the input via `aria-describedby` provides accessibility without the excessive announcements that `aria-live="polite"` would trigger on every keystroke.
**Action:** Always use `dir="ltr"` for numeric displays in RTL contexts and prefer `aria-describedby` for character counters to balance accessibility and user focus.
