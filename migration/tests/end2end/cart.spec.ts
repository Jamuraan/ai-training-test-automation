import { helloWorldUi, uiTest } from "@fixtures/hello-world-fixture";
import { Products } from "@hello-world-ui/enums/products";

describe("Place products in cart", () => {
	uiTest();

	it("should add products to the cart", () => {
		// Arrange
		helloWorldUi.invoke.login.navigateToSauceDemo();

		//Act
		helloWorldUi.invoke.product.selectProduct(Products.Backpack);
		helloWorldUi.invoke.product.selectProduct(Products.RedTShirt);

		//Assert
		helloWorldUi.assert.product.expectCartCountToBe(2);
	});

	it("should show the products in the cart", () => {
		// Arrange
		helloWorldUi.invoke.login.navigateToSauceDemo();

		//Act
		helloWorldUi.invoke.product.selectProduct(Products.BikeLight);
		helloWorldUi.invoke.product.selectProduct(Products.FleeceJacket);
		helloWorldUi.invoke.product.selectProduct(Products.Onesie);
		helloWorldUi.invoke.product.openShoppingCart();

		//Assert
		helloWorldUi.assert.cart.expectNumberOfProductsInCartToBe(3);
		helloWorldUi.assert.cart.expectProductToBeInCart(Products.BikeLight);
		helloWorldUi.assert.cart.expectProductToBeInCart(Products.FleeceJacket);
		helloWorldUi.assert.cart.expectProductToBeInCart(Products.Onesie);
	});
});
