import { CartContentsDomHandler } from "@hello-world-ui/dom-handlers/cart-contents-dom-handler";
import { LoginDomHandler } from "@hello-world-ui/dom-handlers/login-dom-handler";
import { ProductDomHandler } from "@hello-world-ui/dom-handlers/product-dom-handler";
import { Page } from "@playwright/test";

export class HelloWorldDomHandlerFactory {
	private _loginDomHandler?: LoginDomHandler;
	private _productDomHandler?: ProductDomHandler;
	private _cartContentsDomHandler?: CartContentsDomHandler;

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
}
