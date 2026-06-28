# Palette Journal

## 2025-03-25 - [RTL-Friendly Character Counter Pattern]
**Learning:** Character counters in RTL layouts should use `direction: ltr` for the fractional display (e.g., "0 / 15") to keep the numbers in the expected order, and be wrapped in a flexbox container (`.label-row`) with `align-items: baseline` to maintain visual alignment with the primary label.
**Action:** Use `.label-row` and `direction: ltr` for metadata counters in future RTL form fields.
