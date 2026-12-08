import { ProductDomHandler } from "@hello-world-ui/dom-handlers/product-dom-handler";

export class ProductAsserter {
	constructor(private readonly _productDomHandler: ProductDomHandler) {}

	expectCartCountToBe(count: number): void {
		this._productDomHandler.cartCount.should("have.text", count.toString());
	}

	expectProductTitleToBe(productName: string): void {
		this._productDomHandler.getProductTitleLocator(productName).should("be.visible");
	}

	expectBackToProductsButtonToBeVisible(): void {
		this._productDomHandler.btnBackToProducts.should("be.visible");
	}
}
