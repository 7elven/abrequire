# Repository guidance

## Keep intact

Preserve the existing CommonJS export and the resolution behavior used in `README.md`. This is a small helper; avoid adding dependencies or another abstraction for a narrow resolution fix.

## Verify changes

Run `node --check index.js`. For behavior changes, check the README usage from a temporary fixture and assert both a successful resolution and the relevant failure case. There is no package test script.

## Finish the task

State the intended result, scope and acceptance check before changing behavior. Use the smallest diff that satisfies the check. If one approach is blocked, try an in-scope alternative and report exactly what remains unverified. Use long runs only with a measurable finish line and a time limit.
