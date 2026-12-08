import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

import { getAllFilesInTestFolder, getAllFunctionalTestFiles, getAllTestTypescriptFiles, testDir } from "./get-files";

// Cypress-equivalent van "geen @playwright/test importeren": specs roepen cy niet zelf aan, maar werken via
// helloWorldUi. Dit vangt ook cy.get(...) direct in een test, wat in Playwright (page.locator) nog door de mazen glipte.
describe("test files should not use cy directly, but SPARTA architecture", () => {
	for (const testFile of getAllFunctionalTestFiles()) {
		it(path.relative(testDir, testFile), () => {
			const violations = fs
				.readFileSync(testFile, "utf-8")
				.split("\n")
				.filter(line => /\bcy\./.test(line));
			assert.deepEqual(violations, []);
		});
	}
});

// Test cases moeten via de helloWorldUi-facade (invoke/assert) werken, niet direct via de SPARTA UI-lagen.
const forbiddenSpartaLayerImport = /from\s+["'][^"']*\/(dom-handlers|invokers|asserters)\/[^"']*["']/;
describe("test files should not import DomHandlers, Invokers or Asserters directly, but use the fixture", () => {
	for (const testFile of getAllFunctionalTestFiles()) {
		it(path.relative(testDir, testFile), () => {
			const violations = fs
				.readFileSync(testFile, "utf-8")
				.split("\n")
				.filter(line => forbiddenSpartaLayerImport.test(line));
			assert.deepEqual(violations, []);
		});
	}
});

it("test.ts files should not be present", () => {
	const testFiles = getAllFilesInTestFolder()
		.filter(file => file.endsWith(".test.ts"))
		.map(file => path.relative(testDir, file));
	assert.deepEqual(testFiles, []);
});

it("All filenames must be kebab-case", () => {
	const kebabCasePattern = /^[a-z0-9]+(-[a-z0-9]+)*\.((setup|spec)\.ts|[a-z0-9]+)$/;
	const violations = getAllTestTypescriptFiles()
		.filter(filePath => !kebabCasePattern.test(path.basename(filePath)))
		.map(filePath => path.relative(testDir, filePath));
	assert.deepEqual(violations, []);
});
