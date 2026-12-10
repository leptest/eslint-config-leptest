# eslint-config-leptest

Shareable ESLint config: airbnb + standard rules, typescript-eslint `strict` + `stylistic`, React, hooks, jsx-a11y,
import, compat, n and promise, with leptest's own formatting (tabs, Stroustrup braces, semicolons).

From 9.0.0 this is an **ESLint 9 flat config**. For ESLint 8 / `.eslintrc`, stay on `8.x` (see below).

## Install

```sh
npm install --save-dev @leptest/eslint-config-leptest eslint@^9 typescript
```

```js
// eslint.config.js (CommonJS project)
const leptest = require('@leptest/eslint-config-leptest');

module.exports = [
	...leptest,
	// your overrides
];
```

```js
// eslint.config.mjs (or eslint.config.js with "type": "module")
import leptest from '@leptest/eslint-config-leptest';

export default [
	...leptest,
];
```

### Requirements (peer dependencies)

- **`eslint` `^9.7.0`**. ESLint 10 is not supported yet: `eslint-plugin-import`, `eslint-plugin-jsx-a11y` and
  `eslint-plugin-react` don't declare ESLint 10 support.
- **`typescript` `>=4.8.4 <6.1.0`**. The config sets `typescript-eslint`'s parser for *every* file, JavaScript
  included, and loading the config loads `typescript`. Without it you get `Cannot find module 'typescript'`.
  npm 7+ installs a matching version automatically. Yarn 1 and pnpm with `auto-install-peers=false` don't,
  so add it to your devDependencies. TypeScript 7 is not supported yet, because typescript-eslint 8 doesn't
  support it.

### Line endings

`@stylistic/linebreak-style` is off. Line endings are left to git (`.gitattributes`, for example
`* text=auto eol=lf`) and to your editor (`.editorconfig`), so a checkout's line endings never show up as lint errors.

## Migrating from 8.x (`.eslintrc`) to 9.x (`eslint.config.js`)

1. Upgrade the packages, and remove the plugins and configs that 8.x pulled in for you, unless you use them
   directly:

   ```sh
   npm install --save-dev @leptest/eslint-config-leptest@^9 eslint@^9 typescript
   npm uninstall eslint-config-airbnb eslint-config-airbnb-typescript eslint-config-standard \
     eslint-config-standard-react eslint-plugin-node @typescript-eslint/parser @typescript-eslint/eslint-plugin
   ```

2. Replace `.eslintrc` / `.eslintrc.json` / the `eslintConfig` key in `package.json` with `eslint.config.js`.
   Before:

   ```json
   {
     "extends": ["@leptest/eslint-config-leptest"],
     "env": { "node": true },
     "rules": { "no-plusplus": 0 },
     "overrides": [{ "files": ["tests/**"], "env": { "jest": true } }]
   }
   ```

   After:

   ```js
   // eslint.config.js
   const globals = require('globals');
   const leptest = require('@leptest/eslint-config-leptest');

   module.exports = [
   	...leptest,
   	{
   		rules: { 'no-plusplus': 'off' },
   	},
   	{
   		files: ['tests/**'],
   		languageOptions: { globals: { ...globals.jest } },
   	},
   	{ ignores: ['build/**', 'dist/**', 'public/**'] },
   ];
   ```

   | `.eslintrc` | flat config |
   |---|---|
   | `"extends": [...]` | spread the array: `...leptest` |
   | `"env": { "browser": true, "node": true }` | nothing: browser and Node globals are already included |
   | `"env": { "jest": true }` (and other envs) | `languageOptions.globals: { ...globals.jest }` (add `globals` to devDependencies) |
   | `"parserOptions": { "ecmaVersion", "sourceType" }` | `languageOptions.ecmaVersion` / `sourceType`. The config already uses `2022` / `module` |
   | `"overrides": [{ "files": ... }]` | another object in the array with `files` |
   | `.eslintignore` | an object with only `ignores: [...]`. Delete `.eslintignore` |
   | `"plugins"` / `"parser"` | not needed for anything this config already loads |

3. Update scripts: `eslint --ext .js,.jsx .` becomes `eslint .`. The config already includes
   `**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}`, so `.jsx`/`.ts`/`.tsx` files are linted without `--ext`.
4. Rule names in your overrides:
   - Formatting rules moved to `@stylistic/*`, for example `indent` -> `@stylistic/indent`, `max-len` ->
     `@stylistic/max-len` and `quotes` -> `@stylistic/quotes`.
   - These core rules are replaced by their typescript-eslint versions: `no-use-before-define`, `no-shadow`,
     `default-param-last`, `no-loop-func`, `no-redeclare`, `no-dupe-class-members`, `no-unused-vars`,
     `no-unused-expressions`, `no-array-constructor` and `no-useless-constructor`. Override
     `@typescript-eslint/<name>` instead.
   - `node/*` rules are now `n/*`.
   An override that uses an old name no longer changes anything (or turns the old rule back on alongside the new one).
   Babel-specific `parserOptions` (`requireConfigFile`, `babelOptions`) can be dropped: the parser is
   typescript-eslint's, which handles JSX itself.
5. Run `npx eslint .` and compare it with your old output. The rule set matches 8.x
   (`rules/legacy-8x.js` carries over the airbnb/standard rules that have no flat-config preset), except:
   - `react/react-in-jsx-scope` is off. The config uses the React 17+ JSX transform
     (`react.configs.flat['jsx-runtime']`), but `react/jsx-uses-react` stays on, so an existing `import React` is
     not reported as unused.
   - `lines-around-directive` is gone: ESLint 9 deprecated it, and nothing replaces it.
   - In `.ts`/`.tsx` files, typescript-eslint turns off core rules that the TypeScript compiler already checks
     (`no-undef`, `no-dupe-keys` and others).
   - New in 9.x, from the newer plugin majors: react-hooks 7's React Compiler rules (`react-hooks/purity`,
     `react-hooks/refs`, `react-hooks/set-state-in-effect`, and others), ESLint 9's `no-constant-binary-expression`,
     `no-unused-private-class-members` and `no-empty-static-block`, `react/jsx-key`, `react/display-name`,
     `import/default` and `import/namespace`.
   - Globals are browser + Node, as in 8.x (`env.browser` and `env.node`).
