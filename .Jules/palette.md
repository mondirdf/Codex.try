# Palette Journal

## 2025-05-15 - Accessible Color Swatches in RTL Arabic Portfolios
**Learning:** Visual elements like color swatches that convey information (e.g., a project's palette) must be accessible to screen readers. In an Arabic RTL context, using `role="img"` and descriptive Arabic labels (e.g., "لون #hex") ensures that the information is discoverable and clear for users of assistive technology. Adding a `title` attribute provides a native tooltip for mouse users.
**Action:** Always provide `role="img"` and descriptive `aria-label` attributes for informative visual elements. Use the project's primary language for the label while keeping technical values like hex codes for precision.
