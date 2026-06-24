# Palette Journal

## 2026-06-24 - [Character Counter Pattern in RTL]
**Learning:** In RTL layouts, numeric character counters (e.g., "0 / 500") should use `direction: ltr` to ensure the numbers and slash remain in an intuitive sequence. Using a `.label-row` flex container (`justify-content: space-between`) effectively aligns the label and counter across different languages.
**Action:** Apply `direction: ltr` to meta-information containing numbers/fractions in RTL sites and use `.label-row` for header-level field metadata.
