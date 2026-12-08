import { CheckoutInformationDomHandler } from "@hello-world-ui/dom-handlers/checkout-information-dom-handler";
import { expect } from "@playwright/test";

export class CheckoutInformationAsserter {
	constructor(private readonly _checkoutInformationDomHandler: CheckoutInformationDomHandler) {}

	async expectToBeOnInformationPage(): Promise<void> {
		await expect(this._checkoutInformationDomHandler.title).toHaveText("Checkout: Your Information");
	}

	async expectErrorMessage(message: string): Promise<void> {
		await expect(this._checkoutInformationDomHandler.errorContainer).toBeVisible();
		await expect(this._checkoutInformationDomHandler.errorContainer).toHaveText(message);
	}
}
