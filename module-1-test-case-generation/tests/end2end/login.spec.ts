import { Role } from "@auth/test-user-provider";
import { uiTest } from "@fixtures/hello-world-fixture";

uiTest(Role.Anonymous).describe("HelloWorld Login Tests", () => {
	uiTest(Role.Anonymous)("should login successfully with valid credentials", async ({ helloWorldUi }) => {
		// Arrange
		await helloWorldUi.invoke.login.navigateToSauceDemo();

		//Act
		await helloWorldUi.invoke.login.login("standard_user", "secret_sauce");

		//Assert
		await helloWorldUi.assert.login.expectToBeLoggedIn();
	});

	uiTest(Role.Anonymous)("should show error with invalid credentials", async ({ helloWorldUi }) => {
		// Arrange
		await helloWorldUi.invoke.login.navigateToSauceDemo();

		//Act
		await helloWorldUi.invoke.login.login("locked_out_user", "secret_sauce");

		//Assert
		await helloWorldUi.assert.login.expectErrorMessage("Epic sadface: Sorry, this user has been locked out.");
	});
});
