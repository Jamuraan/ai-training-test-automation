import { CheckoutInformationDomHandler } from "@hello-world-ui/dom-handlers/checkout-information-dom-handler";

export class CheckoutInformationInvoker {
	constructor(private readonly _checkoutInformationDomHandler: CheckoutInformationDomHandler) {}

	/** Een lege string laat het betreffende veld leeg. */
	async fillCustomerInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
		await this._checkoutInformationDomHandler.inputFirstName.fill(firstName);
		await this._checkoutInformationDomHandler.inputLastName.fill(lastName);
		await this._checkoutInformationDomHandler.inputPostalCode.fill(postalCode);
	}

	async continue(): Promise<void> {
		await this._checkoutInformationDomHandler.btnContinue.click();
	}
}
