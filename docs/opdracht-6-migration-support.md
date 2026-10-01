# 📝 Module 6 - Testframework Migratie: Playwright naar Cypress

> **Let op:** dit is een **bonusopdracht**. Dit is
> een mooie uitdaging als je wilt ervaren hoe AI je kan helpen bij een grote, complexe
> refactor-taak zoals een volledige framework-migratie.

**Assignment uitleg:** Tot nu toe liet je AI vooral **binnen** de bestaande opdrachtomgeving (Playwright-framework)
werken. In deze opdracht ga je een stap verder: je laat AI een compleet nieuw testframework
opzetten in een andere tool, gebaseerd op het bestaande. Zo'n migratie is te groot en te
risicovol om zomaar in één keer te laten "vrij bouwen" — daarom werk je in drie stappen: eerst
laat je AI een **migratieplan** opstellen, dan stelt de AI **verduidelijkende vragen**, en pas
na jouw **akkoord** voert de AI het plan uit.

## Opdracht

1. Vraag je AI-tool (in **Plan mode!**) om eerst een migratieplan op te stellen
   voor het migreren van het huidige Playwright-testframework naar **Cypress**, zonder meteen
   code te schrijven. Probeer wat krachtigere modellen uit, bijvoorbeeld `Claude Sonnet 5`.
2. Beantwoord de verduidelijkende vragen die de AI stelt (zoals over scope, welke
   mappen wel/niet meemigreren, npm-scripts, etc.).
3. Bekijk het plan kritisch en geef pas akkoord als je het logisch en compleet vindt.
4. Laat de AI het plan daarna uitvoeren in een nieuwe, aparte map genaamd `migration`, zodat
   het bestaande Playwright-project onaangeroerd blijft.
5. Controleer het resultaat: draait het nieuwe Cypress-project, en slagen de gemigreerde
   tests?

> **Hint:** Vraag expliciet om alleen Playwright-gerelateerde bestanden mee te nemen (configs,
> `tests/`, `sparta/`, `.auth/`, `configuration/`) en om documentatie- en
> opdracht-gerelateerde bestanden (zoals `docs/`, `README.md`, `AGENTS.md`) juist over te
> slaan.

> **Hint:** Vraag de AI om dezelfde architectuur (DomHandlers, Invokers, Asserters) en
> vergelijkbare npm-commando's aan te houden, zodat het nieuwe project net zo herkenbaar en
> onderhoudbaar is als het origineel.

## Aanbevolen prompt

Je mag AI ook in het Engels prompten, bijvoorbeeld:

```
You are an experienced STED and Test automation engineer. Your goal is to perform a test framework migration, from Playwright to Cypress. For that you have to create a separate folder, called `migration`. Take into account only files and folders related to Playwright. Like configs, tests, the sparta directory, `.auth`, configuration, etc. The resulting project in the migration folder should be a Cypress test framework with similar tests, similar test architecture with asserters, domhandlers and invokers. For tests you can migrate end2end, framework-unit-tests and setup. Omit the `docs` folder and and everything related to assignments. Omit the main README file, the AGENTS.md etc. The resulting project should work with Typescript and have similar npm commands and dependancies to the original one. If you can, try running tests in the migrated cypress project. Do all necessary checks. Ask any clarifying questions if needed.
```

## Verwachte uitkomst

Een werkend Cypress-testproject in de map `migration/`, met een architectuur die vergelijkbaar
is met SPARTA (DomHandlers, Invokers, Asserters), waarin de gemigreerde tests slagen.

---

**Veel succes met de bonusopdracht!**
