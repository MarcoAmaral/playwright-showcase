# Test plan

## What is under test

[Practice Software Testing](https://practicesoftwaretesting.com), a public tool shop built for test practice,
and its REST API. It is not ours: we can observe it, not change it.

## Risks, highest first

| Risk | Why it matters | Covered by |
|---|---|---|
| The cart charges the wrong amount | Money lost, or a customer overcharged | `ui/cart`, `api/cart` |
| Customers cannot find products | No sale | `ui/catalog`, `api/products` |
| Private data readable without signing in | Data leak | `api/cart` (Access control) |
| Bad input is accepted | Junk data, failed orders | `ui/contact`, `api/cart` |
| People with disabilities are locked out | Lost customers, legal exposure | `a11y/pages` |

## Priorities

`@p0` blocks a release. `@p1` should be fixed before release. `@p2` can wait. `@smoke` is the quick
check that runs first.

## Out of scope, on purpose

- **Signed-in journeys and payment.** The suite uses guest flows only.
- **Load and security testing.** The shop is a third party's server; those need written permission.
- **Sending the contact form.** The tests check validation only, so nothing reaches the owner.

## Test data

Each test creates its own cart. No test depends on another, so they can run in any order.
