# Playwright showcase

[![e2e](https://github.com/MarcoAmaral/playwright-showcase/actions/workflows/e2e.yml/badge.svg)](https://github.com/MarcoAmaral/playwright-showcase/actions/workflows/e2e.yml)

End-to-end, API and accessibility tests for [Practice Software Testing](https://practicesoftwaretesting.com),
a public tool shop built for test practice. Written with Playwright and TypeScript.

## The problem it answers

A shop can look fine and still charge the wrong amount, lose a product in search or lock out a screen-reader
user. This suite checks those risks first. See the [test plan](docs/TEST-PLAN.md).

## What is covered

| Project | What it checks |
|---|---|
| `desktop`, `mobile` | Search, sorting, the guest cart and its totals, contact form validation |
| `api` | Product listing and paging, cart contents, refused requests without a token |
| `a11y` | axe-core scans (WCAG 2.1 A and AA) of the home, contact and cart pages |

Defects found so far: [docs/FINDINGS.md](docs/FINDINGS.md).

## How it is built

- Page objects and fixtures, so a test reads as what a customer does.
- Tags for suite and priority (`@smoke`, `@p0`, `@p1`, `@p2`).
- No fixed waits: every step waits for the response or element it needs.
- Each test creates its own data.
- Traces and screenshots are kept for failures, in an HTML report.

## Run it

Node 24.

```bash
npm ci
npx playwright install chromium
npm test            # everything
npm run test:smoke  # the quick check
npm run report      # open the last HTML report
```

`WEB_URL` and `API_URL` point the suite at another copy of the shop.

The shop is a shared public demo, so the suite runs with two workers. A red run can also mean the demo
is down or its data changed: open the trace before calling it a bug.
