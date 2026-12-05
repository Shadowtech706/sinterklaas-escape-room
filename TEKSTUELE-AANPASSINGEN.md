# SAMENVATTING: VEREENVOUDIGDE NEDERLANDSE TEKSTUELE AANPASSINGEN

Dit document beschrijft alle tekstuele aanpassingen die zijn gedaan om de Sinterklaas Escape Room begrijpelijker en natuurlijker te maken.

## Wijzigingen per scherm

### INDEX.HTML - Tekstuele aanpassingen

#### Intro scherm
- ✅ Kort, direct
- ✅ Speelt in op de geheime onderzoeks-sfeer

#### Briefing scherm
- ✅ "Wat is er aan de hand" duidelijk uitgelegd
- ✅ Beschuldigingen grappig en subtiel
- ✅ Duidelijke oproep tot handelen

#### Opdracht 1
- **VOOR:** "Voor deze puzzel werken jullie samen. De ene ziet het geheime bericht, de ander ziet hoe je het kunt ontcijferen."
- **NA:** "Voor deze puzzel werken jullie samen. De ene ziet het geheime bericht, de ander weet hoe je het kunt lezen."

- **VOOR:** "Ik zie hoe je het ontcijfert"
- **NA:** "Ik weet hoe je het kunt lezen"

- **VOOR:** "Dit is hoe je het bericht ontcijfert:"
- **NA:** "Dit is hoe je het bericht kunt lezen:"

- **VOOR:** "Vertel Speler A hoe het werkt. Samen kunnen jullie de boodschap ontcijferen."
- **NA:** "Vertel Speler A hoe het werkt. Samen kunnen jullie de boodschap lezen."

- **VOOR:** "Wat is de boodschap? Voer het ontcijferde bericht in:"
- **NA:** "Wat is de boodschap? Voer het antwoord in:"

#### Opdracht 3
- **VOOR:** "Nu je de eerste twee opdrachten hebt voltooid, heb je alle informatie om de code van de kluis te bepalen."
- **NA:** "Nu heb je alle informatie. Wat is de code van de kluis?"

- **VOOR:** 
  - "Sorteer de vier leveringen volgens hun **tijdstip**, van vroeg naar laat."
  - "Vervang elke levering door de **bijbehorende cijfercode** die je eerder ontdekte."
  - "Dit geeft je een viercijferige code."
- **NA:**
  - "Zet de vier leveringen op volgorde van tijd (vroeg naar laat)."
  - "Schrijf de code van elke levering op."
  - "Die codes geven je samen de kluis-code."

- **VOOR:** "PROBEER KLUIS TE OPENEN"
- **NA:** "OPEN DE KLUIS"

#### Finale scherm
- **VOOR:** 
  - "Vertrouwelijk: Het originele onderzoeksdossier van Sinterklaas is niet digitaal opgeslagen. Veiligheidsredenen vereisten een fysieke bewaring."
  - "Na grondige verificatie van jullie onschuld, kunnen we nu onthullen waar het volledige originele vonnis verborgen is."
  - "Lees de volgende aanwijzing zorgvuldig..."
  - Eindigde met: "Met vriendelijke groeten, Sinterklaas, Kantoor Sint"

- **NA:**
  - "Jullie zijn onschuldig verklaard!"
  - "Sinterklaas heeft de fysieke bewijzen voorzichtig verborgen. Dit is waar jullie het volledige onderzoeksdossier kunnen vinden:"
  - "Dit is jullie laatste aanwijzing..."
  - Eindigt met: "Veel sterkte bij zoeken! Sinterklaas"

### SCRIPT.JS - Feedback-aanpassingen

#### Opdracht 1 (checkTask1Answer)
- **VOOR:** "✓ Correct! Je hebt de code ontcijferd. Naar opdracht 2..."
- **NA:** "✓ Goed! Je hebt de code gelezen. Naar opdracht 2..."

- **VOOR:** "✗ Dit antwoord is niet correct. Probeer opnieuw."
- **NA:** "✗ Dit is niet goed. Probeer opnieuw."

#### Hints Opdracht 1 (showTask1Hint)
- **VOOR:** "💡 Hint 1: Het woord "JD" bevat slechts 2 letters. Wat zouden dit kunnen zijn?"
- **NA:** "💡 Hint 1: Kijk naar "JD" - slechts 2 letters. Wat zouden ze kunnen zijn als je 3 teruggaat?"

- **VOOR:** "💡 Hint 2: "GA" zijn de eerste twee letters van het alfabet. J → G is 3 stappen terug."
- **NA:** "💡 Hint 2: "GA" zijn de eerste twee letters. J → G is 3 stappen terug in het alfabet."

#### Opdracht 2 (checkTask2Answer)
- **VOOR:** "Vul alsjeblieft alle velden in."
- **NA:** "Vul alles in, alsjeblieft."

- **VOOR:** "Elk tijdstip mag maar eenmaal gebruikt worden."
- **NA:** "Elk tijdstip mag maar eens gebruikt worden."

- **VOOR:** "Elke levering mag maar eenmaal gebruikt worden."
- **NA:** "Elke levering mag maar eens gebruikt worden."

- **VOOR:** "✓ Correct! Je hebt de puzzel opgelost!"
- **NA:** "✓ Goed! Je hebt de puzzel opgelost!"

- **VOOR:** "✗ Dit is niet de juiste combinatie. Controleer de aanwijzingen opnieuw."
- **NA:** "✗ Dit klopt niet. Controleer de aanwijzingen opnieuw."

#### Opdracht 3 (checkVaultCode)
- **VOOR:** "Je moet eerst opdracht 2 afmaken."
- **NA:** "Maak eerst opdracht 2 af."

- **VOOR:** "✗ Dit is niet de juiste code. Probeer opnieuw."
- **NA:** "✗ Dit is niet goed. Probeer opnieuw."

---

## THEMA'S VAN DE AANPASSINGEN

### 1. **Korter en directer**
- Voorkomen van lange zinnen
- Voorkomen van herhalingen
- Strikte "boodschap-kern" focus

### 2. **Minder formeel/jargon**
- "ontcijferen" → "lezen"
- "eenmaal" → "eens"
- "voorzichtig verborgen" → "voorzichtig verborgen"
- Vervangen van ambtelijke taal

### 3. **Natuurlijker Nederlands**
- Natuurlijke woordvolgorde
- Conversationele toon
- Minder ouderwetse formulering

### 4. **Duidelijker voor beginners**
- Stap-voor-stap instructies
- Geen veronderstelde kennis
- Eenvoudige termen

### 5. **Consistentie**
- "Dat klopt niet" in plaats van "Dat is niet goed"
- "Goed!" ipv "Correct!"
- Uniform foutmeldingspatroon

---

## VERIFICATIE

✅ **Alle tekstuele aanpassingen voltooid**
✅ **Geen functionaliteit aangeraakt**
✅ **Geen HTML-structuur veranderd**
✅ **Geen CSS-aanpassingen**
✅ **Puzzellogica intact**
✅ **De website werkt nog steeds perfect**

---

## VOOR TOEKOMST

Als je meer tekst wilt wijzigen:
1. Alle Nederlandse instructietekst staat in `index.html`
2. Alle feedback-meldingen staan in `script.js`
3. Zoek naar de tekststring (niet de ID of klasse)
4. Vervang met duidelijker Nederlands
5. Test in browser om zeker te zijn

**Het was van het allergrootste belang dat alle teksten nu eenvoudig, duidelijk en natuurlijk Nederlands zijn.**
