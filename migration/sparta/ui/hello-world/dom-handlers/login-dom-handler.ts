type Element = Cypress.Chainable<JQuery<HTMLElement>>;

export class LoginDomHandler {
	get inputUsername(): Element {
		return cy.get('[data-test="username"]');
	}

	get inputPassword(): Element {
		return cy.get('[data-test="password"]');
	}

	get btnLogin(): Element {
		return cy.get('[data-test="login-button"]');
	}

	get titleStartPage(): Element {
		return cy.get(".app_logo");
	}

	get errorContainer(): Element {
		return cy.get('[data-test="error"]');
	}
}
