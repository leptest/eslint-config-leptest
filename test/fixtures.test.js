/**
 * The fixtures under test/fixtures: every "good" file lints clean, and every rule a "bad"
 * file's line comment names ("violates: rule-a, rule-b") is reported on that line.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

import leptest from '../index.js';
import { FIXTURES, eslintFor } from './helpers.js';

const config = [...leptest.base, ...leptest.react, ...leptest.style];

// leptest 8.x rule names in the fixture comments, renamed for v9.
const RENAMED = {
	'react/no-danger': '@eslint-react/dom-no-dangerously-set-innerhtml',
	'react/no-array-index-key': '@eslint-react/no-array-index-key',
	'react/jsx-no-useless-fragment': '@eslint-react/jsx-no-useless-fragment',
	'react/jsx-no-target-blank': '@eslint-react/dom-no-unsafe-target-blank',
	'react/button-has-type': '@eslint-react/dom-no-missing-button-type',
	'react/no-direct-mutation-state': '@eslint-react/no-direct-mutation-state',
};

// Named in a fixture but deliberately not reported by v9, with the reason.
const NOT_EXPECTED = {
	'react/no-string-refs': 'TypeScript rejects string refs; @eslint-react has no rule (obsolete)',
	'react/jsx-props-no-spreading': 'held off by decision (phase 5 review)',
	'react/function-component-definition': 'no @eslint-react counterpart; the convention is dropped',
	'no-return-await': 'deprecated core rule; its successor @typescript-eslint/return-await needs types (TS only)',
};

// One fixture line, one rule, deliberately not reported, with the reason.
const LINE_EXCEPTIONS = {
	'bad/core.js:6 prefer-const': 'the line declares with var, not let: no-var reports it',
	'bad/core.js:28 no-restricted-syntax': 'the for...of ban is left out by decision',
	'bad/core.js:110 max-len': 'max-len ignores strings (ignoreStrings, as in 8.4.0)',
	'bad/react.jsx:28 jsx-a11y/no-static-element-interactions': 'the div has role="button", so it is not static',
};

const candidates = (rule) => {
	if (RENAMED[rule]) {
		return [RENAMED[rule]];
	}
	const names = [rule, `@stylistic/${rule}`, `@typescript-eslint/${rule}`];
	if (rule.startsWith('import/')) {
		names.push(rule.replace('import/', 'import-x/'));
	}
	if (rule === 'no-throw-literal') {
		names.push('@typescript-eslint/only-throw-error');
	}
	return names;
};

// A comment sits at the end of a statement or on the line above it, and a rule may report
// the start of a multi-line statement or a later part of it (exhaustive-deps flags the
// dependency array): accept a report within two lines either way.
const covers = (message, line) => Math.abs(message.line - line) <= 2;

const expectations = (file) => {
	const lines = readFileSync(path.join(FIXTURES, file), 'utf8').split('\n');
	return lines.flatMap((text, index) => {
		const match = /violates: ([^*]*)(?:\*\/|$)/.exec(text);
		if (!match) {
			return [];
		}
		return match[1].split(',').map((rule) => rule.trim().replace(/\s*\(.*$/, ''))
			.filter(Boolean)
			.map((rule) => ({ line: index + 1, rule }));
	});
};

describe('good fixtures lint clean', () => {
	for (const file of ['good/core.js', 'good/react.jsx', 'good/typescript.ts', 'good/react-ts.tsx']) {
		it(file, async() => {
			const [result] = await eslintFor(config).lintFiles([path.join(FIXTURES, file)]);
			const problems = result.messages.map((m) => `${m.line}:${m.column} ${m.ruleId} ${m.message}`);
			assert.deepEqual(problems, []);
		});
	}
});

describe('bad fixtures report every rule they name', () => {
	for (const file of ['bad/core.js', 'bad/imports.js', 'bad/react.jsx', 'bad/react-hooks.jsx', 'bad/typescript.ts']) {
		it(file, async() => {
			const [result] = await eslintFor(config).lintFiles([path.join(FIXTURES, file)]);
			const missing = expectations(file)
				.filter(({ rule }) => !NOT_EXPECTED[rule])
				.filter(({ line, rule }) => !LINE_EXCEPTIONS[`${file}:${line} ${rule}`])
				.filter(({ line, rule }) => {
					const names = candidates(rule);
					return !result.messages.some((m) => covers(m, line) && names.includes(m.ruleId));
				})
				.map(({ line, rule }) => `${line} ${rule}`);
			assert.deepEqual(missing, []);
		});
	}
});
