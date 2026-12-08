import { defineConfig } from "cypress";

import { credentials, network, urls } from "./configuration/env-vars";

export default defineConfig({
	// Optionele netwerk-workaround: koppel de host van BASE_URL aan een vast IP (zie .env.example).
	hosts: network.BASE_URL_IP ? { [new URL(urls.BASE_URL).hostname]: network.BASE_URL_IP } : undefined,
	video: false,
	screenshotOnRunFailure: true,
	e2e: {
		baseUrl: urls.BASE_URL,
		specPattern: "tests/end2end/**/*.spec.ts",
		supportFile: "cypress/support/e2e.ts",
		env: credentials,
	},
});
