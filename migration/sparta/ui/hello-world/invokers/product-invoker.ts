import { ProductDomHandler } from "@hello-world-ui/dom-handlers/product-dom-handler";
import { Products } from "@hello-world-ui/enums/products";

export class ProductInvoker {
	constructor(private readonly _productDomHandler: ProductDomHandler) {}

	selectProduct(product: Products): void {
		this._productDomHandler.getProductLocator(product).click();
	}

	selectProducts(products: Products[]): void {
		for (const product of products) {
			this.selectProduct(product);
		}
	}

	viewProductDetails(product: Products): void {
		this._productDomHandler.getProductTitleLocator(product).click();
	}

	openShoppingCart(): void {
		this._productDomHandler.btnShoppingCart.click();
	}
}
