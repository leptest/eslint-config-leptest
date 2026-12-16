/**
 * Every rule leptest 8.4.0 had on is on in v9 (base + react + node + style), under its
 * current name, or is listed below with the reason it is not. This is the guard against
 * the silent losses of the 9.0.0 port, which dropped 27 rules and 55 formatting rules
 * without anyone deciding to.
 *
 * test/reference/leptest-8.4.0-js.json is `eslint --print-config` of 8.4.0 for a .js file.
 * test/reference/react-rule-map.csv maps each eslint-plugin-react rule to @eslint-react.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { it } from 'node:test';

import leptest from '../index.js';
import { resolvedRulesByFile } from './helpers.js';

const REFERENCE = path.join(import.meta.dirname, 'reference');

// Renamed or replaced, with the v9 rule that does the job.
const RENAMED = {
	'@typescript-eslint/ban-types': '@typescript-eslint/no-unsafe-function-type',
	'@typescript-eslint/no-empty-interface': '@typescript-eslint/no-empty-object-type',
	'@typescript-eslint/no-loss-of-precision': 'no-loss-of-precision',
	'@typescript-eslint/no-var-requires': '@typescript-eslint/no-require-imports',
	'array-bracket-spacing': '@stylistic/list-style',
	'object-curly-newline': '@stylistic/list-style',
	'object-curly-spacing': '@stylistic/list-style',
	'object-property-newline': '@stylistic/list-style',
	'function-call-argument-newline': '@stylistic/list-style',
	'function-paren-newline': '@stylistic/list-style',
	'func-call-spacing': '@stylistic/function-call-spacing',
	'no-spaced-func': '@stylistic/function-call-spacing',
	'no-buffer-constructor': 'n/no-deprecated-api',
	'no-new-object': 'no-object-constructor',
	'no-new-symbol': 'no-new-native-nonconstructor',
	'no-return-await': '@typescript-eslint/return-await',
	'no-empty-character-class': 'regexp/no-empty-character-class',
	'no-invalid-regexp': 'regexp/no-invalid-regexp',
	'no-useless-backreference': 'regexp/no-useless-backreference',
	'react/jsx-indent': '@stylistic/indent',
	'react/jsx-indent-props': '@stylistic/indent',
	'react/jsx-props-no-multi-spaces': '@stylistic/no-multi-spaces',
	'react/self-closing-comp': '@stylistic/jsx-self-closing-comp',
	'react/jsx-boolean-value': '@stylistic/jsx-shorthand-boolean',
	'react/jsx-fragments': '@stylistic/jsx-shorthand-fragment',
};

// Deliberately not carried over.
const NOT_CARRIED = {
	'class-methods-use-this': 'held off for the phase 5 review',
	'func-names': 'held off for the phase 5 review',
	'no-continue': 'held off for the phase 5 review',
	'no-underscore-dangle': 'held off for the phase 5 review',
	strict: 'held off for the phase 5 review (ES modules are strict already)',
	'vars-on-top': 'held off for the phase 5 review (no-var bans var outright)',
	'import/prefer-default-export': 'held off for the phase 5 review',
	'react/jsx-props-no-spreading': 'held off for the phase 5 review',
	'linebreak-style': 'git owns line endings (.gitattributes eol=lf)',
	'lines-around-directive': 'deprecated without a successor; directives only matter in scripts',
	'react/no-unescaped-entities': 'TypeScript rejects > and } in JSX text; only quote characters remain, which render fine',
	'import/extensions': "airbnb's 'never' breaks native Node ESM imports; TypeScript checks extensions itself",
};

const reactMap = () => {
	const [header, ...rows] = readFileSync(path.join(REFERENCE, 'react-rule-map.csv'), 'utf8').trim().split('\n');
	const columns = header.split(',');
	const parse = (line) => {
		const cells = [];
		let cell = '';
		let quoted = false;
		for (const char of line) {
			if (char === '"') {
				quoted = !quoted;
			}
			else if (char === ',' && !quoted) {
				cells.push(cell);
				cell = '';
			}
			else {
				cell += char;
			}
		}
		cells.push(cell);
		return Object.fromEntries(columns.map((column, index) => [column, cells[index] ?? '']));
	};
	return rows.map(parse);
};

it('every 8.4.0 rule is on in v9, renamed, or deliberately not carried', async() => {
	const v8 = JSON.parse(readFileSync(path.join(REFERENCE, 'leptest-8.4.0-js.json'), 'utf8')).rules;
	const enabled = Object.keys(v8).filter((rule) => {
		const value = Array.isArray(v8[rule]) ? v8[rule][0] : v8[rule];
		return value !== 'off' && value !== 0;
	});

	const configs = [...leptest.base, ...leptest.react, ...leptest.node, ...leptest.style];
	const byFile = await resolvedRulesByFile(configs, ['file.js', 'file.jsx', 'file.ts', 'file.tsx']);
	const v9 = new Set(Object.values(byFile).flatMap((rules) => Object.keys(rules)));

	const react = new Map(reactMap().map((row) => [row.rule, row]));

	const unaccounted = enabled.filter((rule) => {
		if (NOT_CARRIED[rule]) {
			return false;
		}
		if (RENAMED[rule]) {
			return !v9.has(RENAMED[rule]);
		}
		const row = react.get(rule);
		if (row) {
			// obsolete under TypeScript / React 19, no counterpart, or decided off: recorded in the map
			if (['obsolete', 'none', 'decided-off'].includes(row.coverage)) {
				return false;
			}
			const successors = `${row.eslint_react_5_30_9} ${row.other_replacement}`.split(/\s+/).filter((name) => name.startsWith('@'));
			return !successors.some((name) => v9.has(name));
		}
		const candidates = [rule, `@stylistic/${rule}`, `@typescript-eslint/${rule}`, `n/${rule}`, rule.replace(/^import\//, 'import-x/')];
		return !candidates.some((name) => v9.has(name));
	});

	assert.deepEqual(unaccounted, []);
});
