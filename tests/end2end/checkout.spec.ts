import { uiTest } from "@fixtures/hello-world-fixture";
import { acceptedPostalCodeScenarios, invalidCustomerScenarios } from "@hello-world-ui/test-data/checkout-scenarios";
import { validCustomers } from "@hello-world-ui/test-data/customer-information";
import { productCombinations } from "@hello-world-ui/test-data/order-data";

uiTest().describe("Checkout", () => {
	for (const order of productCombinations) {
		uiTest()(`should complete checkout with ${order.description}`, async ({ helloWorldUi }) => {
			// Arrange
			await helloWorldUi.invoke.login.navigateToSauceDemo();
			await helloWorldUi.invoke.product.selectProducts(order.products);
			await helloWorldUi.invoke.product.openShoppingCart();
			await helloWorldUi.assert.cart.expectNumberOfProductsInCartToBe(order.products.length);
			for (const product of order.products) {
				await helloWorldUi.assert.cart.expectProductToBeInCart(product);
			}

			// Act
			await helloWorldUi.invoke.cart.proceedToCheckout();
			await helloWorldUi.invoke.checkoutInformation.fillCustomerInformation(order.customer);
			await helloWorldUi.invoke.checkoutInformation.continue();

			await helloWorldUi.assert.checkoutOverview.expectToBeOnOverviewPage();
			await helloWorldUi.assert.checkoutOverview.expectNumberOfProductsToBe(order.products.length);
			for (const product of order.products) {
				await helloWorldUi.assert.checkoutOverview.expectProductToBeInOverview(product);
			}

			await helloWorldUi.invoke.checkoutOverview.finish();

			// Assert
			await helloWorldUi.assert.checkoutComplete.expectThankYouMessage();
		});
	}

	for (const scenario of invalidCustomerScenarios) {
		uiTest()(`should not continue checkout with ${scenario.description}`, async ({ helloWorldUi }) => {
			// Arrange
			await helloWorldUi.invoke.login.navigateToSauceDemo();
			await helloWorldUi.invoke.product.selectProducts(productCombinations[0].products);
			await helloWorldUi.invoke.product.openShoppingCart();
			await helloWorldUi.invoke.cart.proceedToCheckout();

			// Act
			await helloWorldUi.invoke.checkoutInformation.fillCustomerInformation(scenario.customer);
			await helloWorldUi.invoke.checkoutInformation.continue();

			// Assert
			await helloWorldUi.assert.checkoutInformation.expectToBeOnInformationPage();
			await helloWorldUi.assert.checkoutInformation.expectErrorMessage(scenario.expectedError);
		});
	}

	for (const scenario of acceptedPostalCodeScenarios) {
		uiTest()(`should accept postal code with ${scenario.description}`, async ({ helloWorldUi }) => {
			// Arrange
			await helloWorldUi.invoke.login.navigateToSauceDemo();
			await helloWorldUi.invoke.product.selectProducts(productCombinations[0].products);
			await helloWorldUi.invoke.product.openShoppingCart();
			await helloWorldUi.invoke.cart.proceedToCheckout();

			// Act
			await helloWorldUi.invoke.checkoutInformation.fillCustomerInformation({
				...validCustomers.standard,
				postalCode: scenario.postalCode,
			});
			await helloWorldUi.invoke.checkoutInformation.continue();

			// Assert
			await helloWorldUi.assert.checkoutOverview.expectToBeOnOverviewPage();
		});
	}
});
