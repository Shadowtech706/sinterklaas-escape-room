# DOSSIER 06/12 – DE ZAAK VAN DE VERDACHTE OUDERS

Een volledige, interactieve Sinterklaas escape room voor je ouders.

---

## 📋 WAT IS DIT?

Dit is een geheim onderzoeksdossier van Sinterklaas waarin je ouders drie puzzels moeten oplossen om hun onschuld te bewijzen:

1. **Opdracht 1:** Een geheime boodschap ontcijferen (Caesar cipher)
2. **Opdracht 2:** Een logische puzzel oplosssen (aanwijzingen combineren)
3. **Opdracht 3:** Een kluis-code berekenen

Dit is een **coöperatief spel**. Beide spelers hebben informatie die de ander nodig heeft. Ze moeten samenwerken op één apparaat (computer, tablet, smartphone).

---

## 🚀 QUICK START

### Lokaal spelen (op je computer)

1. Open `index.html` in je webbrowser
2. Klaar! Het spel werkt volledig offline

**Geen installatie nodig. Geen internet nodig. Geen externe dependencies.**

### Gratis publiceren via GitHub Pages

Met GitHub Pages kun je het spel gratis online zetten zodat je ouders het via een link kunnen spelen.

#### Stap 1: Repository aanmaken

1. Ga naar https://github.com/new
2. Noem de repository: `sinterklaas-escape-room`
3. Zorg dat deze **publiek** is
4. Klik "Create repository"

#### Stap 2: Bestanden uploaden

1. In je nieuwe repository, klik op "Add file" → "Upload files"
2. Sleep de volgende bestanden naar je browser:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
3. Klik "Commit changes"

#### Stap 3: GitHub Pages inschakelen

1. Ga naar "Settings" (instellingen) van je repository
2. Zoek naar "Pages" in het linkermenu
3. Zet "Source" op "main" branch en zorg dat de map "/" is
4. Klik "Save"
5. GitHub toont je een link. Dit kan enkele minuten duren.

#### Stap 4: Link delen

Je krijgt een URL die er ongeveer zo uitziet:

```
https://jouwusername.github.io/sinterklaas-escape-room/
```

Stuur deze link naar je ouders!

---

## 🎮 HOW TO PLAY

### Voor je ouders

1. **Rolverdeling:** Bepaal wie Speler A is en wie Speler B
2. **Lees de dossier:** Volg het onderzoek van Sinterklaas
3. **Opdracht 1 – Speler A ziet het geheime bericht**
   - Laat Speler B het scherm zien voor de ontcijferingsleutel
4. **Opdracht 2 – Rolverdeling opnieuw**
   - Beide spelers krijgen verschillende aanwijzingen
   - Combineer ze om de logische puzzel op te lossen
5. **Opdracht 3 – De kluis**
   - Bereken de viercijferige code op basis van de puzzel-oplossing
   - Open de kluis
6. **Eindscherm – Het verdict van Sinterklaas**
   - Ze worden vrijgesproken... bijna ;)

---

## 🔍 SPEELTIJD & MOEILIJKHEID

- **Speeltijd:** 15-25 minuten (afhankelijk van puzzelvaardigheden)
- **Moeilijkheid:** Gemiddeld tot lastig
- **Voor wie:** Volwassenen die van puzzels houden

---

## 📱 APPARATEN

Dit werkt op alle apparaten:

- ✓ Desktop computer (Windows, Mac, Linux)
- ✓ Laptop
- ✓ Tablet (iPad, Android)
- ✓ Smartphone
- ✓ Volledige responsive design

---

## 🛠️ TECHNISCHE DETAILS

### Stack

- **HTML5** – Structuur
- **CSS3** – Design en animaties
- **Vanilla JavaScript** – Interactie en logica

### Geen externe dependencies

- Geen frameworks (React, Vue, Angular)
- Geen package managers nodig
- Geen build stap nodig
- Geen externe API's

### Voortgang opslaan

Het spel slaat de voortgang op in `localStorage`. Spelers kunnen het spel onderbreken en later verdergaan.

Knop "Spel opnieuw starten" wist alles en begint van voren af aan.

---

## 🧩 PUZZELS

### Opdracht 1: Caesar Cipher

- **Wat:** Een versleuteld bericht ontcijferen
- **Hoe:** Speler B krijgt de sleutel (3 plaatsen terug in het alfabet)
- **Antwoord:** "GA VERDER NAAR DE RODE KLUIS"
- **Hints:** 2 beschikbare hints

### Opdracht 2: Logische Puzzel

- **Wat:** 4 hulppieten, 4 leveringen, 4 tijdstippen
- **Wie:** Piet, Noor, Klaas, Mina
- **Leveringen:** Chocolade, Boek, Mandarijn, Speculaas
- **Hoe:** Combineer aanwijzingen van beide spelers om de juiste tabel in te vullen
- **Codes:** Chocolate=2, Boek=4, Mandarijn=7, Speculaas=9

### Opdracht 3: Kluis-Code

- **Wat:** Een 4-cijferige code berekenen
- **Hoe:** Sorteer leveringen op tijdstip → vind codes → maak nummer
- **Antwoord:** 2479

---

## 🧪 TESTEN

Wil je het spel zelf testen voor je ouders? Hier hoe:

### Quick Test

1. Open `index.html`
2. Volg de flow van begin tot einde
3. Controleer alle schermen en knoppen

### Gedetailleerde Testgids

Open `TEST-GUIDE.html` in je browser voor een volledige stap-voor-stap gids met:
- Screenshots van elk scherm
- Juiste antwoorden
- Tips voor probleem-oplossing
- Technische checks

### Snelle Checklist

Print `CHECKLIST.txt` en vink af terwijl je test.

### Juiste Antwoorden

**Opdracht 1:** `ga verder naar de rode kluis` (geen spaties/leestekens)

**Opdracht 2:**
```
Piet  → 18:00 & Chocolade
Noor  → 18:30 & Boek
Klaas → 19:00 & Mandarijn
Mina  → 19:30 & Speculaas
```

**Opdracht 3:** `2479`

**Finale Locatie:** `De kist van bloemen` (aanpasbaar in script.js)

### Verificatiescripts

Python verificatiescripts zijn inbegrepen:
```bash
python verify_puzzle.py          # Test logische puzzel (exhaustive)
python verify_cipher_vault.py    # Test cryptogram & kluis code
```

---

## 📝 AANPASSEN

Wil je dingen aanpassen? Het is allemaal gemakkelijk:

### Teksten wijzigen

Open `index.html` en zoek de tekstgedeelten. Alles is in Nederlands.

### Kleuren wijzigen

Open `styles.css` en zoek naar `#8b0000` (donker rood) en `#cc0000` (helder rood).

### Puzzels wijzigen

Open `script.js` en zoek naar de juiste antwoorden:
- Caesar cipher antwoord: "GA VERDER NAAR DE RODE KLUIS"
- Logische puzzel: `correctSolution` object
- Kluis code: `2479` (automatisch berekend)

---

## 🐛 TROUBLESHOOTING

### Het spel laadt niet

- Zorg dat alle bestanden (HTML, CSS, JS) in dezelfde map staan
- Probeer de pagina te verversen (F5)
- Maak browser cache leeg

### Voortgang wordt niet opgeslagen

- Zorg dat cookies/localStorage ingeschakeld zijn in je browser
- Probeer incognito modus uit

### Design ziet er raar uit

- Probeer een ander browservenster
- Probeer een andere browser (Chrome, Firefox, Safari)

### Puzzel antwoord wordt niet geaccepteerd

- Controleer spaties en leestekens (die worden genegeerd)
- Hoofd/kleine letters mogen niet uitmaken
- Voor de logische puzzel: controleer dat je alle velden hebt ingevuld en dat elk tijdstip/levering maar eenmaal gebruikt wordt

---

## 📄 BESTANDSSTRUCTUUR

```
sinterklaas-escape-room/
├── index.html          # Alle HTML
├── styles.css          # Alle CSS
├── script.js           # Alle JavaScript
└── README.md           # Dit bestand
```

Dat's het! Geen verborgen bestanden, geen externe resources.

---

## 💡 TIPS

1. **Voor je ouders:** Zorg dat ze beide hints gebruiken als ze vastlopen
2. **Moeilijkheid:** Pas de hints aan in `script.js` als je het makkelijker/moeilijker wil maken
3. **Eindscherm:** Het eindscherm is aanpasbaar voor nog meer personalisatie

---

## 📧 VRAGEN?

Alles is in commentaar voorzien in het code. Lees `script.js` voor logica.

---

## 🎄 VEEL SUCCES!

Dit is een gepersonaliseerde Sinterklaas-ervaring speciaal voor je ouders.

Veel plezier! 🎁

**Made with ❤️ door Cedric**
