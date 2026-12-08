import { Products } from "@hello-world-ui/enums/products";
import { Page, Locator } from "@playwright/test";

export class ProductDomHandler {
	readonly btnAddToCartBackpack: Locator;
	readonly btnAddToCartBikeLight: Locator;
	readonly btnAddToCartBoltTShirt: Locator;
	readonly btnAddToCartFleeceJacket: Locator;
	readonly btnAddToCartOnesie: Locator;
	readonly btnAddToCartRedTShirt: Locator;
	readonly cartCount: Locator;
	readonly btnShoppingCart: Locator;
	readonly btnBackToProducts: Locator;
	readonly productTitle: Locator;

	constructor(private readonly _page: Page) {
		this.btnAddToCartBackpack = this._page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
		this.btnAddToCartBikeLight = this._page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
		this.btnAddToCartBoltTShirt = this._page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
		this.btnAddToCartFleeceJacket = this._page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
		this.btnAddToCartOnesie = this._page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
		this.btnAddToCartRedTShirt = this._page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]');
		this.cartCount = this._page.locator('[data-test="shopping-cart-badge"]');
		this.btnShoppingCart = this._page.locator('[data-test="shopping-cart-link"]');
		this.btnBackToProducts = this._page.locator('[data-test="back-to-products"]');
		this.productTitle = this._page.locator('[data-test="inventory-item-name"]');
	}

	getProductTitleLocator(productName: string): Locator {
		return this.productTitle.filter({ hasText: productName });
	}

	getProductLocator(product: string): Locator {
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
