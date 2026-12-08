import { CartContentsDomHandler } from "@hello-world-ui/dom-handlers/cart-contents-dom-handler";
import { CheckoutCompleteDomHandler } from "@hello-world-ui/dom-handlers/checkout-complete-dom-handler";
import { CheckoutInformationDomHandler } from "@hello-world-ui/dom-handlers/checkout-information-dom-handler";
import { CheckoutOverviewDomHandler } from "@hello-world-ui/dom-handlers/checkout-overview-dom-handler";
import { LoginDomHandler } from "@hello-world-ui/dom-handlers/login-dom-handler";
import { ProductDomHandler } from "@hello-world-ui/dom-handlers/product-dom-handler";
import { Page } from "@playwright/test";

export class HelloWorldDomHandlerFactory {
	private _loginDomHandler?: LoginDomHandler;
	private _productDomHandler?: ProductDomHandler;
	private _cartContentsDomHandler?: CartContentsDomHandler;
	private _checkoutInformationDomHandler?: CheckoutInformationDomHandler;
	private _checkoutOverviewDomHandler?: CheckoutOverviewDomHandler;
	private _checkoutCompleteDomHandler?: CheckoutCompleteDomHandler;

	constructor(private readonly _page: Page) {}

	get loginDomHandler(): LoginDomHandler {
		return (this._loginDomHandler ??= new LoginDomHandler(this._page));
	}

	get productDomHandler(): ProductDomHandler {
		return (this._productDomHandler ??= new ProductDomHandler(this._page));
	}

	get cartContentsDomHandler(): CartContentsDomHandler {
		return (this._cartContentsDomHandler ??= new CartContentsDomHandler(this._page));
	}

	get checkoutInformationDomHandler(): CheckoutInformationDomHandler {
		return (this._checkoutInformationDomHandler ??= new CheckoutInformationDomHandler(this._page));
	}

	get checkoutOverviewDomHandler(): CheckoutOverviewDomHandler {
		return (this._checkoutOverviewDomHandler ??= new CheckoutOverviewDomHandler(this._page));
	}

	get checkoutCompleteDomHandler(): CheckoutCompleteDomHandler {
		return (this._checkoutCompleteDomHandler ??= new CheckoutCompleteDomHandler(this._page));
	}
}
