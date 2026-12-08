import { CartContentsDomHandler } from "@hello-world-ui/dom-handlers/cart-contents-dom-handler";

export class CartContentsAsserter {
	constructor(private readonly _cartContentsDomHandler: CartContentsDomHandler) {}

	expectNumberOfProductsInCartToBe(expectedCount: number): void {
		this._cartContentsDomHandler.divCartItem.should("have.length", expectedCount);
	}

	expectProductToBeInCart(productName: string): void {
		this._cartContentsDomHandler.getCartItem(productName).should("be.visible");
	}
}
