/**
 * leptest `next`: the Next.js plugin's core-web-vitals rules on every JS/TS file.
 *
 * Use with `react`. It replaces eslint-config-next, which would bring in a second React
 * plugin (eslint-plugin-react) next to @eslint-react.
 */
import nextPlugin from '@next/eslint-plugin-next';

import {
	ALL_FILES,
	asErrors,
	name,
	scope,
} from './files.js';

export const next = name('next', asErrors(scope([nextPlugin.configs['core-web-vitals']], ALL_FILES)));

export default next;
