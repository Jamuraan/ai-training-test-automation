import { Role } from "@auth/test-user-provider";
import { helloWorldUi, uiTest } from "@fixtures/hello-world-fixture";

describe("HelloWorld Login Tests", () => {
	uiTest(Role.Anonymous);

	it("should login successfully with valid credentials", () => {
		// Arrange
		helloWorldUi.invoke.login.navigateToSauceDemo();

		//Act
		helloWorldUi.invoke.login.login("standard_user", "secret_sauce");

		//Assert
		helloWorldUi.assert.login.expectToBeLoggedIn();
	});

	it("should show error with invalid credentials", () => {
		// Arrange
		helloWorldUi.invoke.login.navigateToSauceDemo();

		//Act
		helloWorldUi.invoke.login.login("locked_out_user", "secret_sauce");

		//Assert
		helloWorldUi.assert.login.expectErrorMessage("Epic sadface: Sorry, this user has been locked out.");
	});
});
