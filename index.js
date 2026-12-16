/**
 * @leptest/eslint-config-leptest: a strict, layered ESLint flat config.
 *
 *   import leptest from '@leptest/eslint-config-leptest';
 *   export default [...leptest.base, ...leptest.node, ...leptest.test, ...leptest.prettier];
 *
 * Every preset is an array of flat-config objects, each scoped by `files`, so it only
 * reaches the files it was written for. Order: base first, then the runtime presets
 * (react, next, node), then test, then strict (and strictNode after node), then style OR prettier last.
 */
import { base } from './configs/base.js';
import { scope, scopeDefault, ALL_FILES, CJS_FILES, CONFIG_FILES, DEV_FILES, ENV_FILES, JSX_FILES, JS_FILES, TEST_FILES, TS_FILES } from './configs/files.js';
import { next } from './configs/next.js';
import { node } from './configs/node.js';
import { prettier } from './configs/prettier.js';
import { react } from './configs/react.js';
import { strict, strictNode } from './configs/strict.js';
import { style } from './configs/style.js';
import { test } from './configs/test.js';

/** The leptest house style for a React project: base, react and style. */
export const recommended = [...base, ...react, ...style];

export {
	base,
	next,
	node,
	prettier,
	react,
	strict,
	strictNode,
	style,
	test,
	scope,
	scopeDefault,
	ALL_FILES,
	CJS_FILES,
	DEV_FILES,
	JSX_FILES,
	JS_FILES,
	TEST_FILES,
	TS_FILES,
};

/*
 * The default export is the `recommended` array itself, so `export default leptest` is a
 * complete config (as it was in 8.x and 9.0.0), with every preset attached as a property:
 * `leptest.base`, `leptest.react`, ... ESLint only reads the array's elements.
 */
const leptest = Object.assign([...recommended], {
	base,
	next,
	node,
	prettier,
	react,
	recommended,
	strict,
	strictNode,
	style,
	test,
	configs: { base, next, node, prettier, react, recommended, strict, strictNode, style, test },
	files: { ALL_FILES, CJS_FILES, CONFIG_FILES, DEV_FILES, ENV_FILES, JSX_FILES, JS_FILES, TEST_FILES, TS_FILES },
	scope,
	scopeDefault,
});

export default leptest;
