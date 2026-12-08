import { LoginDomHandler } from "@hello-world-ui/dom-handlers/login-dom-handler";

export class LoginAsserter {
	constructor(private readonly _loginDomHandler: LoginDomHandler) {}

	expectToBeLoggedIn(): void {
		this._loginDomHandler.titleStartPage.should("be.visible");
		cy.url().should("match", /.*inventory.html/);
	}

	expectErrorMessage(message: string): void {
		this._loginDomHandler.errorContainer.should("be.visible").and("contain.text", message);
	}
}
