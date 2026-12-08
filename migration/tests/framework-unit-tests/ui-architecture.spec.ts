import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

import { Project } from "ts-morph";

const rootDir = path.resolve(__dirname, "../../");
const project = new Project({ tsConfigFilePath: path.join(rootDir, "tsconfig.json") });

enum SpartaUiFileGroup {
	Asserters = "Asserters",
	DomHandlers = "Dom Handlers",
	Invokers = "Invokers",
}

const allowedDependencies = [
	{ from: SpartaUiFileGroup.Asserters, to: [SpartaUiFileGroup.DomHandlers] },
	{ from: SpartaUiFileGroup.DomHandlers, to: [] },
	{ from: SpartaUiFileGroup.Invokers, to: [SpartaUiFileGroup.DomHandlers] },
];

describe("Allowed dependencies", () => {
	it("All file groups must have allowed dependencies defined", () => {
		const allGroups = getSpartaUiSourceFiles().map(g => g.group);
		const groupsWithRules = allowedDependencies.map(d => d.from);
		assert.deepEqual(
			allGroups.filter(g => !groupsWithRules.includes(g)),
			[]
		);
	});

	for (const dep of allowedDependencies) {
		const label = dep.to.length > 0 ? dep.to.join(", ") : "no framework files";
		it(`${dep.from} should only depend on ${label}`, () => {
			const spartaUiFiles = getSpartaUiSourceFiles();
			const fromFileGroup = spartaUiFiles.find(x => x.group === dep.from);
			if (!fromFileGroup) throw new Error(`No ${dep.from} found`);

			const allFrameworkFiles = spartaUiFiles.flatMap(g => g.files);
			const allowedFiles = spartaUiFiles.filter(g => dep.to.includes(g.group)).flatMap(g => g.files);
			const failures: string[] = [];

			for (const spartaFile of fromFileGroup.files) {
				for (const imp of spartaFile.getImportDeclarations()) {
					const importedFile = imp.getModuleSpecifierSourceFile();
					if (
						importedFile &&
						allFrameworkFiles.some(sf => sf.getFilePath() === importedFile.getFilePath()) &&
						!allowedFiles.some(sf => sf.getFilePath() === importedFile.getFilePath())
					) {
						failures.push(
							`${path.relative(rootDir, spartaFile.getFilePath())} imports unallowed framework file: ${path.relative(rootDir, importedFile.getFilePath())}`
						);
					}
				}
			}

			assert.deepEqual(failures, []);
		});
	}
});

// Het origineel gebruikte een vaste (verouderde) app-naam; hier worden de apps uit sparta/ui/ gelezen.
const uiApps = fs
	.readdirSync(path.join(rootDir, "sparta/ui"), { withFileTypes: true })
	.filter(entry => entry.isDirectory())
	.map(entry => entry.name);

describe("No unallowed cross-UI-app dependencies", () => {
	for (const app of uiApps) {
		it(`UI app '${app}' should not depend on other UI apps`, () => {
			const allFiles = getSpartaUiSourceFiles().flatMap(g => g.files);
			const appFiles = allFiles.filter(f => f.getFilePath().includes(`/ui/${app}/`));
			const otherAppFiles = allFiles.filter(f => !f.getFilePath().includes(`/ui/${app}/`));
			const failures: string[] = [];

			for (const appFile of appFiles) {
				for (const imp of appFile.getImportDeclarations()) {
					const importedFile = imp.getModuleSpecifierSourceFile();
					if (importedFile && otherAppFiles.some(sf => sf.getFilePath() === importedFile.getFilePath())) {
						failures.push(
							`${path.relative(rootDir, appFile.getFilePath())} imports other UI app file: ${path.relative(rootDir, importedFile.getFilePath())}`
						);
					}
				}
			}

			assert.deepEqual(failures, []);
		});
	}
});

function getSpartaUiSourceFiles() {
	return [
		{ group: SpartaUiFileGroup.Asserters, files: project.getSourceFiles("sparta/ui/**/asserters/*-asserter.ts") },
		{
			group: SpartaUiFileGroup.DomHandlers,
			files: project.getSourceFiles("sparta/ui/**/dom-handlers/*-dom-handler.ts"),
		},
		{ group: SpartaUiFileGroup.Invokers, files: project.getSourceFiles("sparta/ui/**/invokers/*-invoker.ts") },
	];
}
