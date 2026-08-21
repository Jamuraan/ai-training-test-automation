import { Page, Locator } from "@playwright/test";

export class CartContentsDomHandler {
	readonly divCartItem: Locator;

	constructor(private readonly _page: Page) {
		this.divCartItem = this._page.locator('[data-test="inventory-item"]');
	}
}
