# dummy-ci

A minimal project to test an **approval-gated GitHub CI pipeline**: when a PR is
approved, GitHub runs **lint + build + Playwright** and those checks must pass
before the PR can be merged.

## Stack

- Plain HTML/JS app (a counter) in `src/`
- **ESLint** (flat config) for linting — `npm run lint`
- **esbuild** for the build — `npm run build` (outputs `dist/`)
- **Playwright** for e2e tests — `npm test` (builds, serves `dist/`, runs specs)

## Run locally

```bash
npm install
npm run lint
npm run build
npx playwright install --with-deps   # one-time: downloads browsers
npm test
```

## How the pipeline works

- `.github/workflows/reusable-pr-checks.yml` — a **reusable** workflow
  (`workflow_call`) with three jobs: `lint`, `build`, `playwright`.
  In production, move this file to a shared repo (e.g. `your-org/ci-workflows`)
  so every repo can call it.
- `.github/workflows/ci.yml` — the **caller**. It triggers on
  `pull_request_review` and only runs when the review state is `approved`.

## Make the checks actually block merges

After pushing to GitHub:

1. Open a PR, then approve it so the workflow runs at least once. This registers
   the check names with GitHub.
2. Go to **Settings → Branches → Add branch protection rule** (or **Rulesets**)
   for `main`:
   - Require a pull request before merging → Require approvals (1+).
   - Require status checks to pass before merging → add `lint`, `build`,
     and `playwright`.
   - (Recommended) Dismiss stale approvals when new commits are pushed.

Once those checks are required, the merge button stays disabled until all three
are green.

## Notes / gotchas

- Because checks trigger on **approval**, they won't appear until the first
  approval on a PR. If you'd rather run them on every push, change the trigger in
  `ci.yml` to `on: pull_request` and keep approval as a separate required rule.
- `pull_request_review` workflows run from the **base branch's** copy of the
  workflow, so workflow edits must be merged to `main` to take effect.

  testing
