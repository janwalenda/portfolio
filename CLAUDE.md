# Project conventions

## Language

All documentation, code comments, commit messages and PR descriptions are written in **English**.

## Git workflow (GitFlow)

Follow `.cursor/rules/git-flow.mdc`. In short:

- `develop` is the integration branch; `main` is production and only receives release or hotfix merges.
- Branch prefixes: `feature/`, `bugfix/` (from `develop`), `release/<semver>` (from `develop`), `hotfix/<semver>` (from `main`).
- Never commit directly to `main`. PRs for features and bugfixes target `develop`.

## Quality gate

ESLint and Prettier must pass before every push:

```sh
npm run lint
npm run format:check
```

A Husky `pre-push` hook (`.husky/pre-push`) runs both automatically; it is installed by `npm install` via the `prepare` script. Do not bypass it with `--no-verify`. Fix issues with `npm run lint -- --fix` and `npm run format`.

## Accessibility

See `.cursor/rules/a11y-lighthouse.mdc` for the Lighthouse audit workflow.
