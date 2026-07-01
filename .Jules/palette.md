# Palette Journal

## 2025-05-14 - Character Counters in RTL Layouts
**Learning:** In RTL (Right-to-Left) layouts, numeric counters (e.g., "56 / 500") can appear confusing if the browser or system attempts to reverse the sequence. Applying `direction: ltr` specifically to the counter element ensures the "current / max" format remains intuitive and consistent regardless of the global text direction.
**Action:** Always apply `direction: ltr` to numeric or fractional metadata elements in RTL interfaces to maintain a logical visual sequence.

## 2025-05-14 - Accessible Label Metadata
**Learning:** When adding metadata to form labels (like character counters or "optional" tags), wrapping the label and metadata in a flex container (`.label-row`) with `justify-content: space-between` and `align-items: baseline` provides a clean, responsive layout that preserves vertical rhythm and accessibility. Using `aria-describedby` on the input ensures the counter state is associated with the field for screen readers.
**Action:** Use the `.label-row` pattern for form fields that require secondary information alongside the primary label.
