# Palette Journal

## 2025-05-15 - RTL Numeric Counters
**Learning:** In RTL (Right-to-Left) layouts, numeric counters or fractions (like "0 / 500") can appear confusing or reversed if not explicitly handled.
**Action:** Always apply `direction: ltr` to numeric counters in RTL contexts to maintain the intuitive "current / total" visual sequence.

## 2025-05-15 - Playwright Async API Patterns
**Learning:** Using `await p.new_page()` in Playwright's async API results in an `AttributeError`.
**Action:** Correct pattern is to create a context first: `context = await browser.new_context()` followed by `page = await context.new_page()`.
