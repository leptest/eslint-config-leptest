# Changelog

## 8.4.1

Maintenance release on the 8.x line (ESLint 8, `.eslintrc`). It contains no new rules.

- **Fixed:** `linebreak-style` is now off instead of `[2, 'windows']`. Every LF checkout got one error per line.
  Line endings are now left to `.gitattributes` and `.editorconfig`.
- **Fixed:** `typescript` is now a peer dependency (`>=4.8.4 <6.1.0`). The config always uses
  `@typescript-eslint/parser`, which needs `typescript`. Consumers without it got `Cannot find module 'typescript'`.
  On a fresh install, npm could also pull in TypeScript 7 through ts-api-utils' open-ended peer, which
  crashed `@typescript-eslint` 7 with `Cannot read properties of undefined (reading 'Intrinsic')`.
- **Changed:** `@typescript-eslint/eslint-plugin` and `@typescript-eslint/parser` 7.16.1 -> ^8.75.0. This clears
  minimatch GHSA-g3hv-75wg-m249 / GHSA-c859-jr93-m5j4 (minimatch 9 -> 11). `eslint` is now ^8.57.0,
  which typescript-eslint 8 requires. The `strict`/`stylistic` presets from typescript-eslint 8 differ slightly
  from 7, so a few rules may report new problems.
- **Changed:** exact dependency pins are now caret ranges within the same majors, so consumers can dedupe and
  get patch releases. `@babel/core` >= 7.29.6 clears GHSA-4x5r-pxfx-6jf8.
- **Removed:** `eslint-config-airbnb-typescript`. The config never extended it, and its peer range
  (`@typescript-eslint/*` ^7) conflicts with typescript-eslint 8.
- Not fixed on 8.x: glob 7 (GHSA-c6wh-w8c3-cv3g) comes from ESLint 8 itself (`file-entry-cache` -> `flat-cache`
  -> `rimraf@3`). Only 9.0 (ESLint 9) removes it.

## Earlier

merged technical-test
