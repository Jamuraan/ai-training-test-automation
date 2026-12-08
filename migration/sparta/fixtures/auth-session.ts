import { Role, TestUserProvider } from "@auth/test-user-provider";
import { LoginDomHandler } from "@hello-world-ui/dom-handlers/login-dom-handler";
import { LoginInvoker } from "@hello-world-ui/invokers/login-invoker";

/**
 * Vervangt Playwright's setup-project + storageState.
 * cy.session logt één keer in via de UI en bewaart cookies/localStorage; volgende tests (ook in andere
 * spec-bestanden) krijgen die sessie terug zonder opnieuw in te loggen.
 */
export function startSession(role: Role): void {
	const { usernameKey, passwordKey } = TestUserProvider.getTestUser(role);

	if (usernameKey && passwordKey) {
		cy.session(
			role,
			() => {
				cy.env([usernameKey, passwordKey], { log: false }).then(env => {
					new LoginInvoker(new LoginDomHandler()).login(env[usernameKey], env[passwordKey]);
				});
				cy.url().should("include", "/inventory.html");
			},
			{ cacheAcrossSpecs: true }
		);
	}

	cy.visit("/");
}
