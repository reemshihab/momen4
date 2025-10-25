
# Labbgrund till Moment 4 i kursen DT084G, Introduktion till programmering i JavaScript
# Moment 4 – Digitalt studentkort

## Utvecklare  
**Namn:** Reem Abou  Shihab 
**Student-ID:** reab2501 
**Kurs:** DT084G – Introduktion till programmering i JavaScript.  
## Beskrivning  
Detta projekt är en laborationsuppgift där uppgiften är att skapa en **webbapplikation som genererar ett digitalt studentkort** baserat på användarens inmatning.  
Applikationen är byggd i JavaScript och tränar på **DOM-manipulation, händelsehantering och formulärvalidering**.  

Användaren fyller i sitt namn, e-post och telefonnummer i ett formulär och väljer ett typsnitt.  
När man klickar på knappen **“Generera visitkort”** uppdateras kortet på sidan med informationen.  
Om något fält är tomt eller felaktigt visas tydliga felmeddelanden i en lista.  
Det finns också en **“Rensa”**-knapp som tömmer formuläret och återställer kortet.  

---
## Funktionalitet  
- Formulär med fält för namn, e-post och telefonnummer.  
- Val av typsnitt som ändrar utseendet på studentkortet.  
- Validering med tydliga felmeddelanden.  
- Rensa-funktion som tömmer formuläret och kortet.  
- (Valfritt) Historik med sparad information via `localStorage`.  

---

## Valfri del – Historik med Web Storage API  
I den valfria delen har jag implementerat en funktion för **historik** med hjälp av `localStorage`.

### Funktionalitet  
- När användaren klickar på **“Generera visitkort”** sparas namn, e-post, telefonnummer och valt typsnitt i webbläsarens `localStorage`.  
- Vid omladdning av sidan visas den senast sparade informationen automatiskt under rubriken **“Historik”**.  
- Användaren kan även klicka på **“Rensa historik”** för att ta bort den sparade informationen.  

### Syfte  
Syftet med denna del är att visa förståelse för **Web Storage API** och hur man kan spara och hämta data lokalt i webbläsaren.  
Detta ger användaren en förbättrad upplevelse där tidigare inmatningar kan återställas utan att behöva skrivas om.  

### Teknik  
- `localStorage.setItem()` för att spara information.  
- `localStorage.getItem()` för att hämta sparad information.  
- `localStorage.removeItem()` för att rensa historiken.  

---

## Reflektion  
Det här momentet gav mig en djupare förståelse för hur **DOM-manipulation** och **händelsehantering** fungerar i JavaScript.  
Jag lärde mig hur man hämtar element från HTML, validerar inmatning och uppdaterar innehåll dynamiskt på sidan utan att ladda om den.  

Den valfria delen med `localStorage` gjorde att jag förstod hur man kan **spara data lokalt i webbläsaren** och skapa en mer användarvänlig upplevelse.  
Jag insåg också vikten av att skriva tydlig och strukturerad kod, samt att testa och felsöka med hjälp av webbläsarens **“Inspect” / Konsol**.  

Att använda **GitHub Classroom** och göra regelbundna commits har gett mig bättre förståelse för versionshantering, något jag kommer att ha stor nytta av i framtida projekt.


# momen4
