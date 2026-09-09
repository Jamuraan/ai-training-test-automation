# Readme voor de trainer en voor luie cursisten

# Bestanden
- `pagina1_home.html` — overzicht van 10 projecten
- `pagina2_detail.html` — detailpagina van een geselecteerd project
- `detail.js` — fictieve detaildata.
- `styles.css` — styling.

# Bewuste valkuilen
- `Delta Verbinding Noord` komt twee keer voor.
- `Delta Verbinding Noord` en `Delta Verbinding Noord-West` lijken sterk op elkaar.
- `Contractmanager`, `Status` en `Gerelateerd project` komen meerdere keren voor.
- De bedoeling is daarom dat de cursist voldoende context gebruikt in een prompt en steeds controleert hoeveel elementen de XPath vindt.

# Voor de trainer
Een cursist hoeft niet exact dezelfde Xpath te maken als de trainer. Beoordeel vooral:
- **Uniciteit:** precies één bedoeld element.
- **Context:** projectrij, tabel, sectie of label/waarde-relatie.
- **Robuustheid:** zo min mogelijk vaste posities zoals `div[4]/tr[3]/td[2]`.
- **Begrip:** de cursist kan uitleggen waarom de Xpath werkt.
- **AI-kritiek:** een AI-antwoord wordt getest en niet blind overgenomen.

Voorbeelden van oplossingsrichtingen:

Xpath: //tr[@role='row'][.//span[normalize-space()='PRJ-1124']]

Voor de detailpagina kan bijvoorbeeld eerst de sectie als context worden gekozen:
Xpath: //div[@id='contractSection']

# Antwoorden

## Opdracht 5A
01. Zoek de Xpath van projectnaam Delta Verbinding Oost.
Xpath: //a[normalize-space()='Delta Verbinding Oost']

02. Zoek de Xpath van projectnummer PRJ-1087.
Xpath: //span[normalize-space()='PRJ-1087']

03. Herhaal opdracht 2, maar dan in combinatie met Delta Verbinding Oost.
Xpath: //tr[@role='row'][.//a[normalize-space()='Delta Verbinding Oost']]//td[@role='gridcell'][2]//span
Alternatief: //tr[@role='row'][.//a[normalize-space()='Delta Verbinding Oost']]//span[normalize-space()='PRJ-1087']

04. Zoek de Xpath van de status bij Delta Verbinding Oost.
Xpath: //tr[@role='row'][.//a[normalize-space()='Delta Verbinding Oost']]//td[@role='gridcell'][3]//span

## Opdracht 5B
05. Zoek de Xpath van Delta Verbinding Noord met projectnummer PRJ-1124.
Xpath: //tr[@role='row'][.//span[normalize-space()='PRJ-1124']]//a[normalize-space()='Delta Verbinding Noord']

06. Zoek de Xpath van de status van Delta Verbinding Noord met projectnummer PRJ-1124.
Xpath: //tr[@role='row'][.//span[normalize-space()='PRJ-1124']]//td[@role='gridcell'][3]//span

07. Zoek de Xpath van het contractnummer van Delta Verbinding Noord met projectnummer PRJ-1124.
Xpath: //tr[@role='row'][.//span[normalize-space()='PRJ-1124']]//td[@role='gridcell'][5]//span

## Opdracht 5C

08. Zoek de Xpath van Alex Jansen binnen de sectie Contract.
Xpath: //div[@id='contractSection']//tr[th[normalize-space()='Contractmanager']]/td//span

<Fout: //*[normalize-space()='Contractmanager'] = geeft meerdere resultaten>

09. Zoek de Xpath van de status van het contract.
Xpath: //div[@id='contractSection']//tr[th[normalize-space()='Status']]/td//span

10. Zoek de Xpath van CON-2026-014.
Xpath: //div[@id='contractSection']//tr[th[normalize-space()='Contract']]/td//span

## Opdracht 5D

11. Hoeveel resultaten krijg je als je zoekt naar Contractmanager binnen de sectie Organisatie?
Xpath: //div[@id='organizationSection']//tr[th[normalize-space()='Contractmanager']]/td//span
Aantal resultaten: 2

12. Zoek de Xpath van de tweede Contractmanager en gebruik een oplossing met [2] in de Xpath selector.
Xpath: //div[@id='organizationSection']//tr[th[normalize-space()='Contractmanager']][2]/td//span
> Trainer: [2] is hier verdedigbaar omdat beide rijen hetzelfde label hebben en in deze HTML geen ander onderscheidend kenmerk hebben. Het is wel gevoeliger voor wijzigingen in de DOM.

13. Er zijn meerdere wegen naar Rome en dus ook meerdere Xpaths naar Rivierkade Noord. Twee variaties:
Xpath 1: //tr[th[normalize-space()='Gerelateerd project']][2]/td//span
Xpath 2: //div[.//div[@class='card-head'][normalize-space()='Relaties']]//tr[th[normalize-space()='Gerelateerd project']][2]/td//span

## Opdracht 5E

14. Maak een Xpath op basis van `${naamProject}` en `${nummerProject}`.
Xpath: //tr[@role='row'][.//a[normalize-space()='${naamProject}']][.//span[normalize-space()='${nummerProject}']]
> Trainer: De combinatie is belangrijk omdat de projectnaam dubbel voorkomt.

15. Gebruik `${nummerProject}` om vervolgens de Status binnen dezelfde rij te selecteren.
Xpath: //tr[@role='row'][.//span[normalize-space()='${nummerProject}']]//td[@role='gridcell'][3]//span

16. Gebruik `${nummerProject}` om het Contract binnen dezelfde rij te selecteren.
Xpath: //tr[@role='row'][.//span[normalize-space()='${nummerProject}']]//td[@role='gridcell'][5]//span

17. Contractmanager binnen Contract op basis van `${nummerContract}`.
Xpath: //div[@id='contractSection'][.//span[normalize-space()='${nummerContract}']]//tr[th[normalize-space()='Contractmanager']]/td//span

Bij `${nummerContract}` = CON-2026-014 is het resultaat Alex Jansen.

## Bonusopdracht

Voeg via Developer Tools tijdelijk binnen contractSection bijvoorbeeld toe:

<tr>
  <th>Contractmanager</th>
  <td><span>Nieuwe Testpersoon</span></td>
</tr>

Daarna testen ze hun eerdere Xpath opnieuw.

Een globale Xpath zoals: //*[normalize-space()='Contractmanager']

geeft al meerdere resultaten.

Ook: (//*[normalize-space()='Contractmanager'])[2]

is kwetsbaar omdat de positie kan veranderen.

De contextuele Xpath: //div[@id='contractSection']//tr[th[normalize-space()='Contractmanager']]/td//span

blijft wel binnen Contract zoeken, maar geeft na toevoeging van een tweede Contractmanager binnen Contract óók 2 resultaten.

Dat is juist het leerpunt: context alleen is niet altijd voldoende.
Wanneer binnen dezelfde context identieke labels voorkomen, is een aanvullend onderscheidend criterium nodig.