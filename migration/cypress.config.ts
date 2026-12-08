import { defineConfig } from "cypress";

import { credentials, network, urls } from "./configuration/env-vars";

export default defineConfig({
	// Optionele netwerk-workaround: koppel de host van BASE_URL aan een vast IP (zie .env.example).
	hosts: network.BASE_URL_IP ? { [new URL(urls.BASE_URL).hostname]: network.BASE_URL_IP } : undefined,
	video: false,
	screenshotOnRunFailure: true,
	// Gelijk aan Playwright (retries: process.env.CI ? 1 : 0): op CI één herkansing tegen tijdelijke netwerkfouten.
	retries: { runMode: process.env.CI ? 1 : 0, openMode: 0 },
	e2e: {
		baseUrl: urls.BASE_URL,
		specPattern: "tests/end2end/**/*.spec.ts",
		supportFile: "cypress/support/e2e.ts",
		env: credentials,
	},
});
