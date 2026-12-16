/**
 * leptest `prettier`: for projects where Prettier formats the code. Put it LAST.
 *
 * It switches off every rule Prettier would fight (eslint-config-prettier 10, which knows
 * the @stylistic names), then turns back on the checks Prettier does not make, so a Prettier
 * project loses no strictness: braces on every block, comment spacing, blank lines between
 * class members, self-closing JSX and needless JSX curly braces.
 */
import stylistic from '@stylistic/eslint-plugin';
import prettierConfig from 'eslint-config-prettier/flat';

import { ALL_FILES, JSX_FILES, name, scope } from './files.js';

export const prettier = name('prettier', [
	...scope([prettierConfig], ALL_FILES),
	{
		files: ALL_FILES,
		plugins: {
			'@stylistic': stylistic,
		},
		rules: {
			// eslint-config-prettier turns curly off; 'all' is the setting it documents as safe.
			curly: ['error', 'all'],
			'@stylistic/lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
			'@stylistic/spaced-comment': ['error', 'always', {
				line: { exceptions: ['-', '+'], markers: ['=', '!', '/'] },
				block: { exceptions: ['-', '+'], markers: ['=', '!', ':', '::'], balanced: true },
			}],
		},
	},
	{
		files: JSX_FILES,
		rules: {
			'@stylistic/jsx-curly-brace-presence': ['error', { props: 'never', children: 'never' }],
			'@stylistic/jsx-self-closing-comp': 'error',
		},
	},
]);

export default prettier;
