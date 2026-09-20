# Opdrachtomgeving klaarzetten

Dit project is de opdrachtomgeving voor vrijwel **alle modules** van de AI-cursus. Je werkt in een compleet, werkend Playwright-testframework (het Cerios **SPARTA**-framework, **S**imply **P**owerful **A**utomated **R**egression **T**est **A**rchitecture) en gaat AI-tools inzetten om nieuwe end-to-end tests te schrijven die binnen dit framework passen, test-data laten genereren, code en errors uitleggen.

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

## ✅ Voordat je begint

Zorg dat het project werkt vóórdat je aan de eerste opdracht begint. Draai **beide** testsuites en controleer dat ze groen zijn:

```bash
npm test               # de UI end-to-end tests
npm run test:framework # de framework-unit-tests (de guard rails)
```

Werken beide? Dan staat je omgeving goed en kun je met een gerust hart de AI zijn werk laten doen.
Voor meer informatie over de structuur, architectuur etc check deze doc: [`FRAMEWORK.md`](../FRAMEWORK.md)

---

## Bij vragen of problemen met installatie

**Vraag** onze trainers om hulp! Succes!
