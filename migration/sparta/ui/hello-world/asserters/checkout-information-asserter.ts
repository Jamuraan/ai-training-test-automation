import { CheckoutInformationDomHandler } from "@hello-world-ui/dom-handlers/checkout-information-dom-handler";
import { CheckoutValidationMessage } from "@hello-world-ui/enums/checkout-validation-messages";

export class CheckoutInformationAsserter {
	constructor(private readonly _checkoutInformationDomHandler: CheckoutInformationDomHandler) {}

	expectToBeOnInformationPage(): void {
		this._checkoutInformationDomHandler.title.should("have.text", "Checkout: Your Information");
	}

	expectErrorMessage(message: CheckoutValidationMessage): void {
		this._checkoutInformationDomHandler.errorContainer.should("be.visible").and("have.text", message);
	}
}
