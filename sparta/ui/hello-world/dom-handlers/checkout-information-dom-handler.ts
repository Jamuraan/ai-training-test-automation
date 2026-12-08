import { Page, Locator } from "@playwright/test";

export class CheckoutInformationDomHandler {
	readonly title: Locator;
	readonly inputFirstName: Locator;
	readonly inputLastName: Locator;
	readonly inputPostalCode: Locator;
	readonly btnContinue: Locator;
	readonly errorContainer: Locator;

	constructor(private readonly _page: Page) {
		this.title = this._page.locator('[data-test="title"]');
		this.inputFirstName = this._page.locator('[data-test="firstName"]');
		this.inputLastName = this._page.locator('[data-test="lastName"]');
		this.inputPostalCode = this._page.locator('[data-test="postalCode"]');
		this.btnContinue = this._page.locator('[data-test="continue"]');
		this.errorContainer = this._page.locator('[data-test="error"]');
	}
}
