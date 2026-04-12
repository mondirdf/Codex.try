# Palette Journal

## 2025-05-15 - Character Counter in RTL Layouts
**Learning:** When implementing a character counter in an RTL (Arabic) layout, applying `dir="ltr"` to the counter element (e.g., "0 / 500") is essential to prevent the layout engine from reversing the logical order of numbers and separators. Additionally, using Flexbox with `justify-content: space-between` on the label container allows the label text and counter to naturally sit at opposite ends of the input field.
**Action:** Always wrap label text and counters in a flex container and use `dir="ltr"` for numeric displays that shouldn't be reversed by RTL logic.
