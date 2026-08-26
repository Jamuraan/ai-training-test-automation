# 📝 Module 3 - Code Explanation

**Assignment uitleg:** Niet alle code is in één oogopslag te begrijpen — zeker niet als je
nieuw bent in een project, of als je tegen een stukje code aanloopt dat meerdere design
patterns combineert. Copilot en andere AI-tools zijn erg goed in het **uitleggen** van code:
ze kunnen regel voor regel toelichten wat er gebeurt, welke patronen er gebruikt worden en
waarom de code zo is opgebouwd. Dat maakt AI een krachtig hulpmiddel bij onboarding,
code review en het werken met legacy- of framework-code die je nog niet kent.

In deze opdracht ga je de AI gebruiken om een stuk code uit te leggen dat op het eerste
gezicht best verwarrend kan zijn: de functie `setupUiTestFixture` in
[sparta/fixtures/hello-world-fixture.ts](../sparta/fixtures/hello-world-fixture.ts). Deze
functie combineert meerdere concepten (Playwright fixtures, factories, storage state) in
een paar regels code, en is daarmee een goed voorbeeld om te oefenen met AI-gestuurde
codeuitleg.

## Opdracht

Vraag je AI-tool het volgende uit te leggen over `setupUiTestFixture`:

1. **Een regel-voor-regel uitleg** van wat de functie doet:
   - waarom `base.extend<HelloWorldFixtures>({...})` gebruikt wordt;
   - wat `contextOptions.storageState` en `contextOptions.baseURL` precies beïnvloeden;
   - waarom `page.goto("")` als eerste stap wordt uitgevoerd;
   - waarom de factories (`HelloWorldDomHandlerFactory`, `HelloWorldInvokerFactory`,
     `HelloWorldAsserterFactory`) binnen de `helloWorldUi`-fixture worden aangemaakt in
     plaats van daarbuiten.

2. **Een uitleg van de toegepaste design patterns**: welke patronen herken je hier (Factory,
   Facade), en hoe hangen die samen met de rollen DomHandler, Invoker en Asserter?

3. **Een uitleg van de "waarom" achter de architectuur**: wat zou er misgaan (welke regel
   zou breken) als een test rechtstreeks een DomHandler zou gebruiken in plaats van via
   `helloWorldUi.invoke`/`helloWorldUi.assert`? Laat de AI verwijzen naar de
   dependency-regel die wordt afgedwongen door
   [tests/framework-unit-tests/ui-architecture.spec.ts](../tests/framework-unit-tests/ui-architecture.spec.ts).

4. **Een korte samenvatting in gewone taal** (3-5 zinnen) die je zou kunnen delen met een
   nieuwe collega die deze functie voor het eerst ziet en nog geen ervaring heeft met
   Playwright of SPARTA.

> **Hint:** Selecteer de functie `setupUiTestFixture` in de editor voordat je je vraag stelt
> — zo weet de AI precies over welk stuk code je het hebt.

## Aanbevolen prompts

Gebruik (of pas aan) een van onderstaande prompts:

- "Leg de functie `setupUiTestFixture` in sparta/fixtures/hello-world-fixture.ts regel voor
  regel uit, alsof ik nieuw ben in dit project."
- "Welke design patterns worden hier toegepast (bijvoorbeeld Factory of Facade), en waarom
  is daarvoor gekozen in plaats van een simpelere aanpak?"
- "Vat `setupUiTestFixture` samen in 3 tot 5 zinnen voor een nieuwe collega zonder
  Playwright-ervaring."

---

**Veel succes met de opdracht!**
