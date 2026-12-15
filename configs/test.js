/**
 * leptest `test`: vitest test files.
 */
import vitest from '@vitest/eslint-plugin';

import { TEST_FILES, name, scope, asErrors } from './files.js';

export const test = name('test', asErrors([
	...scope([vitest.configs.recommended], TEST_FILES),
	{
		files: TEST_FILES,
		languageOptions: {
			globals: {
				...vitest.environments.env.globals,
			},
		},
		rules: {
			'vitest/consistent-test-it': ['error', { fn: 'it', withinDescribe: 'it' }],
			'vitest/no-disabled-tests': 'error',
			'vitest/no-focused-tests': 'error',
			'vitest/no-identical-title': 'error',
			'vitest/prefer-to-be': 'error',
			// expect(value, message) is a documented vitest API, and it(case.name, ...) in a
			// table-driven loop is a normal title.
			'vitest/valid-expect': ['error', { maxArgs: 2 }],
			'vitest/valid-title': ['error', { allowArguments: true }],
			// Tests assert on known fixtures; these rules only add noise there.
			'@typescript-eslint/no-non-null-assertion': 'off',
			// Async mocks that satisfy a promise-returning interface without awaiting,
			// no-op stubs, and steps that must run in order are the idiom in tests.
			'@typescript-eslint/require-await': 'off',
			'require-await': 'off',
			'@typescript-eslint/no-empty-function': 'off',
			'no-empty-function': 'off',
			'no-await-in-loop': 'off',
			'@typescript-eslint/unbound-method': 'off',
			'max-classes-per-file': 'off',
			'no-console': 'off',
		},
	},
	{
		// The vitest twin of unbound-method needs type information: TS test files only.
		files: TEST_FILES.map((glob) => glob.replace('{js,mjs,cjs,jsx,ts,mts,cts,tsx}', '{ts,mts,cts,tsx}')),
		rules: {
			'vitest/unbound-method': 'error',
		},
	},
]));

export default test;
