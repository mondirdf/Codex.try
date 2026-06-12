# Palette Journal

## 2025-05-14 - Character counter in RTL layouts
**Learning:** In RTL (Right-to-Left) layouts, numeric or fractional strings like "45 / 500" can be visually reversed or confusing. Applying `direction: ltr` specifically to these counters ensures the sequence remains "current / max" and is intuitive for the user regardless of the primary page direction.
**Action:** Always apply `direction: ltr` to numeric counters, progress ratios, or time stamps in RTL interfaces.

## 2025-05-14 - Form reset logic and feedback persistence
**Learning:** When a form has a 'reset' event listener that clears UI feedback (like error/success messages), calling `form.reset()` *after* setting a success message will immediately clear that message.
**Action:** In form submission handlers, call `form.reset()` first (or capture required data then reset), and then set the success state to ensure the message persists for the user.
