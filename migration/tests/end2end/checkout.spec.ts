import { helloWorldUi, uiTest } from "@fixtures/hello-world-fixture";
import { acceptedPostalCodeScenarios, invalidCustomerScenarios } from "@hello-world-ui/test-data/checkout-scenarios";
import { validCustomers } from "@hello-world-ui/test-data/customer-information";
import { productCombinations } from "@hello-world-ui/test-data/order-data";

describe("Checkout", () => {
	uiTest();

	for (const order of productCombinations) {
		it(`should complete checkout with ${order.description}`, () => {
			// Arrange
			helloWorldUi.invoke.login.navigateToSauceDemo();
			helloWorldUi.invoke.product.selectProducts(order.products);
			helloWorldUi.invoke.product.openShoppingCart();
			helloWorldUi.assert.cart.expectNumberOfProductsInCartToBe(order.products.length);
			for (const product of order.products) {
				helloWorldUi.assert.cart.expectProductToBeInCart(product);
			}

			// Act
			helloWorldUi.invoke.cart.proceedToCheckout();
			helloWorldUi.invoke.checkoutInformation.fillCustomerInformation(order.customer);
			helloWorldUi.invoke.checkoutInformation.continue();

			helloWorldUi.assert.checkoutOverview.expectToBeOnOverviewPage();
			helloWorldUi.assert.checkoutOverview.expectNumberOfProductsToBe(order.products.length);
			for (const product of order.products) {
				helloWorldUi.assert.checkoutOverview.expectProductToBeInOverview(product);
			}

			helloWorldUi.invoke.checkoutOverview.finish();

			// Assert
			helloWorldUi.assert.checkoutComplete.expectThankYouMessage();
		});
	}

	for (const scenario of invalidCustomerScenarios) {
		it(`should not continue checkout with ${scenario.description}`, () => {
			// Arrange
			helloWorldUi.invoke.login.navigateToSauceDemo();
			helloWorldUi.invoke.product.selectProducts(productCombinations[0].products);
			helloWorldUi.invoke.product.openShoppingCart();
			helloWorldUi.invoke.cart.proceedToCheckout();

			// Act
			helloWorldUi.invoke.checkoutInformation.fillCustomerInformation(scenario.customer);
			helloWorldUi.invoke.checkoutInformation.continue();

			// Assert
			helloWorldUi.assert.checkoutInformation.expectToBeOnInformationPage();
			helloWorldUi.assert.checkoutInformation.expectErrorMessage(scenario.expectedError);
		});
	}

	for (const scenario of acceptedPostalCodeScenarios) {
		it(`should accept postal code with ${scenario.description}`, () => {
			// Arrange
			helloWorldUi.invoke.login.navigateToSauceDemo();
			helloWorldUi.invoke.product.selectProducts(productCombinations[0].products);
			helloWorldUi.invoke.product.openShoppingCart();
			helloWorldUi.invoke.cart.proceedToCheckout();

			// Act
			helloWorldUi.invoke.checkoutInformation.fillCustomerInformation({
				...validCustomers.standard,
				postalCode: scenario.postalCode,
			});
			helloWorldUi.invoke.checkoutInformation.continue();

			// Assert
			helloWorldUi.assert.checkoutOverview.expectToBeOnOverviewPage();
		});
	}
});
