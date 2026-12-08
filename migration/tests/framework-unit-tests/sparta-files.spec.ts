import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";

import { getAllFilesInSpartaFolder, getAllSpartaTypescriptFiles, spartaDir } from "./get-files";

it("All typescriptfiles filenames must be kebab-case", () => {
	const kebabCasePattern = /^[a-z0-9]+(-[a-z0-9]+)*\.ts$/;
	const violations = getAllSpartaTypescriptFiles()
		.filter(filePath => !kebabCasePattern.test(path.basename(filePath)))
		.map(filePath => path.relative(spartaDir, filePath));

	assert.deepEqual(violations, []);
});

const allowedExtensions = [".ts", ".json"];
it(`Not allowed extensions found, only allowed: ${allowedExtensions.join(", ")}`, () => {
	const violations = getAllFilesInSpartaFolder()
		.filter(filePath => !allowedExtensions.includes(path.extname(filePath)))
		.map(filePath => path.relative(spartaDir, filePath));

	assert.deepEqual(violations, []);
});

// Het origineel controleerde alleen api/-mappen; hier ook ui/, zodat de suffixregels echt iets afdwingen.
const folders = [
	{ name: "Invokers", folderRegex: /(api|ui)\/.*\/invokers\/.*\.ts$/, endsWith: "-invoker.ts" },
	{ name: "Services", folderRegex: /(api|ui)\/.*\/services\/.*\.ts$/, endsWith: "-service.ts" },
	{ name: "Asserters", folderRegex: /(api|ui)\/.*\/asserters\/.*\.ts$/, endsWith: "-asserter.ts" },
	{ name: "Dom Handlers", folderRegex: /ui\/.*\/dom-handlers\/.*\.ts$/, endsWith: "-dom-handler.ts" },
];
describe("Naming conventions", () => {
	for (const folder of folders) {
		it(`${folder.name} should end with '${folder.endsWith}'`, () => {
			const violations = getAllSpartaTypescriptFiles()
				.filter(file => folder.folderRegex.test(file) && !file.endsWith(folder.endsWith))
				.map(file => path.relative(spartaDir, file));

			assert.deepEqual(violations, []);
		});
	}
});
