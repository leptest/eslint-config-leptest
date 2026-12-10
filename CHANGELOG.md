# Changelog

## 9.0.0 (unreleased)

- **Breaking:** ESLint 9 flat config. The package exports a flat-config array. See "Migrating from 8.x" in the
  README.
- **Breaking:** `eslint` (`^9.7.0`) and `typescript` (`>=4.8.4 <6.1.0`) are peer dependencies. The config
  loads typescript-eslint's parser for every file, and that requires `typescript`.
- Formatting rules come from `@stylistic/eslint-plugin`. airbnb and standard rules are inlined, because neither
  supports flat config.
- `@stylistic/linebreak-style` is off (8.x forced `windows`). Line endings are left to `.gitattributes` and
  `.editorconfig`.
- Dependencies use caret ranges. typescript-eslint 8.75 (minimatch 11), eslint-plugin-n 18.4, globals 17.12.

## 8.4.1 (unreleased, `8.x` branch)

See the `8.x` branch: linebreak-style off, typescript peer dependency, typescript-eslint 8.75, caret ranges.

## Earlier

merged technical-test
