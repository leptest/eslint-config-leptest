# eslint-config-leptest
Shareable eslint config

## Install (8.x, ESLint 8 / `.eslintrc`)

```sh
npm install --save-dev @leptest/eslint-config-leptest eslint@^8.57.0 typescript
```

```json
// .eslintrc
{
  "extends": ["@leptest/eslint-config-leptest"]
}
```

### Requirements

- **ESLint `^8.57.0`.** The config uses typescript-eslint 8, which needs ESLint 8.57 or newer.
- **TypeScript `>=4.8.4 <6.1.0`** (a peer dependency). The config sets `@typescript-eslint/parser`
  as the parser for *every* file, JavaScript included, and that parser loads `typescript`. Without it ESLint
  stops with `Cannot find module 'typescript'`. npm 7+ installs a matching version automatically. Add
  `typescript` to your own devDependencies anyway, so the version is pinned in your lockfile. TypeScript 7 is
  not supported yet, because typescript-eslint 8 doesn't support it.

### Line endings

`linebreak-style` is off. Line endings are left to git (`.gitattributes`, for example `* text=auto eol=lf`) and to
your editor (`.editorconfig`), so a checkout's line endings never show up as lint errors.

Maybe use https://www.npmjs.com/package/export-eslint-config to flatten?
