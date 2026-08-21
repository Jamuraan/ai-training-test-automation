// import fs from "node:fs";
import path from "node:path";

import { expect, test } from "@playwright/test";

import { getAllFilesInSpartaFolder, getAllSpartaTypescriptFiles, spartaDir } from "./get-files";

test("All typescriptfiles filenames must be kebab-case", () => {
	const allTypescriptFiles = getAllSpartaTypescriptFiles();
	const violations: string[] = [];

	for (const filePath of allTypescriptFiles) {
		const fileName = path.basename(filePath);
		const kebabCasePattern = /^[a-z0-9]+(-[a-z0-9]+)*\.ts$/;
		if (!kebabCasePattern.test(fileName)) {
			violations.push(path.relative(spartaDir, filePath));
		}
	}

	expect(violations).toEqual([]);
});

const allowedExtensions = [".ts", ".json"];
test(`Not allowed extensions found, only allowed: ${allowedExtensions.join(", ")}`, () => {
	const allFiles = getAllFilesInSpartaFolder();
	const violations: string[] = [];

	for (const filePath of allFiles) {
		const ext = path.extname(filePath);
		if (!allowedExtensions.includes(ext)) {
			violations.push(path.relative(spartaDir, filePath));
		}
	}

	expect(violations).toEqual([]);
});

const folders = [
	{ name: "Invokers", folderRegex: /api\/.*\/invokers\/.*\.ts$/, endsWith: "-invoker.ts" },
	{ name: "Services", folderRegex: /api\/.*\/services\/.*\.ts$/, endsWith: "-service.ts" },
	{ name: "Asserters", folderRegex: /api\/.*\/asserters\/.*\.ts$/, endsWith: "-asserter.ts" },
];
test.describe("Naming conventions", () => {
	for (const folder of folders) {
		test(`${folder.name} should end with '${folder.endsWith}'`, () => {
			const violations: string[] = [];
			const allTypescriptFiles = getAllSpartaTypescriptFiles();
			const folderFiles = allTypescriptFiles.filter(x => folder.folderRegex.test(x));
			for (const folderFile of folderFiles) {
				if (!folderFile.endsWith(folder.endsWith)) {
					violations.push(path.relative(spartaDir, folderFile));
				}
			}

			expect(violations).toEqual([]);
		});
	}
});
