/* Generated from eslint-config-hardcore 49's effective rules for site-scraper (see the strict.js header). */
export const hardcoreRules = {
	// ESLint core
	'no-continue': 'error',
	'no-eq-null': 'error',
	'no-invalid-regexp': 'error',
	'no-warning-comments': 'error',
	'consistent-this': 'error',
	'max-nested-callbacks': 'error',
	'no-duplicate-imports': 'error',
	strict: 'error',
	'require-atomic-updates': 'error',
	'prefer-named-capture-group': 'error',
	'no-useless-backreference': 'error',
	'func-names': [
		'error',
		'as-needed'
	],
	'func-style': [
		'error',
		'declaration'
	],
	'one-var': [
		'error',
		'never'
	],
	'no-irregular-whitespace': [
		'error',
		{
			skipStrings: false,
			skipComments: false,
			skipTemplates: false,
			skipRegExps: false,
			skipJSXText: false
		}
	],
	'no-return-assign': [
		'error',
		'always'
	],
	'no-underscore-dangle': [
		'error',
		{
			enforceInMethodNames: true,
			enforceInClassFields: true,
			allowFunctionParams: false,
			allowInArrayDestructuring: false,
			allowInObjectDestructuring: false,
			allowAfterThis: false,
			allowAfterSuper: false,
			allowAfterThisConstructor: false
		}
	],
	'func-name-matching': [
		'error',
		{
			considerPropertyDescriptor: true
		}
	],
	'use-isnan': [
		'error',
		{
			enforceForSwitchCase: true,
			enforceForIndexOf: true
		}
	],
	'grouped-accessor-pairs': [
		'error',
		'getBeforeSet'
	],
	'no-implicit-globals': [
		'error',
		{
			lexicalBindings: true
		}
	],
	'array-callback-return': [
		'error',
		{
			allowImplicit: false,
			checkForEach: true,
			allowVoid: false
		}
	],
	'no-extra-boolean-cast': [
		'error',
		{
			enforceForLogicalOperands: true
		}
	],
	'no-sequences': [
		'error',
		{
			allowInParentheses: false
		}
	],
	'no-implicit-coercion': [
		'error',
		{
			disallowTemplateShorthand: true,
			boolean: true,
			number: true,
			string: true
		}
	],
	'logical-assignment-operators': [
		'error',
		'always',
		{
			enforceForIfStatements: true
		}
	],

	// typescript-eslint
	'@typescript-eslint/no-useless-empty-export': 'error',
	'@typescript-eslint/no-unused-expressions': [
		'error',
		{
			enforceForJSX: true,
			allowShortCircuit: false,
			allowTernary: false,
			allowTaggedTemplates: false
		}
	],
	'@typescript-eslint/no-shadow': [
		'error',
		{
			builtinGlobals: true,
			allow: [
				'defaultStatus',
				'event',
				'find',
				'length',
				'name',
				'status'
			]
		}
	],
	'@typescript-eslint/no-restricted-types': 'error',
	'@typescript-eslint/consistent-type-imports': 'error',
	'@typescript-eslint/max-params': 'error',
	'@typescript-eslint/method-signature-style': 'error',
	'@typescript-eslint/no-import-type-side-effects': 'error',
	'@typescript-eslint/no-invalid-this': 'error',
	'@typescript-eslint/no-unnecessary-parameter-property-assignment': 'error',
	'@typescript-eslint/parameter-properties': 'error',
	'@typescript-eslint/prefer-enum-initializers': 'error',

	// sort-class-members
	'sort-class-members/sort-class-members': [
		'error',
		{
			groups: {
				'static-arrow-function-properties': [
					{
						static: true,
						propertyType: 'ArrowFunctionExpression',
						sort: 'alphabetical'
					}
				],
				'static-async-methods': [
					{
						static: true,
						type: 'method',
						async: true,
						sort: 'alphabetical'
					}
				],
				'static-accessor-pairs': [
					{
						static: true,
						accessorPair: true,
						sort: 'alphabetical'
					}
				],
				'static-getters': [
					{
						static: true,
						kind: 'get',
						sort: 'alphabetical'
					}
				],
				'static-setters': [
					{
						static: true,
						kind: 'set',
						sort: 'alphabetical'
					}
				],
				'static-conventional-private-properties': [
					{
						static: true,
						type: 'property',
						name: '/_.+/',
						sort: 'alphabetical'
					}
				],
				'static-conventional-private-methods': [
					{
						static: true,
						type: 'method',
						name: '/_.+/',
						sort: 'alphabetical'
					}
				],
				'static-async-conventional-private-methods': [
					{
						static: true,
						type: 'method',
						name: '/_.+/',
						async: true,
						sort: 'alphabetical'
					}
				],
				'async-conventional-private-methods': [
					{
						type: 'method',
						name: '/_.+/',
						async: true,
						sort: 'alphabetical'
					}
				]
			},
			order: [
				'[static-properties]',
				'[static-arrow-function-properties]',
				'[static-accessor-pairs]',
				'[static-getters]',
				'[static-setters]',
				'[static-methods]',
				'[static-async-methods]',
				'[properties]',
				'[arrow-function-properties]',
				'constructor',
				'[accessor-pairs]',
				'[getters]',
				'[setters]',
				'[methods]',
				'[async-methods]',
				'[static-conventional-private-properties]',
				'[static-conventional-private-methods]',
				'[static-async-conventional-private-methods]',
				'[conventional-private-properties]',
				'[conventional-private-methods]',
				'[async-conventional-private-methods]'
			],
			accessorPairPositioning: 'getThenSet'
		}
	],

	// decorator-position
	'decorator-position/decorator-position': 'error',

	// import-x
	'import-x/extensions': [
		'error',
		'never',
		{
			checkTypeImports: true,
			pattern: {
				js: 'always'
			}
		}
	],
	'import-x/no-unused-modules': [
		'error',
		{
			missingExports: false,
			unusedExports: true
		}
	],
	'import-x/max-dependencies': [
		'error',
		{
			ignoreTypeImports: true
		}
	],
	'import-x/unambiguous': 'error',
	'import-x/exports-last': 'error',
	'import-x/no-namespace': 'error',
	'import-x/no-commonjs': 'error',
	'import-x/no-empty-named-blocks': 'error',
	'import-x/no-cycle': [
		'error',
		{
			commonjs: true,
			ignoreExternal: false,
			allowUnsafeDynamicCyclicDependency: false
		}
	],
	'import-x/no-dynamic-require': [
		'error',
		{
			esmodule: true
		}
	],
	'import-x/no-anonymous-default-export': [
		'error',
		{
			allowCallExpression: false
		}
	],
	'import-x/newline-after-import': [
		'error',
		{
			considerComments: true
		}
	],
	'import-x/no-duplicates': [
		'error',
		{
			considerQueryString: true,
			'prefer-inline': true
		}
	],

	// sonarjs (bugs, code smells, security hotspots)
	'sonarjs/public-static-readonly': 'error',
	'sonarjs/content-security-policy': 'error',
	'sonarjs/cookie-no-httponly': 'error',
	'sonarjs/cors': 'error',
	'sonarjs/csrf': 'error',
	'sonarjs/encryption-secure-mode': 'error',
	'sonarjs/file-permissions': 'error',
	'sonarjs/file-uploads': 'error',
	'sonarjs/hashing': 'error',
	'sonarjs/insecure-cookie': 'error',
	'sonarjs/insecure-jwt-token': 'error',
	'sonarjs/no-mime-sniff': 'error',
	'sonarjs/no-os-command-from-path': 'error',
	'sonarjs/no-referrer-policy': 'error',
	'sonarjs/no-weak-cipher': 'error',
	'sonarjs/no-weak-keys': 'error',
	'sonarjs/production-debug': 'error',
	'sonarjs/publicly-writable-directories': 'error',
	'sonarjs/session-regeneration': 'error',
	'sonarjs/strict-transport-security': 'error',
	'sonarjs/unverified-certificate': 'error',
	'sonarjs/unverified-hostname': 'error',
	'sonarjs/weak-ssl': 'error',
	'sonarjs/x-powered-by': 'error',
	'sonarjs/xml-parser-xxe': 'error',
	'sonarjs/aws-apigateway-public-api': 'error',
	'sonarjs/aws-ec2-rds-dms-public': 'error',
	'sonarjs/aws-ec2-unencrypted-ebs-volume': 'error',
	'sonarjs/aws-efs-unencrypted': 'error',
	'sonarjs/aws-iam-all-privileges': 'error',
	'sonarjs/aws-iam-all-resources-accessible': 'error',
	'sonarjs/aws-iam-privilege-escalation': 'error',
	'sonarjs/aws-iam-public-access': 'error',
	'sonarjs/aws-opensearchservice-domain': 'error',
	'sonarjs/aws-rds-unencrypted-databases': 'error',
	'sonarjs/aws-restricted-ip-admin-access': 'error',
	'sonarjs/aws-s3-bucket-granted-access': 'error',
	'sonarjs/aws-s3-bucket-insecure-http': 'error',
	'sonarjs/aws-s3-bucket-public-access': 'error',
	'sonarjs/aws-s3-bucket-versioning': 'error',
	'sonarjs/aws-sagemaker-unencrypted-notebook': 'error',
	'sonarjs/aws-sns-unencrypted-topics': 'error',
	'sonarjs/aws-sqs-unencrypted-queue': 'error',
	'sonarjs/no-all-duplicated-branches': 'error',
	'sonarjs/no-element-overwrite': 'error',
	'sonarjs/no-extra-arguments': 'error',
	'sonarjs/no-identical-conditions': 'error',
	'sonarjs/no-identical-expressions': 'error',
	'sonarjs/no-use-of-empty-return-value': 'error',
	'sonarjs/max-switch-cases': 'error',
	'sonarjs/no-collapsible-if': 'error',
	'sonarjs/no-duplicated-branches': 'error',
	'sonarjs/no-identical-functions': 'error',
	'sonarjs/no-inverted-boolean-check': 'error',
	'sonarjs/no-redundant-boolean': 'error',
	'sonarjs/no-useless-catch': 'error',
	'sonarjs/prefer-object-literal': 'error',
	'sonarjs/prefer-single-boolean-return': 'error',
	'sonarjs/prefer-while': 'error',
	'sonarjs/no-unused-collection': 'error',
	'sonarjs/no-redundant-jump': 'error',
	'sonarjs/no-same-line-conditional': 'error',
	'sonarjs/elseif-without-else': 'error',
	'sonarjs/no-gratuitous-expressions': 'error',
	'sonarjs/no-nested-switch': 'error',
	'sonarjs/no-empty-collection': 'error',
	'sonarjs/non-existent-operator': 'error',
	'sonarjs/no-nested-template-literals': 'error',
	'sonarjs/bool-param-default': 'error',
	'sonarjs/comma-or-logical-or-case': 'error',
	'sonarjs/link-with-target-blank': 'error',
	'sonarjs/misplaced-loop-counter': 'error',
	'sonarjs/no-angular-bypass-sanitization': 'error',
	'sonarjs/no-dead-store': 'error',
	'sonarjs/no-equals-in-for-termination': 'error',
	'sonarjs/no-hardcoded-ip': 'error',
	'sonarjs/no-invariant-returns': 'error',
	'sonarjs/no-redundant-assignments': 'error',
	'sonarjs/no-wildcard-import': 'error',
	'sonarjs/prefer-promise-shorthand': 'error',
	'sonarjs/prefer-type-guard': 'error',
	'sonarjs/redundant-type-aliases': 'error',
	'sonarjs/stateful-regex': 'error',
	'sonarjs/no-hardcoded-passwords': 'error',
	'sonarjs/no-hardcoded-secrets': 'error',
	'sonarjs/no-internal-api-use': 'error',
	'sonarjs/no-literal-call': 'error',
	'sonarjs/no-sonar-comments': 'error',
	'sonarjs/object-alt-content': 'error',
	'sonarjs/table-header': 'error',

	// functional
	'functional/no-loop-statements': 'error',

	// Microsoft SDL
	'@microsoft/sdl/no-unsafe-alloc': 'error',
	'@microsoft/sdl/no-cookies': 'error',
	'@microsoft/sdl/no-document-domain': 'error',
	'@microsoft/sdl/no-html-method': 'error',
	'@microsoft/sdl/no-postmessage-star-origin': 'error',

	// promise
	'promise/avoid-new': 'error',
	'promise/no-multiple-resolved': 'error',
	'promise/spec-only': 'error',
	'promise/prefer-catch': 'error',
	'promise/catch-or-return': [
		'error',
		{
			allowFinally: true
		}
	],
	'promise/prefer-await-to-then': [
		'error',
		{
			strict: true
		}
	],

	// unicorn
	'unicorn/custom-error-definition': 'error',
	'unicorn/error-message': 'error',
	'unicorn/escape-case': 'error',
	'unicorn/new-for-builtins': 'error',
	'unicorn/no-abusive-eslint-disable': 'error',
	'unicorn/no-instanceof-builtins': 'error',
	'unicorn/no-console-spaces': 'error',
	'unicorn/no-for-loop': 'error',
	'unicorn/no-hex-escape': 'error',
	'unicorn/no-new-buffer': 'error',
	'unicorn/no-unreadable-array-destructuring': 'error',
	'unicorn/no-unused-properties': 'error',
	'unicorn/no-zero-fractions': 'error',
	'unicorn/prefer-add-event-listener': 'error',
	'unicorn/prefer-keyboard-event-key': 'error',
	'unicorn/prefer-array-flat-map': 'error',
	'unicorn/prefer-includes': 'error',
	'unicorn/prefer-dom-node-append': 'error',
	'unicorn/prefer-dom-node-remove': 'error',
	'unicorn/prefer-query-selector': 'error',
	'unicorn/prefer-string-starts-ends-with': 'error',
	'unicorn/prefer-dom-node-text-content': 'error',
	'unicorn/prefer-type-error': 'error',
	'unicorn/throw-new-error': 'error',
	'unicorn/consistent-function-scoping': 'error',
	'unicorn/prefer-reflect-apply': 'error',
	'unicorn/dom-node-dataset': 'error',
	'unicorn/prefer-string-slice': 'error',
	'unicorn/prefer-negative-index': 'error',
	'unicorn/prefer-string-trim-start-end': 'error',
	'unicorn/prefer-modern-dom-apis': 'error',
	'unicorn/prefer-string-replace-all': 'error',
	'unicorn/prefer-number-properties': 'error',
	'unicorn/no-null': 'error',
	'unicorn/prefer-optional-catch-binding': 'error',
	'unicorn/no-object-as-default-parameter': 'error',
	'unicorn/explicit-length-check': 'error',
	'unicorn/prefer-math-trunc': 'error',
	'unicorn/prefer-ternary': 'error',
	'unicorn/numeric-separators-style': 'error',
	'unicorn/catch-error-name': 'error',
	'unicorn/no-lonely-if': 'error',
	'unicorn/prefer-date-now': 'error',
	'unicorn/prefer-array-some': 'error',
	'unicorn/prefer-default-parameters': 'error',
	'unicorn/no-new-array': 'error',
	'unicorn/prefer-array-index-of': 'error',
	'unicorn/prefer-regexp-test': 'error',
	'unicorn/prefer-single-call': 'error',
	'unicorn/no-this-assignment': 'error',
	'unicorn/no-static-only-class': 'error',
	'unicorn/prefer-array-flat': 'error',
	'unicorn/prefer-switch': 'error',
	'unicorn/prefer-node-protocol': 'error',
	'unicorn/prefer-module': 'error',
	'unicorn/no-document-cookie': 'error',
	'unicorn/require-array-join-separator': 'error',
	'unicorn/require-number-to-fixed-digits-argument': 'error',
	'unicorn/no-array-method-this-argument': 'error',
	'unicorn/prefer-prototype-methods': 'error',
	'unicorn/no-useless-length-check': 'error',
	'unicorn/no-useless-spread': 'error',
	'unicorn/no-useless-fallback-in-spread': 'error',
	'unicorn/no-invalid-remove-event-listener': 'error',
	'unicorn/no-empty-file': 'error',
	'unicorn/prefer-code-point': 'error',
	'unicorn/no-await-expression-member': 'error',
	'unicorn/no-thenable': 'error',
	'unicorn/no-useless-promise-resolve-reject': 'error',
	'unicorn/relative-url-style': 'error',
	'unicorn/text-encoding-identifier-case': 'error',
	'unicorn/no-useless-switch-case': 'error',
	'unicorn/prefer-modern-math-apis': 'error',
	'unicorn/no-unreadable-iife': 'error',
	'unicorn/prefer-native-coercion-functions': 'error',
	'unicorn/prefer-top-level-await': 'error',
	'unicorn/prefer-logical-operator-over-ternary': 'error',
	'unicorn/prefer-event-target': 'error',
	'unicorn/no-unnecessary-await': 'error',
	'unicorn/switch-case-braces': 'error',
	'unicorn/no-typeof-undefined': 'error',
	'unicorn/prefer-set-size': 'error',
	'unicorn/no-negated-condition': 'error',
	'unicorn/prefer-at': 'error',
	'unicorn/prefer-blob-reading-methods': 'error',
	'unicorn/no-unnecessary-polyfills': 'error',
	'unicorn/no-single-promise-in-promise-methods': 'error',
	'unicorn/no-await-in-promise-methods': 'error',
	'unicorn/no-anonymous-default-export': 'error',
	'unicorn/consistent-empty-array-spread': 'error',
	'unicorn/prefer-string-raw': 'error',
	'unicorn/no-invalid-fetch-options': 'error',
	'unicorn/no-magic-array-flat-depth': 'error',
	'unicorn/prefer-structured-clone': 'error',
	'unicorn/prefer-array-find': 'error',
	'unicorn/no-negation-in-equality-check': 'error',
	'unicorn/prefer-global-this': 'error',
	'unicorn/prefer-math-min-max': 'error',
	'unicorn/consistent-existence-index-check': 'error',
	'unicorn/filename-case': [
		'error',
		{
			cases: {
				kebabCase: true,
				camelCase: true,
				pascalCase: true
			}
		}
	],
	'unicorn/prefer-object-from-entries': [
		'error',
		{
			functions: [
				'fromPairs',
				'R.fromPairs'
			]
		}
	],
	'unicorn/prefer-export-from': [
		'error',
		{
			checkUsedVariables: false
		}
	],

	// array-func
	'array-func/from-map': 'error',
	'array-func/prefer-array-from': 'error',
	'array-func/avoid-reverse': 'error',

	// eslint-comments
	'@eslint-community/eslint-comments/disable-enable-pair': [
		'error',
		{
			allowWholeFile: true
		}
	],
	'@eslint-community/eslint-comments/no-use': [
		'error',
		{
			allow: [
				'eslint-disable',
				'eslint-disable-next-line',
				'eslint-enable',
				'eslint-env',
				'global'
			]
		}
	],

	// no-use-extend-native
	'no-use-extend-native/no-use-extend-native': 'error',

	// regexp
	'regexp/no-octal': 'error',
	'regexp/prefer-quantifier': 'error',
	'regexp/prefer-regexp-exec': 'error',
	'regexp/prefer-regexp-test': 'error',
	'regexp/prefer-escape-replacement-dollar-char': 'error',
	'regexp/prefer-named-backreference': 'error',
	'regexp/no-standalone-backslash': 'error',
	'regexp/sort-alternatives': 'error',
	'regexp/prefer-lookaround': 'error',
	'regexp/prefer-named-capture-group': 'error',
	'regexp/require-unicode-regexp': 'error',
	'regexp/no-control-character': 'error',
	'regexp/prefer-named-replacement': 'error',
	'regexp/prefer-result-array-groups': 'error',
	'regexp/grapheme-string-literal': 'error',
	'regexp/require-unicode-sets-regexp': 'error',
	'regexp/letter-case': [
		'error',
		{
			caseInsensitive: 'lowercase',
			unicodeEscape: 'uppercase',
			hexadecimalEscape: 'uppercase',
			controlEscape: 'uppercase'
		}
	],
	'regexp/hexadecimal-escape': [
		'error',
		'never'
	],
	'regexp/unicode-escape': [
		'error',
		'unicodeEscape'
	],
	'regexp/unicode-property': [
		'error',
		{
			generalCategory: 'never',
			key: 'long',
			property: 'long'
		}
	],

	// no-unsanitized (DOM XSS sinks)
	'no-unsanitized/method': 'error',
	'no-unsanitized/property': 'error',

	// unused-imports
	'unused-imports/no-unused-imports': 'error',
	'unused-imports/no-unused-vars': [
		'error',
		{
			vars: 'all',
			args: 'after-used',
			caughtErrors: 'all',
			varsIgnorePattern: '^ignore$',
			argsIgnorePattern: '^ignore$'
		}
	],

	// simple-import-sort
	'simple-import-sort/imports': 'error',
	'simple-import-sort/exports': 'error',

	// perfectionist (sorting)
	'perfectionist/sort-array-includes': 'error',
	'perfectionist/sort-enums': 'error',
	'perfectionist/sort-interfaces': 'error',
	'perfectionist/sort-jsx-props': 'error',
	'perfectionist/sort-maps': 'error',
	'perfectionist/sort-object-types': 'error',
	'perfectionist/sort-objects': 'error',
	'perfectionist/sort-switch-case': 'error',
	'perfectionist/sort-sets': 'error',
	'perfectionist/sort-decorators': 'error',
	'perfectionist/sort-heritage-clauses': 'error',
	'perfectionist/sort-modules': 'error',

	// @html-eslint (HTML in template literals)
	'@html-eslint/require-doctype': 'error',
	'@html-eslint/no-duplicate-id': 'error',
	'@html-eslint/no-inline-styles': 'error',
	'@html-eslint/require-li-container': 'error',
	'@html-eslint/no-obsolete-tags': 'error',
	'@html-eslint/require-lang': 'error',
	'@html-eslint/require-title': 'error',
	'@html-eslint/no-multiple-h1': 'error',
	'@html-eslint/require-meta-description': 'error',
	'@html-eslint/require-img-alt': 'error',
	'@html-eslint/no-skip-heading-levels': 'error',
	'@html-eslint/require-frame-title': 'error',
	'@html-eslint/no-non-scalable-viewport': 'error',
	'@html-eslint/no-positive-tabindex': 'error',
	'@html-eslint/require-meta-viewport': 'error',
	'@html-eslint/no-duplicate-attrs': 'error',
	'@html-eslint/no-target-blank': 'error',
	'@html-eslint/require-button-type': 'error',
	'@html-eslint/no-abstract-roles': 'error',
	'@html-eslint/no-aria-hidden-body': 'error',
	'@html-eslint/no-accesskey-attrs': 'error',
	'@html-eslint/prefer-https': 'error',
	'@html-eslint/require-input-label': 'error',
	'@html-eslint/require-form-method': 'error',
	'@html-eslint/no-heading-inside-button': 'error',
	'@html-eslint/no-invalid-role': 'error',
	'@html-eslint/no-nested-interactive': 'error',
	'@html-eslint/require-explicit-size': 'error',
	'@html-eslint/no-duplicate-class': 'error',
	'@html-eslint/no-aria-hidden-on-focusable': 'error',
	'@html-eslint/no-empty-headings': 'error',
	'@html-eslint/no-invalid-entity': 'error',
	'@html-eslint/no-duplicate-in-head': 'error',
	'@html-eslint/sort-attrs': [
		'error',
		{
			priority: []
		}
	],
};

/** hardcore rules that need type information: TS files only. */
export const hardcoreTypedRules = {
	// typescript-eslint
	'@typescript-eslint/return-await': [
		'error',
		'always'
	],
	'@typescript-eslint/promise-function-async': 'error',
	'@typescript-eslint/require-array-sort-compare': 'error',
	'@typescript-eslint/no-unnecessary-boolean-literal-compare': [
		'error',
		{
			allowComparingNullableBooleansToTrue: false
		}
	],
	'@typescript-eslint/no-meaningless-void-operator': [
		'error',
		{
			checkNever: true
		}
	],
	'@typescript-eslint/switch-exhaustiveness-check': [
		'error',
		{
			requireDefaultForNonUnion: true
		}
	],
	'@typescript-eslint/consistent-type-exports': 'error',
	'@typescript-eslint/no-unnecessary-qualifier': 'error',
	'@typescript-eslint/prefer-readonly': 'error',
	'@typescript-eslint/strict-boolean-expressions': 'error',

	// functional
	'functional/prefer-property-signatures': 'error',
	'functional/prefer-tacit': 'error',
	'functional/readonly-type': 'error',
	'functional/functional-parameters': [
		'error',
		{
			enforceParameterCount: false
		}
	],

	// sonarjs (bugs, code smells, security hotspots)
	'sonarjs/sql-queries': 'error',
	'sonarjs/no-small-switch': 'error',
	'sonarjs/prefer-immediate-return': 'error',
	'sonarjs/no-collection-size-mischeck': 'error',
	'sonarjs/no-ignored-return': 'error',
	'sonarjs/anchor-precedence': 'error',
	'sonarjs/arguments-order': 'error',
	'sonarjs/concise-regex': 'error',
	'sonarjs/disabled-auto-escaping': 'error',
	'sonarjs/disabled-resource-integrity': 'error',
	'sonarjs/empty-string-repetition': 'error',
	'sonarjs/function-return-type': 'error',
	'sonarjs/no-alphabetical-sort': 'error',
	'sonarjs/no-array-delete': 'error',
	'sonarjs/no-empty-after-reluctant': 'error',
	'sonarjs/no-in-misuse': 'error',
	'sonarjs/no-try-promise': 'error',
	'sonarjs/no-undefined-argument': 'error',
	'sonarjs/no-useless-intersection': 'error',
	'sonarjs/post-message': 'error',
	'sonarjs/strings-comparison': 'error',
	'sonarjs/unused-named-groups': 'error',
	'sonarjs/no-async-constructor': 'error',
};

/** hardcore's Node rules beyond the `node` preset. */
export const hardcoreNodeRules = {
	'n/exports-style': 'error',
	'n/prefer-global/buffer': 'error',
	'n/prefer-global/console': 'error',
	'n/prefer-global/process': 'error',
	'n/prefer-global/text-decoder': 'error',
	'n/prefer-global/text-encoder': 'error',
	'n/prefer-global/url-search-params': 'error',
	'n/prefer-global/url': 'error',
	'n/prefer-promises/dns': 'error',
	'n/prefer-promises/fs': 'error',
	'n/callback-return': 'error',
	'n/no-mixed-requires': 'error',
	'n/no-process-env': 'error',
	'n/no-sync': 'error',
	'n/no-extraneous-import': 'error',
	'n/no-extraneous-require': 'error',
	'n/no-unpublished-bin': 'error',
	'n/no-unpublished-import': 'error',
	'n/no-unpublished-require': 'error',
};
