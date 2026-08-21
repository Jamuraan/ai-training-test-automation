# SPARTA Architecture — Agent Guide

> **Audience:** AI coding agents working in this repository and fulfilling the assignments in the `MODULE-*.md` files.
> **Purpose:** Understand the SPARTA test architecture so you generate code that fits the
> layering rules — which are **enforced by unit tests** in `tests/framework-unit-tests/`.
> A change that violates a layer rule will fail CI even if the end-to-end tests pass.

**SPARTA** = **S**imply **P**owerful **A**utomated **R**egression **T**est **A**rchitecture.
It is a Playwright test framework built on a **Page Object Model** split into four
single-responsibility roles, wired together with **Factory** + **Facade** + **Command**
patterns so that test files read as plain business language.

---

## 1. The four roles

Every UI page/component is modeled with up to four kinds of file. You create only the ones
you need — a page might have just an asserter, or just an invoker.

| Role           | Folder / suffix                 | Responsibility                                                                                                  | May import                                        |
| -------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| **DomHandler** | `dom-handlers/*-dom-handler.ts` | Holds Playwright `Locator` definitions and the rawest element access. The single source of truth for selectors. | **Nothing** from the SPARTA UI layers (leaf node) |
| **Invoker**    | `invokers/*-invoker.ts`         | Performs **actions** (click, fill, navigate). The "Command" layer.                                              | DomHandlers only                                  |
| **Asserter**   | `asserters/*-asserter.ts`       | Performs **verifications** (`expect(...)`).                                                                     | DomHandlers only                                  |
| **Enum**       | `enums/*.ts`                    | Pure type-safe data (product names, roles). No logic.                                                           | (data only)                                       |

### The dependency rule (hard constraint)

```
Invoker  ─┐
          ├──►  DomHandler  ──►  (nothing)
Asserter ─┘
```

- **DomHandlers are leaves.** They must NOT import invokers, asserters, or other DomHandlers.
- **Invokers and Asserters** depend on DomHandlers only — never on each other, never on invokers/asserters of other pages.
- Selectors live **only** in DomHandlers. An invoker or asserter must never call `page.locator(...)`; it reads a `Locator` off its injected DomHandler.

This is verified by [`tests/framework-unit-tests/ui-architecture.spec.ts`](tests/framework-unit-tests/ui-architecture.spec.ts)
via `allowedDependencies`. Adding an import that crosses a layer boundary breaks that test.

---

## 2. Directory layout (as it actually is on disk)

> The [`README.md`](README.md) documents this same structure — keep the two in sync if either changes.

```
ai-training-test-automation/
├── sparta/
│   ├── fixtures/                          # Wiring: factories + the Playwright fixture
│   │   ├── hello-world-fixture.ts         # Entry point tests import (uiTest)
│   │   ├── hello-world-dom-handler-factory.ts
│   │   ├── hello-world-invoker-factory.ts
│   │   └── hello-world-asserter-factory.ts
│   └── ui/
│       └── hello-world/                   # One "UI app" (a self-contained target app)
│           ├── dom-handlers/  *-dom-handler.ts
│           ├── invokers/      *-invoker.ts
│           ├── asserters/     *-asserter.ts
│           └── enums/         *.ts
├── tests/
│   ├── end2end/                           # Actual test cases (*.spec.ts)
│   ├── setup/                             # Auth/storage-state setup (*.setup.ts)
│   └── framework-unit-tests/              # Tests that police the architecture itself
├── configuration/                         # env-vars (urls, etc.)
├── .auth/                                 # Test-user provider + stored auth states
├── tsconfig.json                          # Path aliases (see below)
└── playwright.config.ts
```

### Path aliases (from `tsconfig.json`)

Use these; do not write deep relative imports across roles.

| Alias               | Resolves to                      |
| ------------------- | -------------------------------- |
| `@fixtures/*`       | `./sparta/fixtures/*`            |
| `@hello-world-ui/*` | `./sparta/ui/hello-world/*`      |
| `@configuration/*`  | `./configuration/*`              |
| `@auth/*`           | `./.auth/*`                      |
| `@common/*`         | `./sparta/common/*`              |
| `@framework/*`      | `./tests/framework-unit-tests/*` |

---

## 3. How it wires together (the flow)

```
test (*.spec.ts)
   │  imports uiTest from @fixtures/hello-world-fixture
   ▼
hello-world-fixture.ts  ── Playwright fixture "helloWorldUi"
   │  builds one DomHandlerFactory, then Invoker & Asserter factories
   ▼
Factories  ── lazily construct & cache each Invoker/Asserter/DomHandler
   │  (inject the shared DomHandler into invokers & asserters)
   ▼
Invokers / Asserters  ── call methods on injected DomHandlers
   ▼
DomHandlers  ── own the Locators
```

1. **`hello-world-fixture.ts`** extends Playwright's `test` and exposes a single fixture
   object `helloWorldUi` with two facades:
   - `helloWorldUi.invoke.<page>` → an invoker
   - `helloWorldUi.assert.<page>` → an asserter
2. It builds a `HelloWorldDomHandlerFactory` first, then passes it into the invoker and
   asserter factories so all three layers share the same `Page` and DomHandler instances.
3. **Factories** lazily instantiate and memoize each object (`this._x ??= new X(...)`), and
   inject the DomHandler the invoker/asserter needs.
4. `uiTest(role)` selects a test user (via `TestUserProvider`) and loads its stored auth
   state, so tests start already authenticated when needed.

### What a test looks like

Tests use the **Arrange / Act / Assert** shape and read as business language — no Playwright
API, no selectors:

```typescript
import { uiTest } from "@fixtures/hello-world-fixture";
import { Products } from "@hello-world-ui/enums/products";

uiTest().describe("Place products in cart", () => {
	uiTest()("should add products to the cart", async ({ helloWorldUi }) => {
		// Arrange
		await helloWorldUi.invoke.login.navigateToSauceDemo();
		// Act
		await helloWorldUi.invoke.product.selectProduct(Products.Backpack);
		await helloWorldUi.invoke.product.selectProduct(Products.RedTShirt);
		// Assert
		await helloWorldUi.assert.product.expectCartCountToBe(2);
	});
});
```

`uiTest(Role.Anonymous)` yields an unauthenticated test; `uiTest()` defaults to `Role.User`.

---

## 4. Rules enforced by the framework unit tests

These live in `tests/framework-unit-tests/`. Treat them as a lint spec — generated code must
satisfy all of them.

**`ui-architecture.spec.ts`**

- Layer dependencies must match the table above (Asserter→DomHandler, Invoker→DomHandler, DomHandler→nothing).
- A UI app under `sparta/ui/<app>/` must not import files from another UI app. Keep apps isolated.

**`sparta-files.spec.ts`**

- All filenames in `sparta/` must be **kebab-case** (`login-dom-handler.ts`, not `LoginDomHandler.ts`).
- Only `.ts` and `.json` files are allowed in `sparta/`.
- Suffix conventions: invokers end `-invoker.ts`, asserters end `-asserter.ts`, services end `-service.ts`.

**`test-files.spec.ts`**

- **Test files (`tests/**/\*.spec.ts`, excluding framework-unit-tests) must NOT import `@playwright/test` directly.** Go through SPARTA (`uiTest` and the invoker/asserter facades) instead.
- No `*.test.ts` files — use `*.spec.ts`.
- Test filenames must be kebab-case, ending in `.spec.ts` or `.setup.ts`.

> Only fixtures, factories, DomHandlers, and the framework-unit-tests may import
> `@playwright/test`. Test cases never do.

---

## 5. Recipe: add support for a new page (e.g. `Checkout`)

Create only the files you need, then register them in the factories and fixture.

1. **DomHandler** — `sparta/ui/hello-world/dom-handlers/checkout-dom-handler.ts`
   Define `Locator`s in the constructor from a `Page`. No cross-layer imports.
2. **Invoker** (if actions needed) — `sparta/ui/hello-world/invokers/checkout-invoker.ts`
   Constructor takes the `CheckoutDomHandler` (and `Page` only if it navigates). Actions call
   locators on the DomHandler.
3. **Asserter** (if verifications needed) — `sparta/ui/hello-world/asserters/checkout-asserter.ts`
   Constructor takes the `CheckoutDomHandler`. Methods use `expect(...)`.
4. **Enum** (if constants needed) — `sparta/ui/hello-world/enums/checkout.ts`.
5. **Register in factories** (`sparta/fixtures/`):
   - Add a lazy getter in `hello-world-dom-handler-factory.ts`.
   - Add a lazy getter in `hello-world-invoker-factory.ts` and/or `hello-world-asserter-factory.ts`,
     passing in the DomHandler from the DomHandler factory.
6. **Expose in the fixture** (`hello-world-fixture.ts`): add the new invoker/asserter to the
   `HelloWorldFixtures` type and to the `helloWorldUi` object under `invoke` / `assert`.

After that, a test reaches it as `helloWorldUi.invoke.checkout.*` / `helloWorldUi.assert.checkout.*`.

---

## 6. Quick do / don't for agents

**Do**

- Put every selector in a DomHandler; reference it from invokers/asserters.
- Keep actions in invokers, verifications in asserters.
- Use the `@`-aliases for imports.
- Name files kebab-case with the correct role suffix.
- Write tests in Arrange/Act/Assert using only `uiTest` + the `helloWorldUi` facade.

**Don't**

- Import `@playwright/test` in a `*.spec.ts` test case.
- Call `page.locator(...)` outside a DomHandler.
- Make a DomHandler import an invoker/asserter/another DomHandler.
- Cross between UI apps under `sparta/ui/`.
- Mix actions and assertions in one class.

---

## 7. Running the tests

```bash
npm install
npm test               # end-to-end tests    (project: hello-world)
npm run test:framework # architecture tests  (project: sparta-framework-tests)
npm run test:headed    # e2e tests in a headed browser
npm run report         # open the Playwright HTML report
npm run compile        # tsc --noEmit type check
npm run lint           # oxlint (type-aware)
```

`npm test` runs only the e2e specs. If you generated or edited SPARTA code, also run
`npm run test:framework` and make sure it passes — those framework-unit-tests are the
contract for this architecture.
