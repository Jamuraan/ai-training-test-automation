// In Playwright bevatte een TestUser de inloggegevens zelf. In Cypress draait deze code in de browser,
// dus bevat hij alleen de namen van de geheime env-variabelen; auth-session.ts haalt ze op via cy.env().
export type CredentialKey = "STANDARD_USERNAME" | "STANDARD_PASSWORD" | "UNKNOWN_USERNAME" | "UNKNOWN_PASSWORD";

export interface TestUser {
	role: Role;
	usernameKey?: CredentialKey;
	passwordKey?: CredentialKey;
}

export enum Role {
	UnknownUser = "unknown-user",
	User = "user",
	Anonymous = "anonymous",
}

export abstract class TestUserProvider {
	static getTestUser(role: Role): TestUser {
		switch (role) {
			case Role.UnknownUser:
				return { role, usernameKey: "UNKNOWN_USERNAME", passwordKey: "UNKNOWN_PASSWORD" };
			case Role.User:
				return { role, usernameKey: "STANDARD_USERNAME", passwordKey: "STANDARD_PASSWORD" };
			case Role.Anonymous:
				return { role };
			default:
				throw new Error(`Role ${String(role)} not supported`);
		}
	}
}
