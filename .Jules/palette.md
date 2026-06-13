# Palette Journal


## 2026-06-13 - Character Counter Pattern in RTL
**Learning:** In RTL layouts, numeric character counters (e.g., "0 / 500") should be explicitly set to `direction: ltr` to maintain the intuitive visual order of "current / max" and ensure the slash remains correctly positioned between numbers.
**Action:** Use a `.label-row` flex container with `justify-content: space-between` to align labels and counters, and always apply `direction: ltr` to the counter element.
