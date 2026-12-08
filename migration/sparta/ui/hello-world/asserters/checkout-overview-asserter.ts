import { CheckoutOverviewDomHandler } from "@hello-world-ui/dom-handlers/checkout-overview-dom-handler";

export class CheckoutOverviewAsserter {
	constructor(private readonly _checkoutOverviewDomHandler: CheckoutOverviewDomHandler) {}

	expectToBeOnOverviewPage(): void {
		this._checkoutOverviewDomHandler.title.should("have.text", "Checkout: Overview");
	}

	expectNumberOfProductsToBe(expectedCount: number): void {
		this._checkoutOverviewDomHandler.divCartItem.should("have.length", expectedCount);
	}

	expectProductToBeInOverview(productName: string): void {
		this._checkoutOverviewDomHandler.getCartItem(productName).should("be.visible");
	}
}
