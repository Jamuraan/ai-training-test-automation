import { uiTest } from "@fixtures/hello-world-fixture";
import { Products } from "@hello-world-ui/enums/products";

// Deze test bevat opzettelijke fouten voor Module 4.
// Herstel ze tijdens de opdracht.
uiTest().describe("Module 4 - Error debugging", () => {
	uiTest()("should be able to view product details", async ({ helloWorldUi }) => {
		// Arrange
		await helloWorldUi.invoke.login.navigateToSauceDemo();

		// Act
		await helloWorldUi.invoke.product.viewProductDetails(Products.Backpack);

		// Assert
		await helloWorldUi.assert.product.expectProductTitleToBe(Products.Backpack);
		await helloWorldUi.assert.product.expectBackToProductsButtonToBeVisible();
	});
});
