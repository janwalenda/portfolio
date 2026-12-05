# Project conventions

## Cursor rules

The rules in `.cursor/rules/` are binding for Claude as well. They are imported here so they load automatically:

- @.cursor/rules/git-flow.mdc
- @.cursor/rules/a11y-lighthouse.mdc

When a new rule is added to `.cursor/rules/`, add an `@` import for it above. Before starting a task, check `.cursor/rules/` for rules not yet listed here and follow them too. If a Cursor rule conflicts with this file, this file wins.

## Language

All documentation, code comments, commit messages and PR descriptions are written in **English**.

## Git workflow (GitFlow)

Follow `.cursor/rules/git-flow.mdc`. In short:

- `develop` is the integration branch; `main` is production and only receives release or hotfix merges.
- Branch prefixes: `feature/`, `bugfix/` (from `develop`), `release/<semver>` (from `develop`), `hotfix/<semver>` (from `main`).
- Never commit directly to `main`. PRs for features and bugfixes target `develop`.
- Always **squash-merge** topic branches into `develop`. Only the release merge `develop` → `main` uses `--no-ff`, so both branches stay in sync.

## Quality gate

ESLint and Prettier must pass before every push:

```sh
npm run lint
npm run format:check
```

A Husky `pre-push` hook (`.husky/pre-push`) runs both automatically; it is installed by `npm install` via the `prepare` script. Do not bypass it with `--no-verify`. Fix issues with `npm run lint -- --fix` and `npm run format`.
