# Findings

Defects the suite found in the shop. They are real, and reproducible at the date shown.

## A11Y-001: category filter lists are not valid lists

| | |
|---|---|
| Severity | Serious (axe-core rule `list`), 3 places |
| Page | Home, category filter panel |
| Found | 19 December 2026, Chromium, desktop |
| Standard | WCAG 2.1, 1.3.1 Info and Relationships |

**Steps**

1. Open <https://practicesoftwaretesting.com>.
2. Run an axe-core scan of the page, or inspect a category group in the filter panel.

**Expected:** each `<ul>` has only `<li>`, `<script>` or `<template>` as direct children.

**Actual:** the `<ul>` elements that hold the subcategory checkboxes have other elements as direct children.

**Impact:** screen readers may not announce how many subcategories there are, or how they are grouped.

**Suggested fix:** wrap each subcategory checkbox in an `<li>`.

**Status in the suite:** listed in `tests/a11y/known-issues.json`, so the run stays green and any
new serious violation still fails it.
