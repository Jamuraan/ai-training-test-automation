import { CheckoutInformationDomHandler } from "@hello-world-ui/dom-handlers/checkout-information-dom-handler";
import { CustomerInformation } from "@hello-world-ui/test-data/customer-information";

type Element = Cypress.Chainable<JQuery<HTMLElement>>;

export class CheckoutInformationInvoker {
	constructor(private readonly _checkoutInformationDomHandler: CheckoutInformationDomHandler) {}

	/** Een lege string laat het betreffende veld leeg. */
	fillCustomerInformation(customer: CustomerInformation): void {
		this.fill(this._checkoutInformationDomHandler.inputFirstName, customer.firstName);
		this.fill(this._checkoutInformationDomHandler.inputLastName, customer.lastName);
		this.fill(this._checkoutInformationDomHandler.inputPostalCode, customer.postalCode);
	}

	continue(): void {
		this._checkoutInformationDomHandler.btnContinue.click();
	}

	// cy.type("") is niet toegestaan; clear() + type() is het equivalent van Playwright's fill().
	private fill(input: Element, value: string): void {
		const cleared = input.clear();
		if (value !== "") {
			cleared.type(value);
		}
	}
}
