import { CheckoutOverviewDomHandler } from "@hello-world-ui/dom-handlers/checkout-overview-dom-handler";
import { expect } from "@playwright/test";

export class CheckoutOverviewAsserter {
	constructor(private readonly _checkoutOverviewDomHandler: CheckoutOverviewDomHandler) {}

	async expectToBeOnOverviewPage(): Promise<void> {
		await expect(this._checkoutOverviewDomHandler.title).toHaveText("Checkout: Overview");
	}

	async expectNumberOfProductsToBe(expectedCount: number): Promise<void> {
		await expect(this._checkoutOverviewDomHandler.divCartItem).toHaveCount(expectedCount);
	}

	async expectProductToBeInOverview(productName: string): Promise<void> {
		await expect(this._checkoutOverviewDomHandler.divCartItem.filter({ hasText: productName })).toBeVisible();
	}
}
