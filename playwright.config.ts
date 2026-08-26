import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	workers: process.env.CI ? 2 : undefined,
	reporter: [["line"], ["junit", { outputFile: "junit.xml" }], ["html", { outputFolder: "playwright-report" }]],
	use: {
		video: "retain-on-failure",
		trace: "retain-on-failure",
		locale: "nl-NL",
	},
	projects: [
		{
			name: "setup-ui",
			use: { ...devices["Desktop Chrome"] },
			testDir: "./tests/setup",
			testMatch: /auth-ui-setup.ts$/,
		},
		{
			name: "hello-world",
			use: { ...devices["Desktop Chrome"] },
			dependencies: ["setup-ui"],
			testDir: "./tests/end2end",
		},
		{
			name: "sparta-framework-tests",
			testDir: "./tests/framework-unit-tests",
		},
		{
			name: "module-4",
			use: { ...devices["Desktop Chrome"] },
			dependencies: ["setup"],
			testDir: "./tests/module-4",
		},
	],
});
