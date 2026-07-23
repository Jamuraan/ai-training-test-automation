import { Role, TestUserProvider } from "@auth/test-user-provider";
import { urls } from "@configuration/env-vars";
import { HelloWorldAsserterFactory } from "@fixtures/hello-world-asserter-factory";
import { HelloWorldDomHandlerFactory } from "@fixtures/hello-world-dom-handler-factory";
import { HelloWorldInvokerFactory } from "@fixtures/hello-world-invoker-factory";
import { CartContentsAsserter } from "@hello-world-ui/asserters/cart-contents-asserter";
import { LoginAsserter } from "@hello-world-ui/asserters/login-asserter";
import { ProductAsserter } from "@hello-world-ui/asserters/product-asserter";
import { LoginInvoker } from "@hello-world-ui/invokers/login-invoker";
import { ProductInvoker } from "@hello-world-ui/invokers/product-invoker";
import { test as base } from "@playwright/test";

// Define the custom fixture type
type HelloWorldFixtures = {
	helloWorldUi: {
		invoke: {
			login: LoginInvoker;
			product: ProductInvoker;
		};
		assert: {
			login: LoginAsserter;
			product: ProductAsserter;
			cart: CartContentsAsserter;
		};
	};
};

export function uiTest(user: Role = Role.User) {
	const testUser = TestUserProvider.getTestUser(user);
	return setupUiTestFixture(testUser.authFileUi);
}

// Extend the base test with our custom fixture
function setupUiTestFixture(stateFile?: string) {
	return base.extend<HelloWorldFixtures>({
		contextOptions: async ({ contextOptions }, use) => {
			contextOptions.storageState = stateFile;
			contextOptions.baseURL = urls.BASE_URL;
			await use(contextOptions);
		},
		page: async ({ page }, use) => {
			await page.goto("");
			await use(page);
		},
		helloWorldUi: async ({ page }, use) => {
			const domHandlerFactory = new HelloWorldDomHandlerFactory(page);
			const invokerFactory = new HelloWorldInvokerFactory(page, domHandlerFactory);
			const asserterFactory = new HelloWorldAsserterFactory(page, domHandlerFactory);

			await use({
				invoke: {
					login: invokerFactory.loginInvoker,
					product: invokerFactory.productInvoker,
				},
				assert: {
					login: asserterFactory.loginAsserter,
					product: asserterFactory.productAsserter,
					cart: asserterFactory.cartContentsAsserter,
				},
			});
		},
	});
}
