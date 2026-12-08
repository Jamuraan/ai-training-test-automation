// Draait alleen in Node (vanuit cypress.config.ts), niet in de browser: daar bestaat process.env niet.
import * as path from "path";

import dotenv from "dotenv";
import { cleanEnv, str, url } from "envalid";

dotenv.config({ quiet: true, path: path.resolve(__dirname, "../.env") });

const envVars = cleanEnv(process.env, {
	BASE_URL: url(),
	STANDARD_USERNAME: str(),
	STANDARD_PASSWORD: str(),
	UNKNOWN_USERNAME: str(),
	UNKNOWN_PASSWORD: str(),
	BASE_URL_IP: str({ default: "" }),
});

/** Optioneel: niet elk netwerk bereikt alle IP-adressen van een host; Cypress probeert er niet automatisch een ander. */
export const network = {
	BASE_URL_IP: envVars.BASE_URL_IP,
};

export const urls = {
	BASE_URL: envVars.BASE_URL,
};

/** Wordt als geheime Cypress-env doorgegeven en in tests alleen via cy.env() uitgelezen. */
export const credentials = {
	STANDARD_USERNAME: envVars.STANDARD_USERNAME,
	STANDARD_PASSWORD: envVars.STANDARD_PASSWORD,
	UNKNOWN_USERNAME: envVars.UNKNOWN_USERNAME,
	UNKNOWN_PASSWORD: envVars.UNKNOWN_PASSWORD,
};
