/**
 * leptest `next`: the Next.js plugin's core-web-vitals rules on every JS/TS file.
 *
 * Use with `react`. It replaces eslint-config-next, which would bring in a second React
 * plugin (eslint-plugin-react) next to @eslint-react.
 */
import nextPlugin from '@next/eslint-plugin-next';
import n from 'eslint-plugin-n';

import {
	ALL_FILES,
	ENV_FILES,
	asErrors,
	name,
	scope,
} from './files.js';

export const next = name('next', [
	...asErrors(scope([nextPlugin.configs['core-web-vitals']], ALL_FILES)),
	{
		// A Next app reads its settings through its config module too. Browser settings
		// (NEXT_PUBLIC_*) are inlined only where written out literally, so that module
		// spells each one out as `process.env.NEXT_PUBLIC_X`.
		files: ALL_FILES,
		ignores: ENV_FILES,
		plugins: n.configs['flat/recommended'].plugins,
		rules: { 'n/no-process-env': 'error' },
	},
]);

export default next;
