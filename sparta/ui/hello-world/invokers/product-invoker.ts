import { ProductDomHandler } from "@hello-world-ui/dom-handlers/product-dom-handler";
import { Products } from "@hello-world-ui/enums/products";

export class ProductInvoker {
	constructor(private readonly _productDomHandler: ProductDomHandler) {}

	async selectProduct(product: Products): Promise<void> {
		const productLocator = this._productDomHandler.getProductLocator(product);
		await productLocator.click();
	}

	async selectProducts(products: Products[]): Promise<void> {
		for (const product of products) {
			await this.selectProduct(product);
		}
	}

	async viewProductDetails(product: Products): Promise<void> {
		await this._productDomHandler.getProductTitleLocator(product).click();
	}

	async openShoppingCart(): Promise<void> {
		await this._productDomHandler.btnShoppingCart.click();
	}
}
