import { CheckoutCompleteDomHandler } from "@hello-world-ui/dom-handlers/checkout-complete-dom-handler";

export class CheckoutCompleteAsserter {
	constructor(private readonly _checkoutCompleteDomHandler: CheckoutCompleteDomHandler) {}

	expectThankYouMessage(): void {
		this._checkoutCompleteDomHandler.completeHeader.should("have.text", "Thank you for your order!");
	}
}
