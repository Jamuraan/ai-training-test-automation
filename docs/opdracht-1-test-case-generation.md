# 📝 Module 1 - Test Case Generation

**Assignment uitleg:** Copilot en andere AI-tools hebben verschillende modes, waaronder de geweldige **Plan Mode**. In deze mode maak je eerst een plan voor het schrijven van nieuwe code of het aanpassen van bestaande code. De AI-agent stelt vragen om zaken te verduidelijken, en zo itereer je samen door een plan heen (dat als het goed is steeds beter wordt). Ben je blij met het plan en heb je het gevoel dat de AI begrijpt wat je wilt wijzigen, dan ga je van start door **"Start Implementation"** te selecteren.

## Opdracht

Zet je Copilot (of een andere AI-tool) in **Plan mode** en vraag hem het volgende te bouwen:

1. **Een "happy path"-test** die:
   - producten in de winkelwagen gooit;
   - de winkelwagen opent en de artikelen controleert;
   - op de **Checkout**-knop klikt;
   - de adresgegevens vult met dummy data en op **Continue** drukt;
   - het besteloverzicht controleert en op **Finish** drukt;
   - daarna controleert of er een **bedankpagina** verschijnt.

2. **Een tweede test** die opzettelijk één adresgegeven **niet** invult, en vervolgens controleert dat:
   - de pagina niet verder kan;
   - er een duidelijke **validatiemelding** verschijnt die uitlegt waarom je niet verder kunt.

Vraag de AI expliciet om beide tests binnen de **bestaande SPARTA-teststructuur** te maken, zodat ze passen in het framework en niet in een compleet andere structuur belanden.

> **Hint:** Geef de AI context door te vertellen waar de framework-unit-tests staan (`tests/framework-unit-tests/`). Die helpen hem om binnen het framework goede tests te maken — het zijn een soort _guard rails_ die voorkomen dat hij iets bouwt in een totaal andere structuur. We willen het eigen Cerios **SPARTA**-framework aanhouden.

> **Hint:** Wijs de AI op de [`AGENTS.md`](AGENTS.md). Daarin staat beschreven hoe agents SPARTA-tests moeten schrijven en waar ze zich aan moeten houden.

> **Hint:** Je kan extra context meegeven door een bestand te slepen naar het tekst veld van Copilot (of een andere AI-tool).
