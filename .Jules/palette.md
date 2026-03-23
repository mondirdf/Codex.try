# Palette Journal

## 2025-05-15 - Accessible RTL Form Validation and Feedback
**Learning:** For numeric fractions or counters (e.g., '10 / 15') in RTL Arabic layouts, applying `dir="ltr"` to the specific element prevents text direction logic from reversing the logical display order of numbers and separators. Additionally, linking form fields to error messages using `aria-describedby` and providing real-time feedback via character counters significantly improves the experience for users with screen readers or cognitive impairments.
**Action:** Always use `dir="ltr"` for numeric status indicators in RTL contexts and ensure all validation messages are programmatically associated with their inputs.
