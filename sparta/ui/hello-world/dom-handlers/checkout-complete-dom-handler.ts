import { Page, Locator } from "@playwright/test";

export class CheckoutCompleteDomHandler {
	readonly completeHeader: Locator;

	constructor(private readonly _page: Page) {
		this.completeHeader = this._page.locator('[data-test="complete-header"]');
	}
}
