/**
 * The presets themselves: what each resolves to, that the restored 8.4.0 rules are on,
 * that no preset leaks outside its files, and that nothing deprecated is enabled.
 *
 * The resolved-config snapshots in test/snapshots are the regression guard: any change to
 * a preset's effective rules shows up as a snapshot diff. Regenerate with `npm run test:update`
 * and review the diff.
 */
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

import leptest from '../index.js';
import {
	eslintFor,
	resolvedRules,
	resolvedRulesByFile,
	ruleDefinitions,
} from './helpers.js';

const SNAPSHOTS = path.join(import.meta.dirname, 'snapshots');
const UPDATE = process.env.UPDATE_SNAPSHOTS === '1';

const COMBOS = {
	base: [...leptest.base],
	react: [...leptest.base, ...leptest.react],
	next: [...leptest.base, ...leptest.react, ...leptest.next],
	node: [...leptest.base, ...leptest.node],
	test: [...leptest.base, ...leptest.test],
	strict: [...leptest.base, ...leptest.strict],
	style: [...leptest.base, ...leptest.react, ...leptest.style],
	prettier: [...leptest.base, ...leptest.react, ...leptest.prettier],
	'node-strict-prettier': [...leptest.base, ...leptest.node, ...leptest.test, ...leptest.strict, ...leptest.strictNode, ...leptest.prettier],
};

const FILES = ['file.js', 'file.cjs', 'file.jsx', 'file.ts', 'file.tsx', 'file.test.ts'];

describe('resolved-config snapshots', () => {
	for (const [combo, configs] of Object.entries(COMBOS)) {
		it(combo, async() => {
			const actual = await resolvedRulesByFile(configs, FILES);
			const snapshot = path.join(SNAPSHOTS, `${combo}.json`);
			if (UPDATE || !existsSync(snapshot)) {
				mkdirSync(SNAPSHOTS, { recursive: true });
				writeFileSync(snapshot, `${JSON.stringify(actual, null, '\t')}\n`);
			}
			// Through JSON, as stored: option values such as Infinity become null.
			assert.deepEqual(JSON.parse(JSON.stringify(actual)), JSON.parse(readFileSync(snapshot, 'utf8')));
		});
	}
});

describe('restored from 8.4.0', () => {
	const restored = [
		'dot-notation',
		'no-await-in-loop',
		'no-inner-declarations',
		'no-promise-executor-return',
		'no-unreachable-loop',
		'unicode-bom',
		'import-x/no-extraneous-dependencies',
		'import-x/no-dynamic-require',
		'import-x/no-import-module-exports',
		'import-x/no-relative-packages',
		'no-var',
		'prefer-const',
		'prefer-rest-params',
		'prefer-spread',
	];

	it('base turns the lost rules back on for JS files', async() => {
		const rules = await resolvedRules(COMBOS.base, 'file.js');
		assert.deepEqual(restored.filter((rule) => !rules[rule]), []);
	});

	it('base uses the type-aware successors on TS files', async() => {
		const rules = await resolvedRules(COMBOS.base, 'file.ts');
		for (const rule of ['@typescript-eslint/dot-notation', '@typescript-eslint/return-await', 'no-await-in-loop']) {
			assert.ok(rules[rule], rule);
		}
		assert.equal(rules['dot-notation'], undefined);
	});

	it('base allows numbers in template literals, and nothing else strict bans', async() => {
		const rules = await resolvedRules(COMBOS.base, 'file.ts');
		const [severity, options] = rules['@typescript-eslint/restrict-template-expressions'];
		assert.equal(severity, 'error');
		assert.equal(options.allowNumber, true);
		for (const kind of ['allowAny', 'allowBoolean', 'allowNullish', 'allowRegExp', 'allowNever']) {
			assert.notEqual(options[kind], true, kind);
		}
	});

	it('base restores the stronger 8.4.0 options', async() => {
		const rules = await resolvedRules(COMBOS.base, 'file.js');
		assert.deepEqual(rules['array-callback-return'], ['error', { allowImplicit: false, checkForEach: false, allowVoid: false }]);
		assert.deepEqual(rules['no-cond-assign'], ['error', 'always']);
		assert.equal(rules['no-unsafe-optional-chaining'][1].disallowArithmeticOperators, true);
		assert.equal(rules['use-isnan'][1].enforceForIndexOf, true);
		assert.equal(rules['valid-typeof'][1].requireStringLiterals, true);
		assert.equal(rules['import-x/no-unresolved'][1].commonjs, true);
	});

	it('react restores the jsx-a11y rules and options', async() => {
		const rules = await resolvedRules(COMBOS.react, 'file.tsx');
		assert.ok(rules['jsx-a11y/control-has-associated-label']);
		assert.ok(rules['jsx-a11y/lang']);
		assert.equal(rules['jsx-a11y/label-has-associated-control'][1].assert, 'both');
		assert.deepEqual(rules['jsx-a11y/anchor-is-valid'][1].components, ['Link']);
		assert.ok(rules['@eslint-react/dom-no-dangerously-set-innerhtml']);
		assert.ok(rules['@eslint-react/jsx-no-namespace']);
		assert.ok(rules['@eslint-react/no-class-component']);
	});

	it('node leaves ReDoS to the regexp analysers, not safe-regex', async() => {
		const rules = await resolvedRules(COMBOS.node, 'file.ts');
		assert.equal([rules['security/detect-unsafe-regex'] ?? 'off'].flat()[0], 'off');
		assert.equal([rules['regexp/no-super-linear-backtracking']].flat()[0], 'error');
	});

	it('node restores global-require through n', async() => {
		const rules = await resolvedRules(COMBOS.node, 'file.js');
		assert.ok(rules['n/global-require']);
	});

	// Reviewed in phase 5: strict came back (base), class-methods-use-this went to the strict
	// tier as its typescript-eslint twin; these stay off.
	it('the rules kept off after review stay off', async() => {
		const rules = await resolvedRules([...COMBOS.style], 'file.jsx');
		const held = [
			'class-methods-use-this',
			'func-names',
			'no-continue',
			'no-underscore-dangle',
			'vars-on-top',
			'import-x/prefer-default-export',
		];
		assert.deepEqual(held.filter((rule) => rules[rule]), []);
	});
});

describe('layers stay in their lane', () => {
	const prefixes = (rules) => new Set(Object.keys(rules).map((rule) => (rule.includes('/') ? rule.split('/')[0] : 'core')));

	it('base alone has no React, Node, test or formatting rules', async() => {
		for (const [file, rules] of Object.entries(await resolvedRulesByFile(COMBOS.base, FILES))) {
			const found = prefixes(rules);
			for (const prefix of ['@eslint-react', 'react-hooks', 'jsx-a11y', 'n', 'security', 'vitest', '@stylistic', '@next']) {
				assert.ok(!found.has(prefix), `${prefix} in base for ${file}`);
			}
		}
	});

	it('react reaches only JSX files', async() => {
		const byFile = await resolvedRulesByFile(COMBOS.react, ['file.js', 'file.ts', 'file.test.ts']);
		for (const [file, rules] of Object.entries(byFile)) {
			const found = prefixes(rules);
			assert.ok(!found.has('@eslint-react') && !found.has('jsx-a11y') && !found.has('react-hooks'), file);
		}
	});

	it('test reaches only test files', async() => {
		assert.ok(!prefixes(await resolvedRules(COMBOS.test, 'file.ts')).has('vitest'));
		assert.ok(prefixes(await resolvedRules(COMBOS.test, 'file.test.ts')).has('vitest'));
	});

	it('prettier switches off every rule Prettier owns', async() => {
		const rules = await resolvedRules(COMBOS.prettier, 'file.tsx');
		for (const rule of ['@stylistic/indent', '@stylistic/quotes', '@stylistic/semi', '@stylistic/max-len', '@stylistic/list-style']) {
			assert.equal(rules[rule], undefined, rule);
		}
		assert.deepEqual(rules.curly, ['error', 'all']);
		assert.ok(rules['@stylistic/jsx-self-closing-comp']);
	});

	it('no file has the Windows line-ending rule', async() => {
		for (const [file, rules] of Object.entries(await resolvedRulesByFile(COMBOS.style, FILES))) {
			assert.equal(rules['@stylistic/linebreak-style'], undefined, file);
		}
	});

	it('react does not report each hooks finding twice', async() => {
		const rules = await resolvedRules(COMBOS.react, 'file.tsx');
		assert.ok(rules['react-hooks/rules-of-hooks']);
		assert.equal(rules['@eslint-react/rules-of-hooks'], undefined);
		assert.equal(rules['@eslint-react/exhaustive-deps'], undefined);
	});
});

describe('no deprecated rules', () => {
	for (const [combo, configs] of Object.entries(COMBOS)) {
		it(combo, async() => {
			const definitions = ruleDefinitions(configs);
			const deprecated = new Set();
			for (const rules of Object.values(await resolvedRulesByFile(configs, FILES))) {
				for (const rule of Object.keys(rules)) {
					if (definitions.get(rule)?.meta?.deprecated) {
						deprecated.add(rule);
					}
				}
			}
			assert.deepEqual([...deprecated], []);
		});
	}
});

describe('test globals', () => {
	it('the node preset never sets sourceType (eslint-plugin-n derives it from process.cwd())', () => {
		assert.deepEqual(leptest.node.filter((config) => config.languageOptions?.sourceType), []);
	});

	it('a CommonJS test file may import vitest\'s own `it`: no-redeclare skips built-in globals', async() => {
		const rules = await resolvedRules(COMBOS.test, 'file.test.ts');
		assert.deepEqual(rules['@typescript-eslint/no-redeclare'], ['error', { builtinGlobals: false }]);
	});

	it('test files may label expectations and take titles from table cases', async() => {
		const rules = await resolvedRules(COMBOS.test, 'file.test.ts');
		assert.equal(rules['vitest/valid-expect'][1].maxArgs, 2);
		assert.equal(rules['vitest/valid-title'][1].allowArguments, true);
	});

	it('test files may use async mocks, no-op stubs and sequential awaits; source files may not', async() => {
		const relaxed = ['@typescript-eslint/require-await', '@typescript-eslint/no-empty-function', 'no-await-in-loop'];
		const severity = (entry) => [entry ?? 'off'].flat()[0];
		const combos = [COMBOS.test, COMBOS['node-strict-prettier']];
		const resolved = await Promise.all(combos.map(async(combo) => [
			await resolvedRules(combo, 'file.test.ts'),
			await resolvedRules(combo, 'file.ts'),
		]));
		for (const [inTest, inSource] of resolved) {
			for (const rule of relaxed) {
				assert.equal(severity(inTest[rule]), 'off', `${rule} in a test file`);
				assert.equal(severity(inSource[rule]), 'error', `${rule} in a source file`);
			}
		}
	});
});

describe('strict', () => {
	const STRICT = COMBOS['node-strict-prettier'];
	const METRICS = ['complexity', 'import-x/max-dependencies', 'max-depth', 'max-lines', 'max-statements', 'sonarjs/cognitive-complexity'];
	const level = (value) => (Array.isArray(value) ? value[0] : value);

	it('lints JS, TS and a test file without crashing', async() => {
		const results = await eslintFor(STRICT).lintFiles(['strict']);
		assert.equal(results.length, 4);
		for (const result of results) {
			assert.deepEqual(result.messages.filter((m) => m.fatal || !m.ruleId), [], result.filePath);
		}
	});

	it('only the size and complexity metrics warn', async() => {
		for (const [file, rules] of Object.entries(await resolvedRulesByFile(STRICT, FILES))) {
			const warns = Object.entries(rules).filter(([, value]) => [1, 'warn'].includes(level(value))).map(([rule]) => rule);
			const expected = file === 'file.test.ts' ? METRICS.filter((rule) => !rule.startsWith('max-l') && rule !== 'max-statements') : METRICS;
			assert.deepEqual(warns.toSorted(), expected.toSorted(), file);
		}
	});

	it('keeps type-aware rules off JS files', async() => {
		const definitions = ruleDefinitions(STRICT);
		const rules = await resolvedRules(STRICT, 'file.js');
		// naming-convention needs types only for its `types` option, which leptest does not use.
		const typed = Object.keys(rules).filter((rule) => rule !== '@typescript-eslint/naming-convention' && definitions.get(rule)?.meta?.docs?.requiresTypeChecking);
		assert.deepEqual(typed, []);
	});

	it('applies the recorded decisions', async() => {
		const rules = await resolvedRules(STRICT, 'file.ts');
		for (const rule of ['functional/no-loop-statements', 'functional/functional-parameters', 'functional/prefer-tacit', 'import-x/order', '@typescript-eslint/no-unused-vars']) {
			assert.equal(rules[rule], undefined, rule);
		}
		for (const rule of ['functional/no-mixed-types', 'functional/readonly-type', 'regexp/no-super-linear-move', '@eslint-community/eslint-comments/require-description', 'unused-imports/no-unused-vars', 'simple-import-sort/imports']) {
			assert.equal(level(rules[rule]), 'error', rule);
		}
		assert.ok(rules['no-restricted-syntax'].some((entry) => entry.selector === 'TSEnumDeclaration'));
		assert.ok(rules['no-restricted-syntax'].some((entry) => entry.selector === 'ForInStatement'));
		assert.deepEqual(rules['@typescript-eslint/no-use-before-define'][1], { functions: false, classes: false, variables: true });
	});

	it('relaxes the URL and promise rules in tests', async() => {
		const rules = await resolvedRules(STRICT, 'file.test.ts');
		for (const rule of ['promise/avoid-new', '@microsoft/sdl/no-insecure-url', 'sonarjs/no-clear-text-protocols']) {
			assert.equal(rules[rule], undefined, rule);
		}
	});
});

describe('the default export', () => {
	it('is a complete config that lints .js, .jsx, .ts and .tsx', async() => {
		const byFile = await resolvedRulesByFile([...leptest], ['file.js', 'file.jsx', 'file.ts', 'file.tsx']);
		for (const [file, rules] of Object.entries(byFile)) {
			assert.ok(rules && Object.keys(rules).length > 200, file);
		}
	});

	it('exposes every preset', () => {
		for (const preset of ['base', 'react', 'next', 'node', 'test', 'strict', 'strictNode', 'style', 'prettier', 'recommended']) {
			assert.ok(Array.isArray(leptest[preset]), preset);
		}
	});

	it('lints a .jsx file with no extra files glob (the v9.0.0 defect)', async() => {
		const results = await eslintFor([...leptest]).lintText('export const A = () => <div />;\n', { filePath: path.join(import.meta.dirname, 'fixtures', 'x.jsx') });
		assert.equal(results[0].messages.filter((m) => m.fatal).length, 0);
		assert.notEqual(results[0].messages.length === 1 && results[0].messages[0].message.includes('ignored'), true);
	});
});
