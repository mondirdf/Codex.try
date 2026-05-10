# Palette Journal

## 2025-05-10 - RTL Numeric Counter Display
**Learning:** In RTL (Right-to-Left) layouts, numeric fractions or counters (like "0 / 500") can have their components reordered in confusing ways by the browser's bidirectional algorithm. Explicitly setting `dir="ltr"` on the counter element ensures the numeric progression remains intuitive and readable across all languages.
**Action:** Use `dir="ltr"` for all numeric status indicators, counters, and progress fractions regardless of the page's primary text direction.
