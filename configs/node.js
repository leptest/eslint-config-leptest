/**
 * leptest `node`: Node.js code. Opt-in only; never on by default, so front-end files
 * cannot pick up Node rules or Node globals by accident.
 *
 * Narrow it to the server part of a mixed package with `scope(node, ['server/**'])`.
 */
import n from 'eslint-plugin-n';
import security from 'eslint-plugin-security';
import globals from 'globals';

import { ALL_FILES, ENV_FILES, TS_FILES, name, asErrors } from './files.js';

export const node = name('node', asErrors([
	// n's rules and plugin only. Its flat/recommended also sets languageOptions from the
	// package.json in process.cwd() at import time: `sourceType: commonjs` on every file,
	// TS included, when that package lacks "type": "module". That turned ESM imports into
	// redeclarations of the test globals (5,000 false no-redeclare reports in one monorepo).
	{
		files: ALL_FILES,
		plugins: n.configs['flat/recommended'].plugins,
		rules: n.configs['flat/recommended'].rules,
	},
	{
		files: ALL_FILES,
		plugins: security.configs.recommended.plugins,
		// eslint-plugin-security's recommended set reports as warnings; leptest runs them as
		// errors (as eslint-config-hardcore did), minus the two that flag nearly every line.
		rules: Object.fromEntries(Object.keys(security.configs.recommended.rules).map((rule) => [rule, 'error'])),
	},
	{
		files: ALL_FILES,
		languageOptions: {
			globals: {
				...globals.node,
			},
		},
		rules: {
			// standard's n rules, which leptest 8.4.0 had.
			'n/handle-callback-err': ['error', '^(err|error)$'],
			'n/no-callback-literal': 'error',
			'n/no-deprecated-api': 'error',
			'n/no-exports-assign': 'error',
			'n/no-new-require': 'error',
			'n/no-path-concat': 'error',
			'n/process-exit-as-throw': 'error',
			// Successor of the deprecated core global-require that 8.4.0 had.
			'n/global-require': 'error',
			// import-x/no-extraneous-dependencies already checks this, with devDependency globs.
			'n/no-extraneous-import': 'off',
			'n/no-extraneous-require': 'off',
			'n/no-unpublished-import': 'off',
			'n/no-unpublished-require': 'off',
			// These two flag every obj[key] and every fs call with a variable path; type checking
			// and path validation at the boundary do that job better.
			'security/detect-object-injection': 'off',
			'security/detect-non-literal-fs-filename': 'off',
			// safe-regex's star-height heuristic flags linear patterns such as `(?:AI\s+)?`.
			// base's regexp/no-super-linear-backtracking (and strict's no-super-linear-move)
			// analyse the regex itself and catch the real ReDoS cases.
			'security/detect-unsafe-regex': 'off',
		},
	},
	{
		// Server code reads settings through its config module and never blocks the event
		// loop on fs or child_process. An `ignores` list rather than an override object, so
		// `scope(node, globs)` keeps the exemptions (scope replaces `files`, not `ignores`).
		files: ALL_FILES,
		ignores: ENV_FILES,
		rules: {
			'n/no-process-env': 'error',
			// Sync calls at module load (reading a file once at startup) are fine.
			'n/no-sync': ['error', { allowAtRootLevel: true }],
		},
	},
	{
		files: TS_FILES,
		rules: {
			// TypeScript resolves imports, including path aliases n cannot see.
			'n/no-missing-import': 'off',
			'n/no-missing-require': 'off',
		},
	},
]));

export default node;
