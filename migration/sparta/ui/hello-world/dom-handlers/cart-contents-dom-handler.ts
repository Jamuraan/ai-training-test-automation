type Element = Cypress.Chainable<JQuery<HTMLElement>>;

export class CartContentsDomHandler {
	get divCartItem(): Element {
		return cy.get('[data-test="inventory-item"]');
	}

	get btnCheckout(): Element {
		return cy.get('[data-test="checkout"]');
	}

	getCartItem(productName: string): Element {
		return cy.contains('[data-test="inventory-item"]', productName);
	}
}
