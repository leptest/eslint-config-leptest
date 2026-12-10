module.exports = {
	parser: '@typescript-eslint/parser',
	plugins: ['@typescript-eslint', 'compat'],
	extends: [
		'airbnb',
		'airbnb/hooks',
		'eslint:recommended',
		'plugin:@typescript-eslint/strict',
		'plugin:@typescript-eslint/stylistic',
		'standard',
		'plugin:compat/recommended'
	],
	root: true,
	env: {
		browser: true
	},
	settings: {
		react: {
			version: '18'
		}
	},
	globals: {},
	rules: {
		semi: [2, 'always'],
		'no-extra-semi': 2,
		'no-tabs': 0,
		'react/jsx-indent': [2, 'tab'],
		'react/jsx-indent-props': [2, 'tab'],
		indent: [2, 'tab',
			{
				SwitchCase: 1
			}
		],
		'brace-style': [
			2,
			'stroustrup',
			{
				allowSingleLine: false
			}
		],
		'react/jsx-filename-extension': [1, { allow: 'as-needed' }],
		'react/prop-types': 0,
		'jsx-a11y/label-has-associated-control': 2,
		'react/jsx-one-expression-per-line': 0,
		'no-console': 2,
		'max-len': [2, {
			code: 120,
			ignoreTrailingComments: true,
			ignoreComments: true,
			ignoreUrls: true,
			ignoreStrings: true,
			tabWidth: 1
		}],
		// Line endings are left to git (.gitattributes) and the editor (.editorconfig):
		// 'windows' gave false errors on every LF checkout, and 'unix' would do the
		// same on a Windows checkout with core.autocrlf=true.
		'linebreak-style': 0,
		'react/function-component-definition': [
			2,
			{
				namedComponents: 'arrow-function',
				unnamedComponents: 'arrow-function'
			}
		],
		'react/jsx-no-useless-fragment': 2,
		'no-plusplus': ['error', { allowForLoopAfterthoughts: true }],
		'comma-dangle': [2, 'only-multiline'],
		'space-before-function-paren': [2, 'never'],
		'multiline-ternary': [2, 'never']
	}
};
