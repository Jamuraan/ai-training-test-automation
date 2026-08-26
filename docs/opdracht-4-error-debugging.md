# 📝 Module 4 - Error Debugging & Error Explanation

**Assignment uitleg:** Een test die niet werkt, geeft vaak niet meteen de echte oorzaak
prijs. De eerste foutmelding kan een typefout of een configuratiefout zijn die voorkomt dat de test überhaupt start,
terwijl er daarna nog een tweede (logische) fout in de test zelf zit. Noem maar op... In deze opdracht gebruik je AI
als debugpartner om allelei types fouten stap voor stap te herkennen, uit te leggen en te repareren.

## Opdracht

In [tests/end2end/module-4-error-debugging.spec.ts](../tests/end2end/module-4-error-debugging.spec.ts)
staat een kleine end-to-end test voor het bekijken van product details. Deze
test is **opzettelijk gecorrumpeerd** en staat daarom rood totdat je hem repareert. Werk in de
volgende volgorde:

1. Voer eerst de test uit: `npm run test:module-4`. Je krijgt een foutmelding. Leg met behulp van AI uit wat de fouten betekenen. Probeer vervolgens de fouten zelf op te lossen.

2. Voer daarna de test opnieuw uit. Ja, klopt! Het lukt je weer niet om een werkende test te krijgen. Probeer opnieuw de fouten met behulp van AI op te lossen.

3. Herhaal dit totdat je een werkende, groene test hebt!

## Wat moet je aan AI vragen?

Vraag AI niet alleen om de fout te fixen, maar ook om de fout te verklaren. Gebruik bijvoorbeeld
de volgende prompts:

- "Leg de volgende foutmelding {{foutmelding}} die ik krijg bij het uitvoeren van de test. Wat betekent `{{onduidelijk_stukje}}`?"
- "Analyseer deze test stap voor stap. Welke fout is een configuratie of een compile-time fout en welke fout wordt
  pas tijdens de Playwright-uitvoering zichtbaar? (Bv functionele of logische fouten)"

## Verwachte uitkomst

Na het repareren van alle fouten slaagt `npm run test:module-4` met **1 passed** test.

De test doorloopt de volgende stappen succesvol:

1. Navigeert naar de SauceDemo-loginpagina en logt in.
2. Klikt op de producttitel van de **Sauce Labs Backpack** om de detailpagina te openen.
3. Verifieert dat de producttitel zichtbaar is op de detailpagina.
4. Verifieert dat de **"Back to products"**-knop zichtbaar is op de detailpagina.

**Veel succes met de opdracht!**
