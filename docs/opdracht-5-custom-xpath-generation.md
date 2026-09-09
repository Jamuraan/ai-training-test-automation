# 📝 Module 5 - Custom Xpath Generation - 30 minuten

**Assignment uitleg:** Oefen met het maken van custom Xpath selectors voor een realistisch opgebouwde webapplicatie.
AI mag helpen met genereren, verbeteren en uitleggen, maar je controleert altijd zelf of de Xpath uniek, logisch en robuust is.

## Opdracht

Open `xpath/pagina1_home.html` direct in de geïntegreerde browser van VS Code of kies je eigen browser.

> Tip: gebruik [Windows+Shift+S] (Mac: [Cmd+Shift+4]) om screenshots te maken van zowel de app als de inspector [Ctrl+Shift+I] (Mac: [Cmd+Option+I])

> Tip: in de inspector fix je met [Ctrl+F] (Mac: [Cmd+F]) een mooie zoekbalk onder de broncode om je Xpaths te testen

## Opdracht 5A

1.  Zoek de Xpath van projectnaam Delta Verbinding Oost.
    Xpath:

2.  Zoek de Xpath van projectnummer PRJ-1087.
    Xpath:

3.  Herhaal opdracht 2, maar dan in combinatie met Delta Verbinding Oost.
    Xpath:

4.  Zoek de Xpath van de status bij Delta Verbinding Oost.
    Xpath:

## Opdracht 5B

5.  Zoek de Xpath van Delta Verbinding Noord met projectnummer PRJ-1124.
    Xpath:

6.  Zoek de Xpath van de status van Delta Verbinding Noord met projectnummer PRJ-1124.
    Xpath:

7.  Zoek de Xpath van het contractnummer van Delta Verbinding Noord met projectnummer PRJ-1124.
    Xpath:

## Opdracht 5C

8.  Zoek de Xpath van Alex Jansen binnen de sectie Contract.
    Xpath:

9.  Zoek de Xpath van de status van het contract.
    Xpath:

10. Zoek de Xpath van CON-2026-014.
    Xpath:

## Opdracht 5D

11. Hoeveel resultaten krijg je als je zoekt naar Contractmanager binnen de sectie Organisatie?
    Xpath:
    Aantal resultaten:

12. Zoek de Xpath van de tweede Contractmanager en gebruik een oplossing met [2] in de Xpath selector.
    Xpath:

13. Er zijn meerdere wegen naar Rome en dus ook meerdere Xpaths naar Rivierkade Noord. Twee variaties:
    Xpath 1:
    Xpath 2:

## Opdracht 5E

Bij testautomatisering worden waarden vaak als variabelen gebruikt om zo te testen met meerdere test data.
In deze opdracht ga je simuleren hoe je Xpath eruit ziet als waarden door een variabele worden vervangen.

Voorbeelden:

`${naamProject}` = Delta Verbinding Noord
`${nummerProject}` = PRJ-1124
`${nummerContract}` = CON-2025-008

14. Maak een Xpath op basis van `${naamProject}` en `${nummerProject}`.
    Xpath:

15. Gebruik `${nummerProject}` om vervolgens de Status binnen dezelfde rij te selecteren.
    Xpath:

16. Gebruik `${nummerProject}` om het Contract binnen dezelfde rij te selecteren.
    Xpath:

17. Open de detailpagina van het betreffende project. Bedenk hoe je de Contractmanager binnen de sectie Contract kunt selecteren wanneer `${nummerContract}` de variabele is waarmee je het juiste contract identificeert.
    Xpath:

> Tip: zeg tegen je AI tool dat `${nummerProject}` en `${nummerContract}` placeholders moeten zijn die later door een testtool worden ingevuld, zoals JOSF.

## Bonusopdracht — Maak de DOM expres lastiger

Deze opdracht laat zien waarom een Xpath die nu werkt niet automatisch robuust is.

1. Open `pagina2_detail.html`.
2. Open de Developer Tools van je browser.
3. Ga naar **Elements/Inspector**.
4. Zoek de sectie **Contract**.
5. Zoek de rij met `Contractmanager`.
6. Rechtsklik op een element en kies **Edit as HTML** (de precieze tekst kan per browser verschillen).
7. Voeg binnen de sectie bijvoorbeeld een extra rij toe:

<tr>
  <th>Contractmanager</th>
  <td><span>Nieuwe Testpersoon</span></td>
</tr>

8. Test je eerdere Xpaths opnieuw.
9. Noteer welke Xpaths ineens meerdere resultaten geeft.
10. Pas je Xpaths aan zodat deze de juiste context blijft gebruiken.

De wijziging is tijdelijk in de browser. Je hoeft het originele HTML-bestand niet aan te passen.
Je kunt de pagina verversen om de oorspronkelijke situatie terug te krijgen.

**Bonusvraag:** welke XPath is het meest bestand tegen het toevoegen van een extra rij, en waarom?

## Tips

Vraag niet alleen:

> Geef XPath voor Contractmanager.

Geef context, bijvoorbeeld:

> Ik heb een HTML-pagina met meerdere elementen met de tekst Contractmanager. Ik wil specifiek de waarde pakken van Contractmanager binnen de sectie Contract. De XPath moet precies één element teruggeven en mag niet alleen afhankelijk zijn van een vaste positie. Geef een robuuste XPath en leg uit welke HTML-relatie je gebruikt.

Controleer daarna:

1. Hoeveel resultaten geeft de XPath?
2. Is dit exact het bedoelde element?
3. Welke context gebruikt de XPath?
4. Is er een stabieler alternatief?
5. Wat gebeurt er als de DOM verandert?
