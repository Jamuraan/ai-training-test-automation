# AI Specialisatie: Test Automation

Ontdek hoe AI testautomatisering slimmer, sneller en effectiever maakt. In deze praktische training leren testautomatiseerders hoe zij AI-tools kunnen inzetten om hun dagelijkse werkzaamheden te versnellen, repetitieve taken te verminderen en de kwaliteit van hun testautomatisering te verhogen.

## Over deze training

**Niveau:** AI Bedreven (Toepassen in je rol)
**Duur:** 3-4 uur
**Format:** Mix van theorie en praktische hands-on oefeningen

Door middel van hands-on oefeningen ervaren deelnemers direct hoe AI hen ondersteunt bij het ontwerpen, ontwikkelen en onderhouden van geautomatiseerde tests.

## Leeruitkomsten

Na het volgen van deze training kun je:

- AI effectief inzetten in test automation workflows
- AI gebruiken om testscripts sneller te schrijven en onderhouden en test-data makkelijker te genereren
- Repetitieve taken automatiseren met AI-assistentie
- De kwaliteit van geautomatiseerde tests verbeteren met betere testdekking, snellere foutdetectie en analyse

## Voorvereisten

- **Ervaring:** Medior level test automation professionals

- **Vereiste kennis:**
  - AI
    - Certificaat Nationale AI introductie **of**
    - Cerios AI Basistraining (of “Werken met Generatieve AI”)
  - Basis JavaScript of TypeScript
  - Git (versiecontrol)
  - Ervaring met IDE (VS Code aanbevolen)
- **Vereiste tools:**
  - Een IDE (bij voorkeur Visual Studio Code)
  - GitHub Copilot Pro (**_betaald_ abonnement!**)
  - Git
  - Node.js

## Hoe start je?

1. Volg de [Installatie & Setup](#installatie--setup) stappen hieronder
2. Begin met de eerste module (**opdracht-1-test-case-generation**) in [`docs/`](docs/)
3. Volg per module het bijbehorende `opdracht-<nummer>.md` bestand voor de opdracht
4. Werk de hands-on oefeningen stap voor stap af
5. Experimenteer en verken AI mogelijkheden!
6. Vraag je trainers om hulp en advies

## Installatie & Setup

### 1. Clone de repository

```bash
git clone <repository-url>
cd ai-training-test-automation
```

### 2. Opdrachtomgeving installatie

Volg de **Installatie** instructies in [`docs/SETUP.md`](docs/SETUP.md) in de root van het project

### 3. GitHub Copilot Pro activeren

- Zorg voor een **actief GitHub Copilot Pro abonnement**
- Verificatie in VS Code: Extensions → GitHub Copilot → Sign in

### 4. Configureer je IDE

- Open het project in VS Code
- Installeer de aanbevolen extensions (automatisch gevraagd)

## Modulen & Opdrachten

| #   | Module                           | Categorie                       | Beschrijving                                                        |
| --- | -------------------------------- | ------------------------------- | ------------------------------------------------------------------- |
| 1   | Test case generation             | Codeontwikkeling & refactoring  | Automatisch testscripts genereren met AI                            |
| 2   | Test Data & Fixtures             | Testing & QA                    | AI-assisted test data generatie                                     |
| 3   | Code explanation                 | Codeontwikkeling & refactoring  | Complexe testcode begrijpelijk maken met AI-uitleg en context       |
| 4   | Error handling & debugging       | Codeontwikkeling & refactoring  | Fouten sneller opsporen, verklaren en oplossen met AI-ondersteuning |
| 5   | Custom X-path generation         | Testing & QA                    | Betrouwbare en onderhoudbare XPath-selectors genereren met AI       |
| 6   | Review & Summarize documentation | Documentatie & Kennismanagement | Technische documentatie laten analyseren en samenvatten met AI      |
| 7   | Migration Support (Bonus!)       | Codeontwikkeling & refactoring  | Complexe migraties uitvoeren en ondersteunen met behult van AI      |

## Trainers

- Pavlo Chigishev
- Nichal Joosse

**Course contributors:**

- Pascal de Beer
- Jason Tuscano

## Structuur Repository

Alle modules delen één opdrachtomgeving in de root van het project. De opdrachten staan in [`/docs`](docs/) als `.md` bestanden.

```
ai-training-test-automation/
├── sparta/            # Het SPARTA-testframework (fixtures + ui/hello-world)
├── tests/             # end2end/, setup/ en framework-unit-tests/
├── configuration/     # env-vars (urls, testgebruikers)
├── .auth/             # Test-user provider + opgeslagen auth-states
├── docs
|  ├── opdracht-1-test-case-generation.md         # Opdracht module 1
|  ├── ...                                        # Modules 2 t/m 6
|  ├── opdracht-7-migration-support.md            # Opdracht module 7
├── AGENTS.md          # Framework-regels voor AI-agents
├── COURSE.md          # Dit document
├── README.md          # Installatie & uitleg van de opdrachtomgeving
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

## Benodigde Abonnementen & Licenties

- **GitHub Copilot Pro** - €10/maand (verplicht, voor 1 maand)
- **VS Code** - Gratis
- **Playwright** - Gratis

## Tips voor succesvol leren

- Zet GitHub Copilot (Of een andere AI-tool) in als je AI assistent, niet als vervanging voor kritisch denken
- Experimenteer met verschillende prompts om betere resultaten te krijgen
- Lees gegenereerde code en andere wijzigingen altijd kritisch door voordat je het gebruikt en accepteert
- Deel je bevindingen en learnings met collega's

## Licentie

Dit trainingsmateriaal is beschikbaar voor gebruik alleen binnen de Cerios Academy.

---

**Veel succes met de training!**
