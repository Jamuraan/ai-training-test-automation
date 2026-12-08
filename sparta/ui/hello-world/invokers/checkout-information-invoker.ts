import { CheckoutInformationDomHandler } from "@hello-world-ui/dom-handlers/checkout-information-dom-handler";
import { CustomerInformation } from "@hello-world-ui/test-data/customer-information";

export class CheckoutInformationInvoker {
	constructor(private readonly _checkoutInformationDomHandler: CheckoutInformationDomHandler) {}

	/** Een lege string laat het betreffende veld leeg. */
	async fillCustomerInformation(customer: CustomerInformation): Promise<void> {
		await this._checkoutInformationDomHandler.inputFirstName.fill(customer.firstName);
		await this._checkoutInformationDomHandler.inputLastName.fill(customer.lastName);
		await this._checkoutInformationDomHandler.inputPostalCode.fill(customer.postalCode);
	}

	async continue(): Promise<void> {
		await this._checkoutInformationDomHandler.btnContinue.click();
	}
}
