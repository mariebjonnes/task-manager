# Task Manager

En enkel sida som håller koll på dina tasks, byggt med React och JavaScript. Användaren kan skapa, slutföra och ta bort arbetsuppgifter. Uppgifterna sparas i localStorage så de finns kvar efter att sidan uppdateras.

Varje task har titel, beskrivning och status (Pågående eller Slutförd).

## Starta applikationen

Krav: Node.js installerat

```bash
npm install
npm run dev

```
Öppna http://localhost:5173 i webbläsaren.

## Köra tester

### Enhetstester (Vitest)

```
npm run test:run
```

### E2E-tester (Playwright)

```
npm run test:e2e
```

Playwright startar appen själv. Du behöver inte ha `npm run dev` igång.

## Testresultat
Vitest: 5 tester godkända.

![Vitest](docs/vitest-tester.png)

Playwright: 9 tester godkända (skapa, slutför och ta bort, i tre webbläsare).

![Playwright](docs/playwright-tester.png)

### Enhetstester som körs
- En uppgift kan skapas med titel, beskrivning och status Pågående
- En uppgift kan inte skapas utan titel
- Status kan ändras till Slutförd
- En uppgift kan tas bort
- Antalet slutförda uppgifter räknas korrekt

### E2E-tester som körs

- Skapa uppgift och kontrollera att den syns i listan
- Slutför uppgift och kontrollera status Slutförd
- Ta bort uppgift och kontrollera att den försvinner

## Loggning

Loggar skrivs till webbläsarens konsol (F12) med tidsstämpel.

Exempel:

    [INFO] 10:30:15 - Task created: "Learn Vitest"
    [INFO] 10:32:10 - Task deleted: "Learn Vitest"
    [ERROR] 10:35:20 - Failed to save task

Händelser som loggas: 

- när en uppgift skapas
- när en uppgift tas bort
- när ett fel uppstår

Koden finns i `src/lib/logger.js`

## Monitorering

I appen finns en monitoreringspanel som visar:

- antalet skapade uppgifter
- antalet fel som inträffat

## Incident

### Vad som hände

Ett kontrollerat lagringsfel simulerades med kryssrutan **Simulera lagringsfel**.
När den är ikryssad kastar `saveTasks` felet `Failed to save task`.
Då går det inte att spara en ny uppgift.

### Hur felet upptäcktes

1. Kryssrutan aktiverades. 
2. En ny uppgift försökte skapas.
3. I konsolen syntes `[ERROR] ... Failed to save task`.
4. I monitoreringspanelen ökade **Antal fel**.
5. Uppgiften lades inte till i listan.

### Hur problemet kan åtgärdas

I den här appen stängs felet genom att kryssa ur **Simulera lagringsfel**.
Då sparas uppgifter som vanligt igen.

I ett riktigt system skulle man undersöka varför lagringen misslyckas, rätta orsaken och sedan verifiera att en ny uppgift kan sparas.

### Återställning

Kryssa ur **Simulera lagringsfel**. Applikationen är då tillbaka i normalt läge. 
