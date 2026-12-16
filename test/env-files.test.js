/**
 * n/no-process-env and n/no-sync are on for server code and off for the config module,
 * tests, scripts and tool configs; the exemptions survive `scope`.
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ESLint } from 'eslint';

import leptest from '../index.js';

const ruleFor = async(config, file, rule) => {
	const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: config });
	const resolved = await eslint.calculateConfigForFile(file);
	const setting = resolved?.rules?.[rule];
	return Array.isArray(setting) ? setting[0] : setting;
};

const ON = 2;
const OFF = 0;

const cases = [
	['src/server.ts', ON],
	['src/config.ts', OFF],
	['src/env.ts', OFF],
	['src/config/database.ts', OFF],
	['src/server.test.ts', OFF],
	['scripts/seed.ts', OFF],
	['vitest.config.ts', OFF],
];

describe('config-module rules', () => {
	for (const [label, config] of [
		['node', [...leptest.base, ...leptest.node]],
		['scope(node)', [...leptest.base, ...leptest.scope(leptest.node, ['**/*.ts'])]],
	]) {
		for (const [file, expected] of cases) {
			it(`${label}: n/no-process-env is ${expected === ON ? 'on' : 'off'} for ${file}`, async() => {
				assert.equal(await ruleFor(config, file, 'n/no-process-env') ?? OFF, expected);
			});
			it(`${label}: n/no-sync is ${expected === ON ? 'on' : 'off'} for ${file}`, async() => {
				assert.equal(await ruleFor(config, file, 'n/no-sync') ?? OFF, expected);
			});
		}
	}

	it('next: n/no-process-env is on for app code and off for lib/env.ts', async() => {
		const config = [...leptest.base, ...leptest.react, ...leptest.next];
		assert.equal(await ruleFor(config, 'app/page.tsx', 'n/no-process-env'), ON);
		assert.equal(await ruleFor(config, 'lib/env.ts', 'n/no-process-env') ?? OFF, OFF);
	});

	it('base: strict-boolean-expressions is on for TS files', async() => {
		assert.equal(await ruleFor(leptest.base, 'src/a.ts', '@typescript-eslint/strict-boolean-expressions'), ON);
	});
});
