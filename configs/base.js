/**
 * leptest `base`: every JS and TS file, any runtime.
 *
 * - @eslint/js recommended, typescript-eslint strictTypeChecked + stylisticTypeChecked
 *   (type-aware on TS files through projectService; JS files get the untyped rules),
 *   import-x, promise, regexp and eslint-comments.
 * - The airbnb/standard rules leptest 8.4.0 had, restored where v9.0.0 lost them.
 * - No formatting rules: those live in the opt-in `style` preset (or Prettier, through
 *   the `prettier` preset). No browser, Node, React or test rules: those are presets too.
 */
import js from '@eslint/js';
import comments from '@eslint-community/eslint-plugin-eslint-comments/configs';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import importX, { createNodeResolver } from 'eslint-plugin-import-x';
import promise from 'eslint-plugin-promise';
import regexp from 'eslint-plugin-regexp';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import {
	ALL_FILES,
	CJS_FILES,
	DEV_FILES,
	JS_FILES,
	TS_FILES,
	asErrors,
	name,
	scopeDefault,
} from './files.js';

// Shared with the strict tier, which extends both lists (rule options do not merge across config objects).
export const restrictedSyntax = [{
	selector: 'ForInStatement',
	message: 'for..in loops iterate over the entire prototype chain. Use Object.{keys,values,entries} instead.',
}, {
	selector: 'LabeledStatement',
	message: 'Labels are a form of GOTO; using them makes code confusing and hard to maintain.',
}, {
	selector: 'WithStatement',
	message: '`with` is disallowed in strict mode because it makes code impossible to predict and optimize.',
}];

export const namingConvention = [
	{ selector: 'variable', format: ['camelCase', 'PascalCase', 'UPPER_CASE'] },
	{ selector: 'function', format: ['camelCase', 'PascalCase'] },
	{ selector: 'typeLike', format: ['PascalCase'] },
];

const coreRules = {
	// Possible problems: options leptest 8.4.0 had and v9.0.0 weakened.
	'array-callback-return': ['error', { allowImplicit: false }],
	'no-cond-assign': ['error', 'always'],
	'no-unsafe-optional-chaining': ['error', { disallowArithmeticOperators: true }],
	'use-isnan': ['error', { enforceForIndexOf: true, enforceForSwitchCase: true }],
	'valid-typeof': ['error', { requireStringLiterals: true }],

	// Best practices (airbnb + standard).
	'accessor-pairs': ['error', { setWithoutGet: true, enforceForClassMembers: true }],
	'block-scoped-var': 'error',
	'consistent-return': 'error',
	curly: ['error', 'all'],
	'default-case': ['error', { commentPattern: '^no default$' }],
	'default-case-last': 'error',
	'dot-notation': ['error', { allowKeywords: true }],
	eqeqeq: ['error', 'always', { null: 'ignore' }],
	'grouped-accessor-pairs': 'error',
	'guard-for-in': 'error',
	'max-classes-per-file': ['error', 1],
	'no-alert': 'error',
	'no-await-in-loop': 'error',
	'no-caller': 'error',
	'no-console': 'error',
	'no-constructor-return': 'error',
	'no-else-return': ['error', { allowElseIf: false }],
	'no-eval': 'error',
	'no-extend-native': 'error',
	'no-extra-bind': 'error',
	'no-extra-label': 'error',
	'no-implied-eval': 'error',
	'no-inner-declarations': 'error',
	'no-iterator': 'error',
	'no-labels': ['error', { allowLoop: false, allowSwitch: false }],
	'no-lone-blocks': 'error',
	'no-loop-func': 'error',
	'no-multi-str': 'error',
	'no-new': 'error',
	'no-new-func': 'error',
	'no-new-wrappers': 'error',
	'no-object-constructor': 'error',
	'no-octal-escape': 'error',
	'no-param-reassign': ['error', {
		props: true,
		ignorePropertyModificationsFor: [
			'acc',
			'accumulator',
			'e',
			'ctx',
			'context',
			'req',
			'request',
			'res',
			'response',
			'$scope',
			'staticContext',
		],
	}],
	'no-promise-executor-return': 'error',
	'no-proto': 'error',
	'no-restricted-properties': ['error', { object: 'arguments', property: 'callee', message: 'arguments.callee is deprecated' }, { object: 'global', property: 'isFinite', message: 'Please use Number.isFinite instead' }, { object: 'self', property: 'isFinite', message: 'Please use Number.isFinite instead' }, { object: 'window', property: 'isFinite', message: 'Please use Number.isFinite instead' }, { object: 'global', property: 'isNaN', message: 'Please use Number.isNaN instead' }, { object: 'self', property: 'isNaN', message: 'Please use Number.isNaN instead' }, { object: 'window', property: 'isNaN', message: 'Please use Number.isNaN instead' }, { property: '__defineGetter__', message: 'Please use Object.defineProperty instead.' }, { property: '__defineSetter__', message: 'Please use Object.defineProperty instead.' }, { object: 'Math', property: 'pow', message: 'Use the exponentiation operator (**) instead.' }],
	'no-return-assign': ['error', 'except-parens'],
	'no-script-url': 'error',
	'no-self-compare': 'error',
	'no-sequences': 'error',
	'no-template-curly-in-string': 'error',
	'no-throw-literal': 'error',
	'no-unmodified-loop-condition': 'error',
	'no-unreachable-loop': 'error',
	'no-useless-call': 'error',
	'no-useless-concat': 'error',
	'no-useless-return': 'error',
	'no-void': 'error',
	'prefer-promise-reject-errors': 'error',
	'prefer-regex-literals': ['error', { disallowRedundantWrapping: true }],
	radix: 'error',
	'unicode-bom': ['error', 'never'],
	yoda: ['error', 'never'],

	// ES2015+ (airbnb + standard). The first four were on for TS files only in v9.0.0.
	'arrow-body-style': ['error', 'as-needed', { requireReturnForObjectLiteral: false }],
	'no-restricted-exports': ['error', { restrictedNamedExports: ['default', 'then'] }],
	'no-useless-computed-key': 'error',
	'no-useless-rename': 'error',
	'no-var': 'error',
	// Restored in phase 5 (0 hits): ESM and TS are strict already; it reports a redundant
	// 'use strict' there and a missing one in CommonJS.
	strict: 'error',
	'object-shorthand': ['error', 'properties'],
	'prefer-arrow-callback': ['error', { allowNamedFunctions: false, allowUnboundThis: true }],
	'prefer-const': ['error', { destructuring: 'any', ignoreReadBeforeAssign: true }],
	'prefer-destructuring': ['error', {
		VariableDeclarator: { array: false, object: true },
		AssignmentExpression: { array: true, object: false },
	}, { enforceForRenamedProperties: false }],
	'prefer-numeric-literals': 'error',
	'prefer-rest-params': 'error',
	'prefer-spread': 'error',
	'prefer-template': 'error',
	'symbol-description': 'error',

	// Variables.
	'no-label-var': 'error',
	'no-restricted-globals': ['error', { name: 'isFinite', message: 'Use Number.isFinite instead' }, { name: 'isNaN', message: 'Use Number.isNaN instead' }],
	'no-undef-init': 'error',
	'one-var': ['error', { initialized: 'never' }],

	// Suggestions (not formatting: Prettier leaves them alone).
	camelcase: ['error', { allow: ['^UNSAFE_'], properties: 'never', ignoreGlobals: true }],
	'new-cap': ['error', { newIsCap: true, capIsNew: false, properties: true }],
	'no-bitwise': 'error',
	'no-lonely-if': 'error',
	'no-multi-assign': 'error',
	'no-nested-ternary': 'error',
	'no-plusplus': ['error', { allowForLoopAfterthoughts: true }],
	'no-unneeded-ternary': ['error', { defaultAssignment: false }],
	'operator-assignment': ['error', 'always'],
	'prefer-exponentiation-operator': 'error',
	'prefer-object-spread': 'error',
	'no-restricted-syntax': ['error', ...restrictedSyntax],
};

// Core rules with a TypeScript-aware twin: the twin runs on every file (it also works on JS).
const tsTwinRules = {
	'no-shadow': 'off',
	'@typescript-eslint/no-shadow': 'error',
	'no-use-before-define': 'off',
	'@typescript-eslint/no-use-before-define': ['error', { functions: false, classes: false, variables: false }],
	'default-param-last': 'off',
	'@typescript-eslint/default-param-last': 'error',
	'no-redeclare': 'off',
	// builtinGlobals off: `import { it } from 'vitest'` is not a redeclaration of the test global.
	'@typescript-eslint/no-redeclare': ['error', { builtinGlobals: false }],
	'no-dupe-class-members': 'off',
	'@typescript-eslint/no-dupe-class-members': 'error',
	'@typescript-eslint/naming-convention': ['error', ...namingConvention],
};

// Type-aware twins that replace core rules on TS files.
const tsTypedRules = {
	'dot-notation': 'off',
	'@typescript-eslint/dot-notation': ['error', { allowKeywords: true }],
	// Successor of the deprecated core no-return-await that 8.4.0 had.
	'@typescript-eslint/return-await': ['error', 'in-try-catch'],
	// strictTypeChecked bans numbers in templates; `${count} rows` is safe and idiomatic
	// (typescript-eslint's own recommended set allows it). Nullish, boolean, object and
	// any values stay banned.
	'@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
	'consistent-return': 'off',
	'@typescript-eslint/consistent-return': 'error',
	'prefer-destructuring': 'off',
	'@typescript-eslint/prefer-destructuring': ['error', {
		VariableDeclarator: { array: false, object: true },
		AssignmentExpression: { array: true, object: false },
	}, { enforceForRenamedProperties: false }],
	'prefer-promise-reject-errors': 'off',
	'@typescript-eslint/prefer-promise-reject-errors': 'error',
	'no-throw-literal': 'off',
	'@typescript-eslint/only-throw-error': 'error',
};

const importRules = {
	'import-x/first': 'error',
	'import-x/newline-after-import': 'error',
	'import-x/no-absolute-path': 'error',
	'import-x/no-amd': 'error',
	'import-x/no-cycle': 'error',
	'import-x/no-duplicates': 'error',
	'import-x/no-dynamic-require': 'error',
	'import-x/no-extraneous-dependencies': ['error', { devDependencies: DEV_FILES, optionalDependencies: false }],
	'import-x/no-import-module-exports': 'error',
	'import-x/no-mutable-exports': 'error',
	'import-x/no-named-as-default': 'error',
	'import-x/no-named-as-default-member': 'error',
	'import-x/no-named-default': 'error',
	'import-x/no-relative-packages': 'error',
	'import-x/no-self-import': 'error',
	'import-x/no-useless-path-segments': ['error', { commonjs: true }],
	'import-x/no-webpack-loader-syntax': 'error',
	'import-x/order': ['error', { groups: [['builtin', 'external', 'internal']] }],
};

export const base = name('base', asErrors([
	...scopeDefault([js.configs.recommended], ALL_FILES),
	...scopeDefault([...tseslint.configs.strictTypeChecked, ...tseslint.configs.stylisticTypeChecked], ALL_FILES),
	...scopeDefault([importX.flatConfigs.recommended], ALL_FILES),
	...scopeDefault([promise.configs['flat/recommended']], ALL_FILES),
	...scopeDefault([regexp.configs['flat/recommended']], ALL_FILES),
	...scopeDefault([comments.recommended], ALL_FILES),
	{
		files: ALL_FILES,
		linterOptions: {
			reportUnusedDisableDirectives: 'error',
		},
		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'module',
			globals: {
				...globals.es2025,
			},
		},
		settings: {
			'import-x/resolver-next': [
				createTypeScriptImportResolver({ alwaysTryTypes: true }),
				createNodeResolver(),
			],
		},
		rules: {
			...coreRules,
			...tsTwinRules,
			...importRules,
		},
	},
	{
		name: 'typescript',
		files: TS_FILES,
		languageOptions: {
			parserOptions: {
				projectService: true,
			},
		},
		rules: {
			...tsTypedRules,
			// No truthiness shortcuts on nullable strings and numbers, where '' and 0 read as
			// "missing". Nullable objects stay allowed (`if (user)`).
			'@typescript-eslint/strict-boolean-expressions': 'error',
			// TypeScript resolves imports and checks named exports itself.
			'import-x/default': 'off',
			'import-x/named': 'off',
			'import-x/namespace': 'off',
			'import-x/no-named-as-default-member': 'off',
			'import-x/no-unresolved': 'off',
		},
	},
	{
		name: 'javascript',
		files: JS_FILES,
		...tseslint.configs.disableTypeChecked,
		rules: {
			...tseslint.configs.disableTypeChecked.rules,
			'import-x/no-unresolved': ['error', { commonjs: true, caseSensitive: true }],
		},
	},
	{
		name: 'commonjs',
		files: CJS_FILES,
		languageOptions: {
			sourceType: 'commonjs',
			globals: {
				...globals.commonjs,
			},
		},
		rules: {
			// require() in a CommonJS file is the module system, not a style choice.
			'@typescript-eslint/no-require-imports': 'off',
		},
	},
]));

export default base;
