/**
 * leptest `react`: JSX files (.jsx, .tsx) in a browser.
 *
 * - @eslint-react strict (strict-type-checked on .tsx), with its 12 copies of
 *   react-hooks rules switched off: react-hooks 7 owns those, so each finding reports once.
 * - react-hooks 7 recommended-latest (React Compiler rules included).
 * - jsx-a11y recommended plus the checks leptest 8.4.0 had.
 * - compat (browserslist) and browser globals.
 *
 * Scope it to your browser source with `scope(react, ['src/**'])` if .js/.ts browser files
 * outside JSX should get the browser globals too.
 */
import eslintReact from '@eslint-react/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import compat from 'eslint-plugin-compat';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

import {
	JSX_FILES,
	asErrors,
	name,
	scope,
} from './files.js';

// @eslint-react 5 ships its own versions of these react-hooks rules.
const hooksDuplicates = [
	'error-boundaries',
	'exhaustive-deps',
	'globals',
	'immutability',
	'purity',
	'refs',
	'rules-of-hooks',
	'set-state-in-effect',
	'set-state-in-render',
	'static-components',
	'unsupported-syntax',
	'use-memo',
];

// Globals that are too easy to use by accident in browser code (airbnb's list).
const confusingBrowserGlobals = [
	'addEventListener',
	'blur',
	'close',
	'closed',
	'confirm',
	'defaultStatus',
	'defaultstatus',
	'event',
	'external',
	'find',
	'focus',
	'frameElement',
	'frames',
	'history',
	'innerHeight',
	'innerWidth',
	'length',
	'location',
	'locationbar',
	'menubar',
	'moveBy',
	'moveTo',
	'name',
	'onblur',
	'onerror',
	'onfocus',
	'onload',
	'onresize',
	'onunload',
	'open',
	'opener',
	'opera',
	'outerHeight',
	'outerWidth',
	'pageXOffset',
	'pageYOffset',
	'parent',
	'print',
	'removeEventListener',
	'resizeBy',
	'resizeTo',
	'screen',
	'screenLeft',
	'screenTop',
	'screenX',
	'screenY',
	'scroll',
	'scrollbars',
	'scrollBy',
	'scrollTo',
	'scrollX',
	'scrollY',
	'self',
	'status',
	'statusbar',
	'stop',
	'toolbar',
	'top',
];

export const react = name('react', asErrors([
	...scope([eslintReact.configs['strict-type-checked']], ['**/*.tsx']),
	...scope([eslintReact.configs.strict], ['**/*.jsx']),
	...scope([reactHooks.configs.flat['recommended-latest']], JSX_FILES),
	...scope([jsxA11y.flatConfigs.recommended], JSX_FILES),
	...scope([compat.configs['flat/recommended']], JSX_FILES),
	{
		files: JSX_FILES,
		plugins: {
			'@stylistic': stylistic,
		},
		languageOptions: {
			parserOptions: {
				ecmaFeatures: { jsx: true },
			},
			globals: {
				...globals.browser,
			},
		},
		rules: {
			...Object.fromEntries(hooksDuplicates.map((rule) => [`@eslint-react/${rule}`, 'off'])),

			'react-hooks/exhaustive-deps': 'error',

			// leptest 8.4.0's react rules, on their @eslint-react names.
			'@eslint-react/dom-no-dangerously-set-innerhtml': 'error',
			'@eslint-react/jsx-no-namespace': 'error',
			'@eslint-react/jsx-no-useless-fragment': ['error', { allowExpressions: false }],
			'@eslint-react/no-class-component': 'error',
			// Off in @eslint-react's presets because TypeScript covers .tsx; .jsx files need them.
			'@eslint-react/dom-no-string-style-prop': 'error',
			'@eslint-react/dom-no-unknown-property': 'error',
			'@eslint-react/no-unused-state': 'error',
			'@stylistic/jsx-pascal-case': ['error', { allowAllCaps: true }],

			// jsx-a11y: the 8.4.0 options v9.0.0 dropped, and the two rules it lost.
			'jsx-a11y/anchor-is-valid': ['error', {
				components: ['Link'],
				specialLink: ['to'],
				aspects: ['noHref', 'invalidHref', 'preferButton'],
			}],
			'jsx-a11y/control-has-associated-label': ['error', {
				labelAttributes: ['label'],
				controlComponents: [],
				ignoreElements: ['audio', 'canvas', 'embed', 'input', 'textarea', 'tr', 'video'],
				ignoreRoles: [
					'grid',
					'listbox',
					'menu',
					'menubar',
					'radiogroup',
					'row',
					'tablist',
					'toolbar',
					'tree',
					'treegrid',
				],
				depth: 5,
			}],
			'jsx-a11y/label-has-associated-control': ['error', { assert: 'both', depth: 25 }],
			'jsx-a11y/lang': 'error',
			'jsx-a11y/no-noninteractive-tabindex': ['error', { tags: [], roles: ['tabpanel'] }],
			'jsx-a11y/no-static-element-interactions': ['error', {
				handlers: ['onClick', 'onMouseDown', 'onMouseUp', 'onKeyPress', 'onKeyDown', 'onKeyUp'],
			}],

			'no-restricted-globals': ['error', { name: 'isFinite', message: 'Use Number.isFinite instead' }, { name: 'isNaN', message: 'Use Number.isNaN instead' }, ...confusingBrowserGlobals],
		},
	},
]));

export default react;
