import { uiTest } from "@fixtures/hello-world-fixture";
import { Products } from "@hello-world-ui/enums/products";

uiTest().describe("Checkout", () => {
	uiTest()("should complete checkout with valid customer information", async ({ helloWorldUi }) => {
		// Arrange
		await helloWorldUi.invoke.login.navigateToSauceDemo();
		await helloWorldUi.invoke.product.selectProduct(Products.Backpack);
		await helloWorldUi.invoke.product.selectProduct(Products.BikeLight);
		await helloWorldUi.invoke.product.openShoppingCart();
		await helloWorldUi.assert.cart.expectNumberOfProductsInCartToBe(2);
		await helloWorldUi.assert.cart.expectProductToBeInCart(Products.Backpack);
		await helloWorldUi.assert.cart.expectProductToBeInCart(Products.BikeLight);

		// Act
		await helloWorldUi.invoke.cart.proceedToCheckout();
		await helloWorldUi.invoke.checkoutInformation.fillCustomerInformation("Jan", "Jansen", "1234 AB");
		await helloWorldUi.invoke.checkoutInformation.continue();

		await helloWorldUi.assert.checkoutOverview.expectToBeOnOverviewPage();
		await helloWorldUi.assert.checkoutOverview.expectNumberOfProductsToBe(2);
		await helloWorldUi.assert.checkoutOverview.expectProductToBeInOverview(Products.Backpack);
		await helloWorldUi.assert.checkoutOverview.expectProductToBeInOverview(Products.BikeLight);

		await helloWorldUi.invoke.checkoutOverview.finish();

		// Assert
		await helloWorldUi.assert.checkoutComplete.expectThankYouMessage();
	});

	uiTest()("should not continue checkout without postal code", async ({ helloWorldUi }) => {
		// Arrange
		await helloWorldUi.invoke.login.navigateToSauceDemo();
		await helloWorldUi.invoke.product.selectProduct(Products.Backpack);
		await helloWorldUi.invoke.product.openShoppingCart();
		await helloWorldUi.invoke.cart.proceedToCheckout();

		// Act
		await helloWorldUi.invoke.checkoutInformation.fillCustomerInformation("Jan", "Jansen", "");
		await helloWorldUi.invoke.checkoutInformation.continue();

		// Assert
		await helloWorldUi.assert.checkoutInformation.expectToBeOnInformationPage();
		await helloWorldUi.assert.checkoutInformation.expectErrorMessage("Error: Postal Code is required");
	});
});
