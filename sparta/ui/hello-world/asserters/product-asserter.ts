import { ProductDomHandler } from "@hello-world-ui/dom-handlers/product-dom-handler";
import { expect } from "@playwright/test";

export class ProductAsserter {
	constructor(private readonly _productDomHandler: ProductDomHandler) {}

	async expectCartCountToBe(count: number): Promise<void> {
		await expect(this._productDomHandler.cartCount).toHaveText(count.toString());
	}
}
