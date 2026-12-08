import { Page, Locator } from "@playwright/test";

export class CheckoutOverviewDomHandler {
	readonly title: Locator;
	readonly divCartItem: Locator;
	readonly btnFinish: Locator;

	constructor(private readonly _page: Page) {
		this.title = this._page.locator('[data-test="title"]');
		this.divCartItem = this._page.locator('[data-test="inventory-item"]');
		this.btnFinish = this._page.locator('[data-test="finish"]');
	}
}
