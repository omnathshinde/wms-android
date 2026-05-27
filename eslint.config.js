import eslint from "@eslint/js";
import * as tseslint from "typescript-eslint";
import * as angular from "angular-eslint";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import eslintPluginImport from "eslint-plugin-import";

export default tseslint.config(
    {
		ignores: [
			"**/node_modules/**",
			"**/dist/**",
			"**/build/**",
			"**/coverage/**",
			"**/projects/**",
			"**/.angular/**",
			"**/android/**",
			"**/ios/**",
			"**/www/**",
			"**/typings/**",
		],
	},
	{
		files: ["**/*.ts"],
		ignores: [
			"**/node_modules/**",
			"**/dist/**",
			"**/build/**",
			"**/coverage/**",
			"**/projects/**",
			"**/.angular/**",
			"**/android/**",
			"**/www/**",
			"**/typings/**",
		],
		plugins: {
			"simple-import-sort": simpleImportSort,
			import: eslintPluginImport,
		},
		extends: [
			eslint.configs.recommended,
			...tseslint.configs.recommended,
			...tseslint.configs.stylistic,
			...angular.configs.tsRecommended,
		],
		processor: angular.processInlineTemplates,
		rules: {
			"@typescript-eslint/explicit-function-return-type": "off",
			"@typescript-eslint/no-explicit-any": "off",
			"@typescript-eslint/no-inferrable-types": "off",
			"@typescript-eslint/explicit-module-boundary-types": "off",
			"@typescript-eslint/ban-types": "off",
			"@typescript-eslint/no-unused-vars": "warn",
			"@typescript-eslint/no-non-null-assertion": "off",
			"@typescript-eslint/strict-boolean-expressions": "off",
			"simple-import-sort/imports": [
				"error",
				{
					groups: [["^node:"], ["^@?\\w"], ["^src/", "^@app", "^@core", "^@shared"], ["^\\."], ["^\\u0000"]],
				},
			],
			"simple-import-sort/exports": "error",
			"import/first": "error",
			"import/newline-after-import": "error",
			"import/no-duplicates": "error",

			"no-restricted-imports": [
				"error",
				{
					patterns: [
						{
							group: ["../*"],
							message: "❌ Avoid relative imports — use @models, @common, or @services aliases instead.",
						},
					],
				},
			],
			"import/no-relative-parent-imports": "error",
			"@angular-eslint/component-class-suffix": [
				"error",
				{
					suffixes: ["Page", "Component"],
				},
			],
			"import/no-relative-parent-imports": "error",
			"@angular-eslint/directive-selector": [
				"error",
				{
					type: "attribute",
					prefix: "app",
					style: "camelCase",
				},
			],
			"@angular-eslint/component-selector": [
				"error",
				{
					type: "element",
					prefix: "app",
					style: "kebab-case",
				},
			],
		},
	},
	{
		files: ["**/*.html"],
		extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
		rules: {},
	},
);
