# Changelog

## 9.0.0-beta.1

The 9.x line is a flat-config rewrite. 9.0.0 was never published; this is its first release.

### Breaking

- Flat config only, ESM only, ESLint 9.39+, Node 22.16+ (or 24+).
- The config is split into presets (`base`, `react`, `next`, `node`, `test`, `strict`,
  `style`, `prettier`). The default export is still a complete config (`recommended`:
  base + react + style) with every preset attached as a property.
- `base` has no formatting rules; formatting is the opt-in `style` preset, or Prettier through
  the `prettier` preset.
- Node rules and Node globals are in the opt-in `node` preset; browser globals and compat are
  in `react`.
- eslint-plugin-react is replaced by @eslint-react (5.30.9, pinned exactly; it runs on ESLint
  9 though its docs list ESLint 10 as the minimum). Rule map: `test/reference/react-rule-map.csv`.
- eslint-plugin-import is replaced by eslint-plugin-import-x.
- Type-aware linting: typescript-eslint strictTypeChecked + stylisticTypeChecked on TS files.
- Every rule is an error; upstream warnings are raised to errors.

### Added

- `strict` and `strictNode`: the eslint-config-hardcore 49 rule set as an opt-in tier, with the
  FP rules that do not fit removed, size/complexity metrics as warnings, enums banned, required
  disable reasons, and secure-coding / node-security rules. See the README.

### Fixed (beta.1 branch)

- `test` allows `expect(value, message)` (`vitest/valid-expect` maxArgs 2) and titles taken from
  a table case (`vitest/valid-title` allowArguments). Both are supported vitest usage; on
  universe's packages they were 30 test-file errors fixed by restructuring working tests.
- `node` turns off `security/detect-unsafe-regex`. Its star-height heuristic flags linear
  patterns (`(?:AI\s+)?` between fixed words); `regexp/no-super-linear-backtracking` in `base`
  and `regexp/no-super-linear-move` in `strict` analyse the regex and stay on.
- `base` allows numbers in template literals (`restrict-template-expressions` with
  `allowNumber: true`). strictTypeChecked bans them; on universe's packages 333 of 403 hits
  were `${count}`-style numbers. Nullish, boolean, object and any values stay banned.
- `node` no longer applies eslint-plugin-n's languageOptions. n's flat/recommended derives
  `sourceType` from the package.json in `process.cwd()` when it is imported, so in a package
  without `"type": "module"` every file, TS included, was parsed as CommonJS.
- `@typescript-eslint/no-redeclare` skips built-in globals: `import { it } from 'vitest'` is
  not a redeclaration of the test global.
- `test` turns off `require-await`, `no-empty-function` (both the core and typescript-eslint
  forms) and `no-await-in-loop` in test files. Measured on universe's packages, 724 of 1,372
  test-file errors were async mocks that satisfy a promise-returning interface, no-op stubs
  and steps that must run in order. Source files keep all three.

### Restored from 8.4.0 (lost in the unpublished 9.0.0 port)

- 19 rules: dot-notation, no-await-in-loop, no-inner-declarations, no-promise-executor-return,
  no-unreachable-loop, unicode-bom, import-x/no-extraneous-dependencies,
  import-x/no-dynamic-require, import-x/no-import-module-exports, import-x/no-relative-packages,
  jsx-a11y/control-has-associated-label, jsx-a11y/lang, and the React ones on their
  @eslint-react names (dom-no-dangerously-set-innerhtml, jsx-no-namespace, no-class-component,
  which supersedes the class-only rules).
- no-var, prefer-const, prefer-rest-params and prefer-spread on JS files again (they were TS-only).
- The successors of global-require (n/global-require, in `node`) and no-return-await
  (@typescript-eslint/return-await, on TS files).
- 10 options: array-callback-return allowImplicit false, no-cond-assign always,
  no-unsafe-optional-chaining disallowArithmeticOperators, use-isnan enforceForIndexOf,
  valid-typeof requireStringLiterals, import-x/no-unresolved commonjs, jsx-a11y anchor-is-valid
  Link/to, label-has-associated-control assert both, and no-noninteractive-tabindex /
  no-static-element-interactions without allowExpressionValues.
- The 55 formatting rules, in `style` (on their @stylistic names; six fold into list-style).

### Not carried over, deliberately

- Held for review: class-methods-use-this, func-names, no-continue, no-underscore-dangle,
  strict, vars-on-top, import/prefer-default-export, react/jsx-props-no-spreading.
- The no-restricted-syntax ban on for...of (its reason, regenerator-runtime, is gone).
- import/extensions: airbnb's 'never' breaks native Node ESM imports, and TypeScript checks
  extensions itself.
- linebreak-style: git owns line endings.
- Every other 8.4.0 rule is accounted for by `test/parity.test.js`.

### Fixed (defects in the unpublished 9.0.0)

- A config of only the default export now lints .jsx.
- linebreak-style 'windows' no longer fails every file on an LF checkout.
- react/jsx-filename-extension no longer warns on every .tsx (the rule is gone with
  eslint-plugin-react).
- The deprecated @typescript-eslint/no-loop-func is replaced by core no-loop-func.
- @eslint/js matches eslint (9.39.5).
- CI runs lint and tests on Node 22 and 24.
