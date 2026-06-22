# Palette Journal

## 2025-06-22 - Layout isolation for form labels
**Learning:** When introducing layout wrappers like `.label-row` to form elements in a CSS architecture that relies on child selectors (e.g., `.contact-form label`), moving properties like `margin-bottom` to the wrapper can break the layout of other elements that depend on those properties.
**Action:** Maintain global styles for common elements (like `label`) and use specific overrides or additions for specialized wrappers, ensuring that layout changes are additive or isolated to the specific component.
