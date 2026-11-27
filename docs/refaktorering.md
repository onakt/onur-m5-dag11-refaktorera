# Refaktorering av kassan

## 1. Kodlukter jag hittade
Skriv minst åtta. En kodlukt är något som gör koden svår att läsa, ändra eller testa (till exempel dåliga namn, duplicering, långa funktioner, magiska tal, gammal `var`, `==` istället för `===`, global state).

| Var (rad) | Lukt | Varför det är ett problem |
|---|---|---|
|8|Global state|Variabeln kan ändras från flera funktioner och gör koden beroende av tidigare anrop|
|14-21|Dåliga namn|Variabelnamnen är otydliga och man förstår inte riktigt vad de innehåller eller representerar|
|15-21|Gammal `var`|`var` har funktionsscope, vilket kan leda till oväntade beteenden. `let` och `const` är bättre och modernt|
|23|Magiska tal|Värdena saknar förklarande namn och gör det svårare att förstå vad beräkningarna innebär|
|27, 30, 33, 36, 38|Magiska tal|Momssatserna anges direkt i beräkningarna i stället för att definieras som namngivna konstanter|
|27, 30, 33, 36, 38|Duplicering av momssatsen|Samma momssats upprepas på flera ställen. Svårt att underhålla vid ändringar|
|26-42|Djup nästling|Svårt att läsa och följa med logiken med många nästlade `if/else`-satser|
|14|Lång funktion|Funktionen ansvarar för flera saker, vilket gör den svårare att förstå och testa|
|26, 29, 32, 35, 45, 47|`==` istället för `===`|`==`tillåter automatisk typkonvertering vid jämförelser, vilket kan leda till oväntade resultat. `===` jämför både värde och datatyp|


## 2. Min plan för moduler
Vilka moduler vill jag ha, och vad ansvarar varje för? (Plan FÖRE du kodar.)

| Modul | Ansvar |
|---|---|
|konstanter.js|Siffror och tabeller|
|avrunda.js|Avrundning och formatering|
|moms.js|Moms|
|rabatt.js|Rabatt|
|order.js|Beräkna en order|
|kvitto.js|Kvitto|
|sok.js|Sök och filtrera|
|kassa.js|Publikt gränssnitt (fasad)|

## 3. Det jag valde bort
Vilka förbättringar övervägde jag men valde bort, och varför?


## 4. Stegen jag tog
Ett steg per rad. Efter varje steg: testerna gröna? commit-meddelande?

| Steg | Testerna gröna? | Commit |
|---|---|---|
| | | |

## 5. Före och efter
- Längsta funktionen före (rader):
- Längsta funktionen efter (rader):
- Antal magiska tal före / efter:
- Fick jag ändra något i testerna? (Svaret ska vara nej.)

## 6. Reflektion
Vad var svårast? Vad blev bättre? Vad skulle jag göra annorlunda?

