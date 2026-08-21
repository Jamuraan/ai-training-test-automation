# 📝 Module 2 - Test Data & Fixtures

**Assignment uitleg:** Copilot en andere AI-tools kunnen niet alleen tests schrijven, maar ook slimme, herbruikbare testdata genereren. In deze opdracht laat je de AI een set met valide en invalide testgegevens bouwen die past binnen het bestaande Cerios SPARTA-framework. Het doel is niet alleen om “wat dummy data” te maken, maar om testdata te ontwerpen die logisch, herbruikbaar en onderhoudbaar is in echte testautomatisering.

De AI moet daarbij rekening houden met de bestaande projectstructuur en de regels van het framework. De testdata moet niet in een losse, ad hoc file belanden, maar in de juiste SPARTA-laag, zodat je later meerdere tests hierop kunt bouwen zonder dat de architectuur breekt.

## Opdracht

Vraag je AI-tool (kan in **Plan mode**) het volgende te bouwen:

1. **Een set met geldige testdata** voor een happy-path flow, bijvoorbeeld:
   - geldige gebruikersgegevens;
   - realistische adresgegevens zoals voornaam, achternaam, straat, postcode, plaats en land;
   - minimaal één of meerdere producten die logisch in de winkelwagen passen;
   - een volledig en consistent orderrecord dat in meerdere tests kan worden hergebruikt.

2. **Een tweede set met ongeldige of incomplete testdata** die opzettelijk foutieve waarden bevat, bijvoorbeeld:
   - ontbrekende voornaam of achternaam;
   - inconsistente of incompleet productomschrijving;
   - een scenario dat de app niet verder laat gaan en een duidelijke validatiemelding toont.

3. **Een herbruikbare data-structuur binnen de bestaande testarchitectuur**, zodat de AI de data niet in een losse, totaal andere structuur plaatst. De data moet passen bij het bestaande project, bijvoorbeeld:
   - type-veilige waarden in enums;
   - kleine helper- of fixture-objecten voor testgebruikers of adresdata;
   - data die direct kan worden gebruikt in meerdere end-to-end tests zonder onnodige duplicatie.

4. **Een kleine reeks concrete scenario’s** die de AI moet kunnen genereren, bijvoorbeeld:
   - positieve checkout-gegevens;
   - negatieve checkout-gegevens;
   - grenswaarden voor postcode, naam of land indien van toepassing;
   - meerdere productcombinaties in de winkelwagen.

Vraag de AI expliciet om deze data en fixtures binnen de **bestaande SPARTA-teststructuur** te bouwen, zodat alles logisch past in het framework en niet in een compleet andere structuur belandt.

> **Hint:** Geef de AI context door te vertellen dat deze opdracht draait om **testdata, fixtures en herbruikbare domeinwaarden** en dat alles binnen het bestaande SPARTA-framework moet blijven.
>
> **Hint:** Je kan extra context meegeven door relevante bestanden te slepen naar het tekstveld van Copilot of een andere AI-tool, bijvoorbeeld:
>
> - [sparta/ui/hello-world/enums/products.ts](sparta/ui/hello-world/enums/products.ts)
> - [sparta/fixtures/hello-world-fixture.ts](sparta/fixtures/hello-world-fixture.ts)

## Wat je van de AI verwacht

De AI moet niet alleen “wat random data” genereren, maar de data op een slimme en structurele manier inzetten. Je verwacht een resultaat dat voldoet aan deze criteria:

- de data is **herbruikbaar** in meerdere tests;
- de data is **realistisch** en past bij de business rules van de app;
- de data is **consistent** en logisch opgebouwd;
- de data past **in de juiste framework-laag** en volgt de architectuurregels;
- de AI houdt rekening met **validatie en edge cases**, niet alleen met het happy path.

## Aanbevolen prompt

Gebruik een prompt in de stijl van deze opdracht:

> Werk in Plan mode en genereer binnen het bestaande SPARTA-framework een herbruikbare set testdata voor een checkout-flow. Maak een positieve dataset en een negatieve dataset voor adresvalidatie, gebruik de bestaande architectuur en mapstructuur, en respecteer alle regels in tests/framework-unit-tests en AGENTS.md. De output moet herbruikbaar zijn in Playwright-tests, zonder losse, ongeorganiseerde mock-data in een verkeerde map te plaatsen. Geef me concrete bestanden en data-structuren die binnen SPARTA passen.

Je kunt de AI ook expliciet vragen om:

- meerdere validatiegevallen te genereren;
- verschillende edge cases te noemen;
- een korte uitleg te geven waarom elke waarde relevant is;
- de data te plaatsen in de juiste SPARTA-lagen in plaats van alleen in de spec-file.

---

**Veel succes met de opdracht!**
