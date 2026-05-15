# Palette Journal


## 2026-05-14 - Character Counter in RTL Layouts
**Learning:** When implementing numeric indicators (like "0 / 500") in an Arabic (RTL) layout, using `dir="ltr"` on the counter element ensures the fraction remains readable and follows standard numeric formatting, while `aria-describedby` provides the necessary context for screen readers without causing redundant announcements.
**Action:** Always wrap numeric fractions in RTL contexts with `dir="ltr"` and associate them with their inputs via `aria-describedby` rather than `aria-live` to balance visual clarity and accessibility.
