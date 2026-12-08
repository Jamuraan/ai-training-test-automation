import { CheckoutCompleteDomHandler } from "@hello-world-ui/dom-handlers/checkout-complete-dom-handler";
import { expect } from "@playwright/test";

export class CheckoutCompleteAsserter {
	constructor(private readonly _checkoutCompleteDomHandler: CheckoutCompleteDomHandler) {}

	async expectThankYouMessage(): Promise<void> {
		await expect(this._checkoutCompleteDomHandler.completeHeader).toHaveText("Thank you for your order!");
	}
}
