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
**Kommentar**: Tror inte att jag valde bort något... fyllde inte ens i denna förrän efter Steg 6 i README.md eftersom detta avsnitt och avsnitt 4 inte nämns.

## 4. Stegen jag tog
Ett steg per rad. Efter varje steg: testerna gröna? commit-meddelande?

| Steg | Testerna gröna? | Commit |
|---|---|---|
|Städade koden genom att byta ut otydliga variabelnamn och == mot !== där det var lämpligt.|Ja|Städa utan att flytta: ändrat != till !==|
|Bytte fler otydliga variabelnamn till mer beskrivande namn.|Ja|Steg 4: Städa först, flytta sen|
|Samlade magiska tal som konstanter i konstanter.ts och importerade dem i kassa.ts.|Ja|Steg 5: skapa konstanter i konstanter.ts|
|Bröt ut momsberäkningen till en egen modul moms.ts.|Ja|Steg 6: bryt ut momsberäkning från kassa.ts|
|Bröt ut beräkningen av rabatt och mängdrabatt till rabatt.ts.|Ja|Steg 6: Bryt ut beräkningen av rabatten|
|Flyttade beraknaOrder() till en egen modul order.ts.|Ja|Steg 6: flytta ut beraknaOrder() till order.ts|
|Flyttade skapaKvitto() och nollstallKvittonummer() till kvitto.ts.|Ja|Steg 6: Bryt ut skapaKvitto()|
|Lät order.ts och kvitto.ts använda gemensamma funktioner från avrunda.ts.|Ja|Steg 6: order.ts och kvitto.ts använder nu avrunda.ts|
|Snyggade till strängarna i skapaKvitto() i kvitto.ts.|Ja|Steg 6: snyggat till strängarna i skapaKvitto()|
|Flyttade sokRatter() till en egen modul sok.ts och förbättrade variabelnamnen.|Ja|Steg 6: flyttat ut sista funktionen sokRatter|

## 5. Före och efter
- Längsta funktionen före (rader): beraknaOrder() – 55 rader!
- Längsta funktionen efter (rader): sokRatter() i sok.ts – 30 rader
- Antal magiska tal före / efter: 10 / 0... hoppas jag
- Fick jag ändra något i testerna? (Svaret ska vara nej.) Neeeej, absolut inte!!

## 6. Reflektion
Vad var svårast? Vad blev bättre? Vad skulle jag göra annorlunda?
Att välja ordningen på vad man skulle bryta ut. Det skulle kanske underlättat om jag ritade upplägget så jag kunde se tydligt vad som var beroende av vad. Då kunde jag enkelt valt något utan att behöva byta till en annan modul på grund av beroendet. Koden blev mycket bättre än innan! Inte bara kortare, men betydligt tydligare! Känns som att jag gjort en digital storstädning :D
