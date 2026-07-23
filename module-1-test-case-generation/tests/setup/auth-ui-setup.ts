import { Role, TestUser, TestUserProvider } from "@auth/test-user-provider";
import { uiTest as setup } from "@fixtures/hello-world-fixture";
import { LoginDomHandler } from "@hello-world-ui/dom-handlers/login-dom-handler";
import { LoginInvoker } from "@hello-world-ui/invokers/login-invoker";
import { Browser, BrowserContextOptions } from "@playwright/test";

setup(Role.Anonymous)("authenticate and store user states", async ({ browser, contextOptions }) => {
	await loginAndSaveStorageState(browser, contextOptions, TestUserProvider.getTestUser(Role.User));
});

async function loginAndSaveStorageState(browser: Browser, contextOptions: BrowserContextOptions, testUser: TestUser) {
	const context = await browser.newContext(contextOptions);
	const page = await context.newPage();

	const loginDomHandler = new LoginDomHandler(page);
	const loginInvoker = new LoginInvoker(page, loginDomHandler);

	await loginInvoker.login(testUser.username!, testUser.password!);

	await context.storageState({ path: testUser.authFileUi });
	await context.close();
}
