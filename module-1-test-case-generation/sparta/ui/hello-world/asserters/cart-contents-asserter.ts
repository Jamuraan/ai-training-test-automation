import { CartContentsDomHandler } from "@hello-world-ui/dom-handlers/cart-contents-dom-handler";
import { expect } from "@playwright/test";

export class CartContentsAsserter {
	constructor(private readonly _cartContentsDomHandler: CartContentsDomHandler) {}

	async expectNumberOfProductsInCartToBe(expectedCount: number): Promise<void> {
		const actualCount = await this._cartContentsDomHandler.divCartItem.count();
		expect(actualCount).toBe(expectedCount);
	}

	async expectProductToBeInCart(productName: string): Promise<void> {
		await expect(this._cartContentsDomHandler.divCartItem.filter({ hasText: productName })).toBeVisible();
	}
}
