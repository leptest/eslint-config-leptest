/**
 * leptest `node`: Node.js code. Opt-in only; never on by default, so front-end files
 * cannot pick up Node rules or Node globals by accident.
 *
 * Narrow it to the server part of a mixed package with `scope(node, ['server/**'])`.
 */
import n from 'eslint-plugin-n';
import security from 'eslint-plugin-security';
import globals from 'globals';

import { ALL_FILES, TS_FILES, name, scope, asErrors } from './files.js';

export const node = name('node', asErrors([
	...scope([n.configs['flat/recommended']], ALL_FILES),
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
