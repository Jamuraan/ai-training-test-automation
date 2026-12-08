type Element = Cypress.Chainable<JQuery<HTMLElement>>;

export class CheckoutInformationDomHandler {
	get title(): Element {
		return cy.get('[data-test="title"]');
	}

	get inputFirstName(): Element {
		return cy.get('[data-test="firstName"]');
	}

	get inputLastName(): Element {
		return cy.get('[data-test="lastName"]');
	}

	get inputPostalCode(): Element {
		return cy.get('[data-test="postalCode"]');
	}

	get btnContinue(): Element {
		return cy.get('[data-test="continue"]');
	}

	get errorContainer(): Element {
		return cy.get('[data-test="error"]');
	}
}
