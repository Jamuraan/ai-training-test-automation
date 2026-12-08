import { CartContentsAsserter } from "@hello-world-ui/asserters/cart-contents-asserter";
import { CheckoutCompleteAsserter } from "@hello-world-ui/asserters/checkout-complete-asserter";
import { CheckoutInformationAsserter } from "@hello-world-ui/asserters/checkout-information-asserter";
import { CheckoutOverviewAsserter } from "@hello-world-ui/asserters/checkout-overview-asserter";
import { LoginAsserter } from "@hello-world-ui/asserters/login-asserter";
import { ProductAsserter } from "@hello-world-ui/asserters/product-asserter";
import { Page } from "@playwright/test";

import { HelloWorldDomHandlerFactory } from "./hello-world-dom-handler-factory";

export class HelloWorldAsserterFactory {
	private _loginAsserter: LoginAsserter;
	private _productAsserter: ProductAsserter;
	private _cartContentsAsserter: CartContentsAsserter;
	private _checkoutInformationAsserter?: CheckoutInformationAsserter;
	private _checkoutOverviewAsserter?: CheckoutOverviewAsserter;
	private _checkoutCompleteAsserter?: CheckoutCompleteAsserter;

	constructor(
		private readonly _page: Page,
		private readonly _domHandlerFactory: HelloWorldDomHandlerFactory
	) {}

	get loginAsserter(): LoginAsserter {
		return (this._loginAsserter ??= new LoginAsserter(this._page, this._domHandlerFactory.loginDomHandler));
	}

	get productAsserter(): ProductAsserter {
		return (this._productAsserter ??= new ProductAsserter(this._domHandlerFactory.productDomHandler));
	}

	get cartContentsAsserter(): CartContentsAsserter {
		return (this._cartContentsAsserter ??= new CartContentsAsserter(this._domHandlerFactory.cartContentsDomHandler));
	}

	get checkoutInformationAsserter(): CheckoutInformationAsserter {
		return (this._checkoutInformationAsserter ??= new CheckoutInformationAsserter(
			this._domHandlerFactory.checkoutInformationDomHandler
		));
	}

	get checkoutOverviewAsserter(): CheckoutOverviewAsserter {
		return (this._checkoutOverviewAsserter ??= new CheckoutOverviewAsserter(
			this._domHandlerFactory.checkoutOverviewDomHandler
		));
	}

	get checkoutCompleteAsserter(): CheckoutCompleteAsserter {
		return (this._checkoutCompleteAsserter ??= new CheckoutCompleteAsserter(
			this._domHandlerFactory.checkoutCompleteDomHandler
		));
	}
}
