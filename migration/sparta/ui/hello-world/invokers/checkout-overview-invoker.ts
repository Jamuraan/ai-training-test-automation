import { CheckoutOverviewDomHandler } from "@hello-world-ui/dom-handlers/checkout-overview-dom-handler";

export class CheckoutOverviewInvoker {
	constructor(private readonly _checkoutOverviewDomHandler: CheckoutOverviewDomHandler) {}

	finish(): void {
		this._checkoutOverviewDomHandler.btnFinish.click();
	}
}
