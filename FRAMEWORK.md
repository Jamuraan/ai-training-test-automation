# Het SPARTA-framework: architectuur, informatie, structuur

---

## 📁 Directory Structure

```
ai-training-test-automation/
├── sparta/
│   ├── fixtures/                          # Bedrading: factories + de Playwright-fixture
│   │   ├── hello-world-fixture.ts         # Entry point die tests importeren (uiTest)
│   │   ├── hello-world-dom-handler-factory.ts
│   │   ├── hello-world-invoker-factory.ts
│   │   └── hello-world-asserter-factory.ts
│   └── ui/
│       └── hello-world/                   # Eén "UI-app" (een op zichzelf staande doelapplicatie)
│           ├── dom-handlers/  *-dom-handler.ts   # Locator-definities
│           ├── invokers/      *-invoker.ts       # Acties op de pagina
│           ├── asserters/     *-asserter.ts      # Verificaties van de paginastatus
│           └── enums/         *.ts               # Type-veilige testdata
├── tests/
│   ├── end2end/                           # De echte testcases (*.spec.ts)
│   ├── setup/                             # Auth/storage-state setup (*.setup.ts)
│   └── framework-unit-tests/              # Tests die de architectuur zelf bewaken
├── configuration/                         # env-vars (urls, testgebruikers)
├── docs/                                  # opdrachten van de training
├── .auth/                                 # Test-user provider + opgeslagen auth-states
├── playwright.config.ts
└── package.json
```

### Path-aliassen

Gebruik deze aliassen in imports; schrijf géén diepe relatieve paden tussen de lagen.

| Alias               | Verwijst naar               |
| ------------------- | --------------------------- |
| `@fixtures/*`       | `./sparta/fixtures/*`       |
| `@hello-world-ui/*` | `./sparta/ui/hello-world/*` |
| `@configuration/*`  | `./configuration/*`         |
| `@auth/*`           | `./.auth/*`                      |
| `@common/*`         | `./sparta/common/*`              |
| `@framework/*`      | `./tests/framework-unit-tests/*` |

---

## 🏗 Architectuur

Elke UI-pagina of -component wordt gemodelleerd met maximaal vier soorten bestand. Je maakt alleen aan wat je nodig hebt — soms heb je alleen een asserter nodig, soms alleen een invoker.

1. **DomHandler** (`dom-handlers/*-dom-handler.ts`)
   - **Verantwoordelijkheid**: houdt de `Locator`-definities vast en de meest basale elementtoegang. Dé enige bron van selectors.
   - **Regel**: minimale logica. Mag **niets** uit de andere SPARTA-lagen importeren (het is een leaf node).

2. **Invoker** (`invokers/*-invoker.ts`)
   - **Verantwoordelijkheid**: voert **acties** uit (klikken, typen, navigeren). De "Command"-laag.
   - **Regel**: gebruikt uitsluitend een DomHandler om elementen te vinden. Bevat de businesslogica voor _acties_.

3. **Asserter** (`asserters/*-asserter.ts`)
   - **Verantwoordelijkheid**: verifieert de status van de pagina (`expect(...)`).
   - **Regel**: gebruikt uitsluitend een DomHandler. Bevat de businesslogica voor _verificaties_.

4. **Enum** (`enums/*.ts`)
   - **Verantwoordelijkheid**: definieert constanten en domeinwaarden (productnamen, rollen).
   - **Regel**: geen logica. Puur type-veilige data.

### De afhankelijkheidsregel (harde constraint)

```
Invoker  ─┐
          ├──►  DomHandler  ──►  (niets)
Asserter ─┘
```

- **DomHandlers zijn leaves.** Ze mogen géén invokers, asserters of andere DomHandlers importeren.
- **Invokers en Asserters** hangen alleen van DomHandlers af — nooit van elkaar, en nooit van invokers/asserters van andere pagina's.
- Selectors staan **alleen** in DomHandlers. Een invoker of asserter roept nooit `page.locator(...)` aan; hij leest een `Locator` van zijn geïnjecteerde DomHandler.

### Hoe alles aan elkaar hangt

```
test (*.spec.ts)
   │  importeert uiTest uit @fixtures/hello-world-fixture
   ▼
hello-world-fixture.ts  ── Playwright-fixture "helloWorldUi"
   │  bouwt één DomHandlerFactory, daarna de Invoker- & Asserter-factories
   ▼
Factories  ── construeren & cachen elke Invoker/Asserter/DomHandler
   │  (injecteren de gedeelde DomHandler in invokers & asserters)
   ▼
Invokers / Asserters  ── roepen methodes aan op geïnjecteerde DomHandlers
   ▼
DomHandlers  ── bezitten de Locators
```

De fixture stelt één object `helloWorldUi` beschikbaar met twee facades:

- `helloWorldUi.invoke.<pagina>` → een invoker (een actie)
- `helloWorldUi.assert.<pagina>` → een asserter (een verificatie)

Een test gebruikt de vorm **Arrange / Act / Assert** en leest als bedrijfstaal — geen Playwright-API, geen selectors:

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
