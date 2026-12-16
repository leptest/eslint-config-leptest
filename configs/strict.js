/*
 * strict: the opt-in hardcore tier, layered after base (and node/test where used).
 *
 * The rule set is eslint-config-hardcore 49 as site-scraper ran it (its effective rules,
 * read with --print-config), generated into ./strict-rules.js minus:
 * - rules base/node already set identically, and rules where base/node's tuned options win
 *   (including rules they switch off for a replacement: the core regex rules regexp/recommended
 *   supersedes, and the n/ import rules import-x covers);
 * - plugins dropped as dead or replaced (total-functions, etc-misc, no-explicit-type-exports,
 *   @shopify) and deprecated rules;
 * - the decisions recorded in universe research/2026-12-eslint-config-alignment, applied below.
 *
 * Every rule is an error except the size/complexity metrics, which warn until the code
 * that trips them is refactored in later PRs.
 */
import htmlEslint from '@html-eslint/eslint-plugin';
import sdl from '@microsoft/eslint-plugin-sdl';
import vitest from '@vitest/eslint-plugin';
import arrayFunc from 'eslint-plugin-array-func';
import decoratorPosition from 'eslint-plugin-decorator-position';
import functional from 'eslint-plugin-functional';
import noUnsanitized from 'eslint-plugin-no-unsanitized';
import noUseExtendNative from 'eslint-plugin-no-use-extend-native';
import nodeSecurity from 'eslint-plugin-node-security';
import perfectionist from 'eslint-plugin-perfectionist';
import secureCoding from 'eslint-plugin-secure-coding';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import sonarjs from 'eslint-plugin-sonarjs';
import sortClassMembers from 'eslint-plugin-sort-class-members';
import unicorn from 'eslint-plugin-unicorn';
import unusedImports from 'eslint-plugin-unused-imports';

import { namingConvention, restrictedSyntax } from './base.js';
import {
	ALL_FILES,
	TEST_FILES,
	TS_FILES,
	name,
} from './files.js';
import {
	headroomRules,
	headroomTestRules,
	headroomTypedRules,
	triagedRules,
	triagedTestRules,
	triagedTypedRules,
} from './strict-headroom.js';
import { hardcoreNodeRules, hardcoreRules, hardcoreTypedRules } from './strict-rules.js';

const plugins = {
	'@html-eslint': htmlEslint,
	'@microsoft/sdl': sdl,
	'array-func': arrayFunc,
	'decorator-position': decoratorPosition,
	functional,
	'no-unsanitized': noUnsanitized,
	'no-use-extend-native': noUseExtendNative,
	perfectionist,
	'secure-coding': secureCoding,
	'simple-import-sort': simpleImportSort,
	sonarjs,
	'sort-class-members': sortClassMembers,
	unicorn,
	'unused-imports': unusedImports,
};

// The decisions taken over hardcore's defaults.
const decisionRules = {
	// Functional programming: the code is not FP, so the rules that pretended it was are off;
	// the low-friction ones stay.
	'functional/no-loop-statements': 'off',
	'functional/functional-parameters': 'off',
	'functional/prefer-tacit': 'off',
	// no-promise-reject belongs to the no-exceptions family: it flags every throw in an async
	// function and wants an Error resolved as a value. Awaited I/O still rejects, so that only adds
	// a second error channel. Rejection stays the failure channel; an expected outcome the caller
	// branches on (a policy refusal, say) is a discriminated value by design, not by this rule.
	'functional/no-promise-reject': 'off',

	// Size and complexity: between the upstream defaults and the worst offenders, as warnings.
	complexity: ['warn', 20],
	'sonarjs/cognitive-complexity': ['warn', 25],
	'max-statements': ['warn', 40],
	'max-lines': ['warn', { max: 800, skipBlankLines: true, skipComments: true }],
	'max-depth': ['warn', 6],
	'import-x/max-dependencies': ['warn', { ignoreTypeImports: true }],

	// Milder naming: base's entries, plus no single-letter type parameters.
	'@typescript-eslint/naming-convention': ['error', ...namingConvention, {
		selector: 'typeParameter',
		format: ['PascalCase'],
		custom: { regex: '^[A-Z]$', match: false },
	}],
	'@typescript-eslint/no-use-before-define': ['error', { functions: false, classes: false, variables: true }],

	// No enums (base's selectors are repeated: options do not merge across config objects).
	'no-restricted-syntax': ['error', ...restrictedSyntax, {
		selector: 'TSEnumDeclaration',
		message: 'Use a union of literals or an `as const` object instead of an enum.',
	}],

	// Stands in for the dropped @shopify plugin's class rule.
	'unicorn/no-static-only-class': 'error',

	// Security.
	'regexp/no-super-linear-move': 'error',
	'@microsoft/sdl/no-insecure-url': 'error',
	'sonarjs/no-clear-text-protocols': 'error',
	'secure-coding/detect-weak-password-validation': 'error',
	'secure-coding/no-fail-open-auth': 'error',
	'secure-coding/no-homoglyph-identifiers': 'error',
	'secure-coding/no-log-injection': 'error',
	'secure-coding/no-pii-in-logs': 'error',
	'secure-coding/no-privilege-escalation': 'error',
	'secure-coding/no-template-injection': 'error',
	'secure-coding/require-secure-defaults': 'error',

	// A method that never reads `this` belongs outside the class (phase 5). Methods that fill an
	// interface or override a parent are exempt; off in tests, where stub classes are the point.
	'class-methods-use-this': 'off',
	'@typescript-eslint/class-methods-use-this': ['error', { ignoreClassesThatImplementAnInterface: true, ignoreOverrideMethods: true }],

	// Every disable comment says why.
	'@eslint-community/eslint-comments/require-description': 'error',

	// simple-import-sort orders imports; unused-imports reports unused variables too.
	'import-x/order': 'off',
	'@typescript-eslint/no-unused-vars': 'off',
	'no-unused-vars': 'off',
};

export const strict = name('strict', [
	{
		files: ALL_FILES,
		plugins,
		rules: { ...headroomRules, ...triagedRules, ...hardcoreRules, ...decisionRules },
	},
	{
		files: TS_FILES,
		rules: {
			...headroomTypedRules,
			...triagedTypedRules,
			...hardcoreTypedRules,
			// The decisions win over the typed hardcore rules too.
			...Object.fromEntries(Object.entries(decisionRules).filter(([rule]) => rule in hardcoreTypedRules)),
			// Both need type information.
			'functional/no-mixed-types': 'error',
			'sonarjs/no-misleading-array-reverse': 'error',
		},
	},
	{
		files: TEST_FILES,
		// The same plugin object the test preset registers, so strict also works on its own.
		plugins: { vitest },
		rules: {
			// The test preset declares the vitest globals, so with builtinGlobals on, the usual
			// `import { describe, expect, it } from 'vitest'` reads as shadowing them.
			'@typescript-eslint/no-shadow': ['error', { ...hardcoreRules['@typescript-eslint/no-shadow'][1], builtinGlobals: false }],
			...headroomTestRules,
			...triagedTestRules,
			'@typescript-eslint/class-methods-use-this': 'off',
			'promise/avoid-new': 'off',
			'@microsoft/sdl/no-insecure-url': 'off',
			'sonarjs/no-clear-text-protocols': 'off',
			'max-lines': 'off',
			'max-statements': 'off',
		},
	},
]);

const nodeSecurityRules = Object.fromEntries([
	'no-cryptojs',
	'no-cryptojs-weak-random',
	'no-dynamic-algorithm-selection',
	'no-dynamic-command-string',
	'no-insecure-http-parser',
	'no-insecure-key-derivation',
	'no-insecure-rsa-padding',
	'no-static-iv',
	'no-toctou-vulnerability',
	'no-unbounded-decompression',
	'require-aead-tag-verification',
	'require-stream-error-handler',
].map((rule) => [`node-security/${rule}`, 'error']));

/** strictNode: the strict tier's Node additions; use after `node` and `strict`. */
export const strictNode = name('strict-node', [
	{
		files: ALL_FILES,
		plugins: { 'node-security': nodeSecurity },
		rules: { ...hardcoreNodeRules, ...nodeSecurityRules },
	},
]);

export default strict;
