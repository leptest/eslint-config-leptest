/**
 * File globs and the scoping helper shared by every preset.
 *
 * Every config object a preset returns carries a `files` glob, so a preset can only
 * reach the files it was written for: the Node rules never land on browser code, and
 * the React rules never land on a server package. A consumer narrows a preset further
 * with `scope(preset, globs)`.
 */

export const JS_FILES = ['**/*.{js,mjs,cjs,jsx}'];
export const TS_FILES = ['**/*.{ts,mts,cts,tsx}'];
export const ALL_FILES = [...JS_FILES, ...TS_FILES];
export const JSX_FILES = ['**/*.{jsx,tsx}'];
export const CJS_FILES = ['**/*.cjs', '**/*.cts'];

export const TEST_FILES = [
	'**/*.{test,spec}.{js,mjs,cjs,jsx,ts,mts,cts,tsx}',
	'**/{test,tests,__tests__,__mocks__}/**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}',
];

/** Files allowed to import devDependencies (import-x/no-extraneous-dependencies). */
export const DEV_FILES = [
	...TEST_FILES,
	'**/*.config.{js,mjs,cjs,ts,mts,cts}',
	'**/.*rc.{js,mjs,cjs}',
	'**/{scripts,tools,bench,benchmarks,examples,e2e,fixtures}/**',
];

/**
 * A package's config module: the one place that reads `process.env`
 * (n/no-process-env), validates it and exports typed settings.
 */
export const CONFIG_FILES = [
	'**/{config,env}.{js,mjs,cjs,ts,mts,cts}',
	'**/{config,env}/**/*.{js,mjs,cjs,ts,mts,cts}',
];

/**
 * Files where reading `process.env` and the sync fs/child_process APIs are fine: tests,
 * tool configs, scripts, and the config modules themselves.
 */
export const ENV_FILES = [...DEV_FILES, ...CONFIG_FILES];

const isGlobalIgnore = (config) => Object.keys(config).every((key) => key === 'ignores' || key === 'name');

/**
 * Give every config object in `configs` the `files` glob `files`, replacing any it had.
 * Global-ignore objects (only `ignores`) are left as they are.
 */
export const scope = (configs, files) => configs.map((config) => (
	isGlobalIgnore(config) ? config : { ...config, files }
));

/**
 * Like `scope`, but keeps a narrower `files` an object already has (for example
 * typescript-eslint's TS-only block) and only fills in objects that have none.
 */
export const scopeDefault = (configs, files) => configs.map((config) => (
	isGlobalIgnore(config) || config.files ? config : { ...config, files }
));

/** Prefix every config object's `name` so `--inspect-config` shows which preset it came from. */
export const name = (prefix, configs) => configs.map((config, index) => ({
	...config,
	name: `leptest/${prefix}${config.name ? `/${config.name}` : `/${index}`}`,
}));

const toError = (value) => {
	if (Array.isArray(value)) {
		return [toError(value[0]), ...value.slice(1)];
	}
	return value === 'warn' || value === 1 ? 'error' : value;
};

/**
 * Raise every `warn` in upstream configs to `error`. leptest has one severity: a warning
 * that never fails a run is a finding nobody fixes. (The strict tier's size and complexity
 * limits are the one deliberate exception and are set as warnings after this.)
 */
const rulesAsErrors = (rules) => Object.fromEntries(
	Object.entries(rules).map(([rule, value]) => [rule, toError(value)]),
);

export const asErrors = (configs) => configs.map((config) => (
	config.rules ? { ...config, rules: rulesAsErrors(config.rules) } : config
));
