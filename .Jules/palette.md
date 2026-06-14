# Palette Journal

## 2025-05-15 - Numeric counters in RTL layouts
**Learning:** Character counters (e.g., "0 / 500") should maintain a Left-to-Right (LTR) direction even in Right-to-Left (RTL) websites. This ensures that numbers and separators follow the expected logical sequence, preventing confusing visual ordering (like "500 / 0") for the user.
**Action:** Apply `direction: ltr` to numeric or fractional display elements in RTL projects.
