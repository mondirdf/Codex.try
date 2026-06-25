# Palette Journal

## 2025-05-15 - [Character Counter for RTL Layouts]
**Learning:** When implementing a character counter (e.g., "0 / 500") in an RTL layout, applying `direction: ltr` to the counter element ensures the numeric sequence and slash remain intuitive and correctly ordered (current / max) regardless of the surrounding text direction.
**Action:** Always wrap character counters in a container with `direction: ltr` if they contain fractional or numeric ranges in RTL projects.
