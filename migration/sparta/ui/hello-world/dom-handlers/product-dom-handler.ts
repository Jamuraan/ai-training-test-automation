import { Products } from "@hello-world-ui/enums/products";

type Element = Cypress.Chainable<JQuery<HTMLElement>>;

export class ProductDomHandler {
	get btnAddToCartBackpack(): Element {
		return cy.get('[data-test="add-to-cart-sauce-labs-backpack"]');
	}

	get btnAddToCartBikeLight(): Element {
		return cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]');
	}

	get btnAddToCartBoltTShirt(): Element {
		return cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
	}

	get btnAddToCartFleeceJacket(): Element {
		return cy.get('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
	}

	get btnAddToCartOnesie(): Element {
		return cy.get('[data-test="add-to-cart-sauce-labs-onesie"]');
	}

	get btnAddToCartRedTShirt(): Element {
		return cy.get('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]');
	}

	get cartCount(): Element {
		return cy.get('[data-test="shopping-cart-badge"]');
	}

	get btnShoppingCart(): Element {
		return cy.get('[data-test="shopping-cart-link"]');
	}

	get btnBackToProducts(): Element {
		return cy.get('[data-test="back-to-products"]');
	}

	getProductTitleLocator(productName: string): Element {
		return cy.contains('[data-test="inventory-item-name"]', productName);
	}

	getProductLocator(product: string): Element {
		switch (product) {
			case Products.Backpack:
				return this.btnAddToCartBackpack;
			case Products.BikeLight:
				return this.btnAddToCartBikeLight;
			case Products.BoltTShirt:
				return this.btnAddToCartBoltTShirt;
			case Products.FleeceJacket:
				return this.btnAddToCartFleeceJacket;
			case Products.Onesie:
				return this.btnAddToCartOnesie;
			case Products.RedTShirt:
				return this.btnAddToCartRedTShirt;
			default:
				throw new Error(`Product ${product} not found`);
		}
	}
}
