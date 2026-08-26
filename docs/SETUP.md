# Opdrachtomgeving klaarzetten

Dit project is de opdrachtomgeving voor **alle modules** van de AI-cursus. Je werkt in een compleet, werkend Playwright-testframework (het Cerios **SPARTA**-framework, **S**imply **P**owerful **A**utomated **R**egression **T**est **A**rchitecture) en gaat AI-tools inzetten om nieuwe end-to-end tests te schrijven die binnen dit framework passen, test-data laten genereren, code en errors uitleggen.

Het framework is gebouwd rond een **Page Object Model (POM)** dat is opgesplitst met de **Facade**- en **Command**-patronen, zodat testbestanden lezen als gewone bedrijfstaal (business language) zonder Playwright-code of selectors.

---

## 🚀 Installatie

Volg alle stappen om het project op te zetten:

1. **Installeer de dependencies**:

   ```bash
   npm install
   ```

2. **Installeer de Playwright-browsers** (eenmalig, nodig om de UI-tests te draaien):

   ```bash
   npx playwright install
   ```

3. **Maak je environment-bestand aan**. Kopieer `.env.example` naar `.env`; hierin staan de `BASE_URL` en de testgebruikers:

   ```bash
   cp .env.example .env
   ```

4. **Draai de UI-tests** (de end-to-end tests tegen de applicatie):

   ```bash
   npm test              # end-to-end tests (project: hello-world)
   npm run test:headed   # zelfde tests, maar in een zichtbare browser
   ```

5. **Draai de framework-unit-tests** (de tests die de SPARTA-architectuur zelf bewaken):

   ```bash
   npm run test:framework
   ```

6. **Om het rapport** na een testrun **te bekijken**:

   ```bash
   npm run report
   ```

> De framework-unit-tests zijn geen tests van de applicatie, maar van het framework: ze controleren of alle code zich aan de SPARTA-regels houdt (mapindeling, naamgeving, laag-afhankelijkheden). Ze vormen de _guard rails_ van dit project.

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
| `@auth/*`           | `./.auth/*`                 |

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

---

## ✅ Voordat je begint

Zorg dat het project werkt vóórdat je aan de eerste opdracht begint. Draai **beide** testsuites en controleer dat ze groen zijn:

```bash
npm test               # de UI end-to-end tests
npm run test:framework # de framework-unit-tests (de guard rails)
```

Werken beide? Dan staat je omgeving goed en kun je met een gerust hart de AI zijn werk laten doen.

---

## Bij vragen of problemen met installatie

**Vraag** onze trainers om hulp! Succes!
