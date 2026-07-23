import { LoginInvoker } from "@hello-world-ui/invokers/login-invoker";
import { ProductInvoker } from "@hello-world-ui/invokers/product-invoker";
import { Page } from "@playwright/test";

import { HelloWorldDomHandlerFactory } from "./hello-world-dom-handler-factory";

export class HelloWorldInvokerFactory {
	private _loginInvoker?: LoginInvoker;
	private _productInvoker?: ProductInvoker;

	constructor(
		private readonly _page: Page,
		private readonly _domHandlerFactory: HelloWorldDomHandlerFactory
	) {}

	get loginInvoker(): LoginInvoker {
		return (this._loginInvoker ??= new LoginInvoker(this._page, this._domHandlerFactory.loginDomHandler));
	}

	get productInvoker(): ProductInvoker {
		return (this._productInvoker ??= new ProductInvoker(this._domHandlerFactory.productDomHandler));
	}
}
