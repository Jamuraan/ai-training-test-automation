import { CartContentsInvoker } from "@hello-world-ui/invokers/cart-contents-invoker";
import { CheckoutInformationInvoker } from "@hello-world-ui/invokers/checkout-information-invoker";
import { CheckoutOverviewInvoker } from "@hello-world-ui/invokers/checkout-overview-invoker";
import { LoginInvoker } from "@hello-world-ui/invokers/login-invoker";
import { ProductInvoker } from "@hello-world-ui/invokers/product-invoker";
import { Page } from "@playwright/test";

import { HelloWorldDomHandlerFactory } from "./hello-world-dom-handler-factory";

export class HelloWorldInvokerFactory {
	private _loginInvoker?: LoginInvoker;
	private _productInvoker?: ProductInvoker;
	private _cartContentsInvoker?: CartContentsInvoker;
	private _checkoutInformationInvoker?: CheckoutInformationInvoker;
	private _checkoutOverviewInvoker?: CheckoutOverviewInvoker;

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

	get cartContentsInvoker(): CartContentsInvoker {
		return (this._cartContentsInvoker ??= new CartContentsInvoker(this._domHandlerFactory.cartContentsDomHandler));
	}

	get checkoutInformationInvoker(): CheckoutInformationInvoker {
		return (this._checkoutInformationInvoker ??= new CheckoutInformationInvoker(
			this._domHandlerFactory.checkoutInformationDomHandler
		));
	}

	get checkoutOverviewInvoker(): CheckoutOverviewInvoker {
		return (this._checkoutOverviewInvoker ??= new CheckoutOverviewInvoker(
			this._domHandlerFactory.checkoutOverviewDomHandler
		));
	}
}
