import { CartContentsDomHandler } from "@hello-world-ui/dom-handlers/cart-contents-dom-handler";

export class CartContentsInvoker {
	constructor(private readonly _cartContentsDomHandler: CartContentsDomHandler) {}

	async proceedToCheckout(): Promise<void> {
		await this._cartContentsDomHandler.btnCheckout.click();
	}
}
