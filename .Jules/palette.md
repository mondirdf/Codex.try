# Palette Journal

## 2025-05-15 - Character Counter in RTL Layouts
**Learning:** In RTL (Arabic) layouts, numeric fractions like "0 / 500" can be visually inverted or misaligned by the browser's bidirectional text engine if the parent container inherits RTL direction.
**Action:** Apply `dir="ltr"` explicitly to character counter elements in RTL projects to ensure the "current / max" numeric format remains readable and correctly ordered.
