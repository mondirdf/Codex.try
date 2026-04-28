# Palette Journal

## 2025-05-14 - Character Counters in RTL Layouts
**Learning:** In RTL (Right-to-Left) layouts, numeric fractions like "0 / 500" can appear reversed or garbled depending on the browser's directional rendering. Applying `dir="ltr"` specifically to the counter element ensures the numeric progression and the slash remain in a logical order regardless of the page direction. Additionally, form `reset` events fire before the values are cleared, so a `setTimeout(update, 0)` is necessary to sync the UI counter with the newly emptied state.
**Action:** Always wrap numeric counters in a `dir="ltr"` container when working on RTL sites and use deferred execution on form resets.
