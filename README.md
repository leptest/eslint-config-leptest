# @leptest/eslint-config-leptest

A strict, layered ESLint flat config. ESLint 9, flat config only, ESM.

## Install

```sh
npm install --save-dev @leptest/eslint-config-leptest@next eslint@^9.39 typescript
```

The 9.x line is published under the `next` tag until 9.0.0 is promoted to `latest`.

## Use

```js
// eslint.config.js
import leptest from '@leptest/eslint-config-leptest';

export default [
	...leptest.base,
	...leptest.node,
	...leptest.test,
	...leptest.prettier, // or ...leptest.style; always last
	{
		languageOptions: {
			parserOptions: { tsconfigRootDir: import.meta.dirname },
		},
	},
];
```

`export default leptest` on its own still works: the default export is the `recommended`
array (base + react + style), with every preset attached as a property.

## Presets

Each preset is an array of flat-config objects, and every object carries a `files` glob, so
a preset only reaches the files it was written for. Narrow one further with
`leptest.scope(preset, globs)`, for example `leptest.scope(leptest.node, ['server/**'])`.

| Preset | What | Files |
|---|---|---|
| `base` | @eslint/js recommended, typescript-eslint strictTypeChecked + stylisticTypeChecked (type-aware on TS via projectService), import-x, promise, regexp, eslint-comments, and the airbnb/standard rules leptest has always had | all JS/TS |
| `react` | @eslint-react strict (strict-type-checked on .tsx), react-hooks 7 (React Compiler rules), jsx-a11y, compat, browser globals | .jsx/.tsx |
| `next` | @next/eslint-plugin-next core-web-vitals, and `n/no-process-env` outside the config module | all JS/TS |
| `node` | eslint-plugin-n, eslint-plugin-security, Node globals, and `n/no-process-env` + `n/no-sync` outside the config module. Opt-in only | all JS/TS |
| `test` | @vitest/eslint-plugin and test relaxations | test files |
| `strict` | the maximum tier, ported from eslint-config-hardcore 49: sonarjs, unicorn, perfectionist, functional (the low-friction rules), simple-import-sort, unused-imports, @html-eslint, Microsoft SDL, no-unsanitized, secure-coding and more. Opt-in | all JS/TS |
| `strictNode` | the strict tier's Node rules: more eslint-plugin-n, and node-security's crypto, command and stream rules. Use after `node` and `strict` | all JS/TS |
| `style` | the leptest house style through @stylistic: tabs, stroustrup, single quotes, max-len 120 | all JS/TS |
| `prettier` | eslint-config-prettier, then the checks Prettier does not make (curly all, comment spacing, JSX self-closing) | all JS/TS |

Order: `base`, then `react`/`next`/`node`, then `test`, `strict` (+ `strictNode`), then `style` **or**
`prettier` last. Every rule is an error; leptest does not use warnings (the strict tier's
size and complexity limits are the one exception).

### The config module

`node` and `next` read settings in one place. `n/no-process-env` reports `process.env` everywhere
except `leptest.files.ENV_FILES`: the config module (`config.*`, `env.*`, or anything under a
`config/` or `env/` folder), tests, tool configs and scripts. That module validates the
environment once (with Zod, say) and exports typed settings. `node` also reports the sync
fs/child_process APIs (`n/no-sync`) outside those files, except at module top level. Both
exemptions are `ignores` lists, so they survive `scope`.

## The strict tier

```js
export default [
	...leptest.base, ...leptest.node, ...leptest.test,
	...leptest.strict, ...leptest.strictNode,
	...leptest.prettier,
];
```

What it changes from hardcore:

- **Functional**: `no-loop-statements`, `functional-parameters` and `prefer-tacit` are off;
  `readonly-type`, `prefer-property-signatures`, `no-mixed-types` and `no-promise-reject` stay.
- **Metrics warn**: complexity 20, cognitive complexity 25, max-statements 40, max-lines 800,
  max-depth 6. Fix them in their own PRs; every other rule is an error.
- **Naming**: base's naming-convention plus no single-letter type parameters (`T` becomes
  `TItem`). Enums are banned (`no-restricted-syntax`), in favour of unions or `as const`.
- **Imports**: simple-import-sort replaces `import-x/order`; unused-imports replaces
  `no-unused-vars`. `import-x/no-unused-modules` is on: add your entry points to its
  `ignoreExports`.
- **Disables**: every `eslint-disable` needs a `-- reason`.
- **Tests**: `promise/avoid-new`, the insecure-URL rules and the file-size metrics are off.
- Dropped as dead, deprecated or replaced: total-functions, etc-misc, no-explicit-type-exports,
  @shopify, compat (it is in `react`), and hardcore's @stylistic rules (formatting is `style`
  or Prettier).

## Type-aware linting

`base` lints .ts/.tsx with type information through typescript-eslint's project service, so
each file needs a tsconfig that includes it. Set `tsconfigRootDir` as above. JS files get
the same rules without the ones that need types.

## Line endings

The config does not check line endings. Let git own them:

```
# .gitattributes
* text=auto eol=lf
```

## Development

```sh
npm test            # fixtures, resolved-config snapshots, 8.4.0 parity, layer isolation
npm run test:update # regenerate test/snapshots after an intended change; review the diff
npm run eslint      # the config lints itself
```
