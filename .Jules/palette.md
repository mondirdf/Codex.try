# Palette Journal

## 2025-05-14 - Character Counter Accessibility in RTL
**Learning:** When implementing character counters for numeric display (e.g., "0 / 500") in an RTL interface like Arabic, setting `dir="ltr"` on the counter element ensures that the numbers and separator are displayed in the conventional left-to-right format, which is more intuitive for users and prevents logical mirroring issues with the slash.
**Action:** Always use `dir="ltr"` for numeric counters and phone number displays within RTL layouts to maintain readability.
