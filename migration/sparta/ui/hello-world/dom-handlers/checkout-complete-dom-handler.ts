type Element = Cypress.Chainable<JQuery<HTMLElement>>;

export class CheckoutCompleteDomHandler {
	get completeHeader(): Element {
		return cy.get('[data-test="complete-header"]');
	}
}
