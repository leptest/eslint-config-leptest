import leptest from './index.js';

export default [
	{
		ignores: ['node_modules/**', 'examples/**', 'test/fixtures/**', 'test/snapshots/**'],
	},
	...leptest.base,
	...leptest.node,
	...leptest.style,
	{
		languageOptions: {
			parserOptions: {
				tsconfigRootDir: import.meta.dirname,
			},
		},
	},
	{
		files: ['show-config.js', 'test/**'],
		rules: {
			'no-console': 'off',
		},
	},
];
