type Element = Cypress.Chainable<JQuery<HTMLElement>>;

export class CheckoutOverviewDomHandler {
	get title(): Element {
		return cy.get('[data-test="title"]');
	}

	get divCartItem(): Element {
		return cy.get('[data-test="inventory-item"]');
	}

	get btnFinish(): Element {
		return cy.get('[data-test="finish"]');
	}

	getCartItem(productName: string): Element {
		return cy.contains('[data-test="inventory-item"]', productName);
	}
}
