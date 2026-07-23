import { CartContentsAsserter } from "@hello-world-ui/asserters/cart-contents-asserter";
import { LoginAsserter } from "@hello-world-ui/asserters/login-asserter";
import { ProductAsserter } from "@hello-world-ui/asserters/product-asserter";
import { Page } from "@playwright/test";

import { HelloWorldDomHandlerFactory } from "./hello-world-dom-handler-factory";

export class HelloWorldAsserterFactory {
	private _loginAsserter: LoginAsserter;
	private _productAsserter: ProductAsserter;
	private _cartContentsAsserter: CartContentsAsserter;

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
}
