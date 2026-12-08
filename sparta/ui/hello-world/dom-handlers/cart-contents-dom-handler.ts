import { Page, Locator } from "@playwright/test";

export class CartContentsDomHandler {
	readonly divCartItem: Locator;
	readonly btnCheckout: Locator;

	constructor(private readonly _page: Page) {
		this.divCartItem = this._page.locator('[data-test="inventory-item"]');
		this.btnCheckout = this._page.locator('[data-test="checkout"]');
	}
}
