# Task Manager

Enkel Task Manager där man kan skapa, slutföra och ta bort sina uppgifter. Varje uppgift har en titel, beskrivning och status (Pågående eller Slutförd).
Uppgifterna sparas sedan i localStorage så de finns kvar efter siduppdatering.

Fokus för detta enkla projekt är automatiserade tester (Vitest + Playwright), loggning, monitorering och incidenthantering.

## Starta applikationen

```bash
npm install
npm run dev
```

Öppna adressen Vite visar (oftast http://localhost:5173).

## Köra tester

### Enhetstester (Vitest)

```bash
npm run test:run
```

### E2E-tester (Playwright)

```bash
npm run test:e2e
```

### Resultat från automatiserade tester

-   Vitest: alla enhetstester gröna
-   Playwright: alla E2E-tester gröna

Skärmbilder på testkörningar finns i mappen `docs/`.

## Loggning

Applikationen loggar till webbläsarens konsol med tidsstämpel.

Exempel:

-   `[INFO] ... - Task created: "Learn Vitest"`
-   `[INFO] ... - Task deleted: "Learn Vitest"`
-   `[ERROR] ... - Failed to save task`

Minst följande loggas:

-   när en uppgift skapas
-   när en uppgift tas bort
-   när ett fel uppstår

## Monitorering

I appen finns en monitoreringspanel som visar:

-   antal skapade uppgifter
-   antal fel som inträffat

## Incidenthantering

Jag har en checkbox: **Simulera fel (kan inte spara)**.

När felet är aktiverat:

1. Jag försöker skapa en uppgift
2. Sparningen failar med flit
3. Felet syns i loggarna (`Failed to save task`)
4. "Antal fel" ökar i monitoreringen
5. Uppgiften läggs inte till i listan

Hur problemet kan åtgärdas:

-   läsa konsolloggarna
-   se att sparningen blockerats
-   stänga av fel-simuleringen (eller fixa sparningen)
-   skapa en uppgift igen och kontrollera att den sparas

När checkboxen är av är appen tillbaka i normalt läge.

## Extra tester (VG) – motivering

Utöver kraven för G har jag lagt till minst 5 extra tester
(minst 3 enhetstester och minst 2 E2E).

De täcker bland annat:

-   tomma/ogiltiga inmatningar (t.ex. titel med bara mellanslag)
-   att uppgifter finns kvar efter siduppdatering
-   felhantering vid lagring (simulerat sparfel)
-   övriga gränsfall (trimning, att andra uppgifter inte påverkas vid complete)

Jag valde dessa tester för att primärt fånga vanliga fel och gränsfall.

## GitHub Actions

Fil: `.github/workflows/test.yml`

Vid push till `main` körs:

-   enhetstester (Vitest)
-   E2E-tester (Playwright)

Det syns tydligt i GitHub Actions om körningen lyckades eller misslyckades.
Skärmbild från en genomförd körning finns i mappen `docs/`.

## Analys och reflektion

### Vilka typer av fel upptäcktes med enhetstester respektive E2E-tester?

Enhetstesterna fångade logikfel, till exempel att en uppgift inte ska kunna skapas utan titel och att antal slutförda uppgifter måste räknas rätt.
E2E-testerna fångade fel i hela användarflödet i UI:t. Till exempel om en skapad uppgift inte syns i listan, om status inte blir slutförd efter klick, eller om en borttagen uppgift fortfarande syns.

### Hur hjälpte loggningen dig att identifiera incidenten?

När jag aktiverade fel-simuleringen och försökte spara syntes direkt en `[ERROR]`-logg med `Failed to save task`. Då blev det tydligt att felet låg i sparningen.

### Vad kunde du se i monitoreringsinformationen?

Jag såg att antalet fel ökade när incidenten var aktiv. Antalet skapade uppgifter ökade bara när sparningen lyckades.

### Hur verifierade du att problemet var löst?

Jag stängde av "Simulera fel", skapade en ny uppgift och kontrollerade att:

-   uppgiften syntes i listan
-   ingen ny error-logg skapades för sparningen
-   monitoreringen betedde sig normalt igen

### Hur skulle du kunna förbättra testningen och monitoreringen i ett större system?

Jag skulle kunna lägga till fler tester runt behörighet och mer komplexa flöden, spara loggar mer strukturerat, sätta larm vid många fel och köra tester automatiskt även på pull requests.
