import { ProductDomHandler } from "@hello-world-ui/dom-handlers/product-dom-handler";
import { expect } from "@playwright/test";

export class ProductAsserter {
	constructor(private readonly _productDomHandler: ProductDomHandler) {}

	async expectCartCountToBe(count: number): Promise<void> {
		await expect(this._productDomHandler.cartCount).toHaveText(count.toString());
	}

	async expectProductTitleToBe(productName: string): Promise<void> {
		const productTitleLocator = this._productDomHandler.getProductTitleLocator(productName);
		await expect(productTitleLocator).toBeVisible();
	}

	async expectBackToProductsButtonToBeVisible(): Promise<void> {
		// bevat een logische fout voor module 4.
		// Herstel deze tijdens de opdracht.
		await expect(this._productDomHandler.btnBackToProducts).not.toBeVisible();
	}
}
