/**
 * leptest `style`: the leptest house style, owned by ESLint through @stylistic.
 * Opt-in. Do not combine it with Prettier; use the `prettier` preset there instead.
 *
 * Tabs, stroustrup braces, single quotes, semicolons, max-len 120, `function()` with no
 * space. It restores the 55 formatting rules leptest 8.4.0 had from airbnb and standard,
 * which v9.0.0 lost when it dropped those configs. Line endings are not checked here:
 * git owns them (`* text=auto eol=lf` in .gitattributes).
 */
import stylistic from '@stylistic/eslint-plugin';

import { ALL_FILES, JSX_FILES, TS_FILES, name } from './files.js';

export const style = name('style', [
	{
		files: ALL_FILES,
		plugins: {
			'@stylistic': stylistic,
		},
		rules: {
			// leptest's own choices (kept from 8.4.0 and v9.0.0).
			'@stylistic/indent': ['error', 'tab', { SwitchCase: 1 }],
			'@stylistic/no-tabs': 'off',
			'@stylistic/brace-style': ['error', 'stroustrup', { allowSingleLine: false }],
			'@stylistic/semi': ['error', 'always'],
			'@stylistic/no-extra-semi': 'error',
			'@stylistic/comma-dangle': ['error', 'only-multiline'],
			'@stylistic/space-before-function-paren': ['error', 'never'],
			'@stylistic/multiline-ternary': ['error', 'never'],
			'@stylistic/max-len': ['error', {
				code: 120,
				tabWidth: 1,
				ignoreComments: true,
				ignoreTrailingComments: true,
				ignoreUrls: true,
				ignoreStrings: true,
				ignoreTemplateLiterals: true,
				ignoreRegExpLiterals: true,
			}],
			'@stylistic/linebreak-style': 'off',

			// Brackets, braces and argument lists: @stylistic 6 folds array-bracket-spacing,
			// object-curly-spacing, object-curly-newline, object-property-newline,
			// function-paren-newline and function-call-argument-newline into list-style.
			'@stylistic/list-style': ['error', {
				singleLine: { spacing: 'never' },
				overrides: {
					'{}': { singleLine: { spacing: 'always' } },
				},
			}],

			// The formatting rules 8.4.0 had through airbnb and standard.
			'@stylistic/arrow-parens': ['error', 'always'],
			'@stylistic/arrow-spacing': ['error', { before: true, after: true }],
			'@stylistic/block-spacing': ['error', 'always'],
			'@stylistic/comma-spacing': ['error', { before: false, after: true }],
			'@stylistic/comma-style': ['error', 'last'],
			'@stylistic/computed-property-spacing': ['error', 'never'],
			'@stylistic/dot-location': ['error', 'property'],
			'@stylistic/eol-last': ['error', 'always'],
			'@stylistic/function-call-spacing': ['error', 'never'],
			'@stylistic/generator-star-spacing': ['error', { before: false, after: true }],
			'@stylistic/implicit-arrow-linebreak': ['error', 'beside'],
			'@stylistic/key-spacing': ['error', { beforeColon: false, afterColon: true }],
			'@stylistic/keyword-spacing': ['error', { before: true, after: true }],
			'@stylistic/lines-around-comment': 'off',
			'@stylistic/lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
			'@stylistic/new-parens': 'error',
			'@stylistic/newline-per-chained-call': ['error', { ignoreChainWithDepth: 4 }],
			'@stylistic/no-confusing-arrow': ['error', { allowParens: true }],
			'@stylistic/no-extra-parens': ['error', 'functions'],
			'@stylistic/no-floating-decimal': 'error',
			'@stylistic/no-mixed-operators': ['error', {
				groups: [
					['%', '**'],
					['%', '+'],
					['%', '-'],
					['%', '*'],
					['%', '/'],
					['/', '*'],
					['&', '|', '<<', '>>', '>>>'],
					['==', '!=', '===', '!=='],
					['&&', '||'],
				],
				allowSamePrecedence: false,
			}],
			'@stylistic/no-mixed-spaces-and-tabs': 'error',
			'@stylistic/no-multi-spaces': ['error', { ignoreEOLComments: false }],
			'@stylistic/no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0, maxEOF: 0 }],
			'@stylistic/no-trailing-spaces': ['error', { skipBlankLines: false, ignoreComments: false }],
			'@stylistic/no-whitespace-before-property': 'error',
			'@stylistic/nonblock-statement-body-position': ['error', 'beside'],
			'@stylistic/one-var-declaration-per-line': ['error', 'always'],
			'@stylistic/operator-linebreak': ['error', 'before', { overrides: { '=': 'none' } }],
			'@stylistic/padded-blocks': ['error', { blocks: 'never', classes: 'never', switches: 'never' }],
			'@stylistic/quote-props': ['error', 'as-needed', { keywords: false, unnecessary: true, numbers: false }],
			'@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
			'@stylistic/rest-spread-spacing': ['error', 'never'],
			'@stylistic/semi-spacing': ['error', { before: false, after: true }],
			'@stylistic/semi-style': ['error', 'last'],
			'@stylistic/space-before-blocks': 'error',
			'@stylistic/space-in-parens': ['error', 'never'],
			'@stylistic/space-infix-ops': 'error',
			'@stylistic/space-unary-ops': ['error', { words: true, nonwords: false }],
			'@stylistic/spaced-comment': ['error', 'always', {
				line: { exceptions: ['-', '+'], markers: ['=', '!', '/'] },
				block: { exceptions: ['-', '+'], markers: ['=', '!', ':', '::'], balanced: true },
			}],
			'@stylistic/switch-colon-spacing': ['error', { after: true, before: false }],
			'@stylistic/template-curly-spacing': ['error', 'never'],
			'@stylistic/template-tag-spacing': ['error', 'never'],
			'@stylistic/wrap-iife': ['error', 'outside', { functionPrototypeMethods: false }],
			'@stylistic/yield-star-spacing': ['error', 'after'],
		},
	},
	{
		name: 'typescript',
		files: TS_FILES,
		rules: {
			'@stylistic/member-delimiter-style': 'error',
			'@stylistic/type-annotation-spacing': 'error',
			'@stylistic/type-generic-spacing': 'error',
			'@stylistic/type-named-tuple-spacing': 'error',
		},
	},
	{
		name: 'jsx',
		files: JSX_FILES,
		rules: {
			// JSX indentation is covered by @stylistic/indent.
			'@stylistic/jsx-closing-bracket-location': ['error', 'line-aligned'],
			'@stylistic/jsx-closing-tag-location': 'error',
			'@stylistic/jsx-curly-brace-presence': ['error', { props: 'never', children: 'never' }],
			'@stylistic/jsx-curly-newline': ['error', { multiline: 'consistent', singleline: 'consistent' }],
			'@stylistic/jsx-curly-spacing': ['error', 'never', { allowMultiline: true }],
			'@stylistic/jsx-equals-spacing': ['error', 'never'],
			'@stylistic/jsx-first-prop-new-line': ['error', 'multiline-multiprop'],
			'@stylistic/jsx-max-props-per-line': ['error', { maximum: 1, when: 'multiline' }],
			'@stylistic/jsx-quotes': ['error', 'prefer-double'],
			'@stylistic/jsx-self-closing-comp': 'error',
			'@stylistic/jsx-shorthand-boolean': 'error',
			'@stylistic/jsx-shorthand-fragment': 'error',
			'@stylistic/jsx-tag-spacing': ['error', {
				closingSlash: 'never',
				beforeSelfClosing: 'always',
				afterOpening: 'never',
				beforeClosing: 'never',
			}],
			'@stylistic/jsx-wrap-multilines': ['error', {
				declaration: 'parens-new-line',
				assignment: 'parens-new-line',
				return: 'parens-new-line',
				arrow: 'parens-new-line',
				condition: 'parens-new-line',
				logical: 'parens-new-line',
				prop: 'parens-new-line',
			}],
		},
	},
]);

export default style;
