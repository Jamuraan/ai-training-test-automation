import { uiTest } from "@fixtures/hello-world-fixture";
import { Products } from "@hello-world-ui/enums/products";

uiTest().describe("Place products in cart", () => {
	uiTest()("should add products to the cart", async ({ helloWorldUi }) => {
		// Arrange
		await helloWorldUi.invoke.login.navigateToSauceDemo();

		//Act
		await helloWorldUi.invoke.product.selectProduct(Products.Backpack);
		await helloWorldUi.invoke.product.selectProduct(Products.RedTShirt);

		//Assert
		await helloWorldUi.assert.product.expectCartCountToBe(2);
	});

	uiTest()("should show the products in the cart", async ({ helloWorldUi }) => {
		// Arrange
		await helloWorldUi.invoke.login.navigateToSauceDemo();

		//Act
		await helloWorldUi.invoke.product.selectProduct(Products.BikeLight);
		await helloWorldUi.invoke.product.selectProduct(Products.FleeceJacket);
		await helloWorldUi.invoke.product.selectProduct(Products.Onesie);
		await helloWorldUi.invoke.product.openShoppingCart();

		//Assert
		await helloWorldUi.assert.cart.expectNumberOfProductsInCartToBe(3);
		await helloWorldUi.assert.cart.expectProductToBeInCart(Products.BikeLight);
		await helloWorldUi.assert.cart.expectProductToBeInCart(Products.FleeceJacket);
		await helloWorldUi.assert.cart.expectProductToBeInCart(Products.Onesie);
	});
});
