# Palette Journal

## 2026-05-21 - RTL Character Counter Pattern
**Learning:** In RTL (Arabic) layouts, numeric displays like "current / max" character counters can be confusing if the slash or order is flipped by the bidirectional algorithm. Using `dir="ltr"` on the counter element ensures the numbers and separator remain in a predictable, readable format regardless of the surrounding text direction.
**Action:** Always wrap numeric counters in a `dir="ltr"` container when working in RTL environments to maintain legibility.

## 2026-05-21 - Form Reset State Sync
**Learning:** Browser `reset` events on forms occur before the values are actually cleared from the DOM elements. This means immediate calls to UI update functions (like character counters) will still see the old values.
**Action:** Wrap counter update calls in a `setTimeout(fn, 0)` within form `reset` listeners to ensure they reflect the cleared state.
