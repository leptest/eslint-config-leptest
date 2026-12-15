import path from 'node:path';

import { ESLint } from 'eslint';
import { builtinRules } from 'eslint/use-at-your-own-risk';

export const FIXTURES = path.join(import.meta.dirname, 'fixtures');

/** An ESLint instance that uses exactly `configs`, rooted at the fixtures folder. */
export const eslintFor = (configs) => new ESLint({
	cwd: FIXTURES,
	overrideConfigFile: true,
	overrideConfig: [
		...configs,
		{
			languageOptions: {
				parserOptions: { tsconfigRootDir: FIXTURES },
			},
		},
	],
});

const SEVERITY = { 0: 'off', 1: 'warn', 2: 'error' };

const normalize = (value) => {
	const [severity, ...options] = Array.isArray(value) ? value : [value];
	const level = SEVERITY[severity] ?? severity;
	return options.length > 0 ? [level, ...options] : level;
};

/** Enabled rules for `file` (relative to the fixtures folder), sorted, severities as words. */
export const resolvedRules = async(configs, file) => {
	const config = await eslintFor(configs).calculateConfigForFile(path.join(FIXTURES, file));
	if (!config) {
		return undefined;
	}
	const rules = {};
	for (const key of Object.keys(config.rules ?? {}).sort()) {
		const value = normalize(config.rules[key]);
		const level = Array.isArray(value) ? value[0] : value;
		if (level !== 'off') {
			rules[key] = value;
		}
	}
	return rules;
};

/** `resolvedRules` for several files at once: `{ [file]: rules }`. */
export const resolvedRulesByFile = async(configs, files) => Object.fromEntries(
	await Promise.all(files.map(async(file) => [file, await resolvedRules(configs, file)])),
);

/** Every rule definition the configs can reach: ESLint core plus each registered plugin. */
export const ruleDefinitions = (configs) => {
	const definitions = new Map(builtinRules);
	for (const config of configs) {
		for (const [prefix, plugin] of Object.entries(config.plugins ?? {})) {
			for (const [id, rule] of Object.entries(plugin.rules ?? {})) {
				definitions.set(`${prefix}/${id}`, rule);
			}
		}
	}
	return definitions;
};
