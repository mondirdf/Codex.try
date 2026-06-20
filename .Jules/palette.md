# Palette Journal

## 2025-05-14 - Character Counter in RTL Layouts
**Learning:** When implementing a numeric character counter (e.g., "45 / 500") in an RTL layout, the fraction can appear reversed if not handled. Using `direction: ltr` on the counter element ensures the visual sequence remains intuitive. Additionally, a `reset` listener on the form needs a `setTimeout(updateCounter, 0)` to correctly update the counter after the browser clears the input.
**Action:** Always apply `direction: ltr` to numeric metadata in RTL and use a zero-timeout on form reset listeners for UI state synchronization.
