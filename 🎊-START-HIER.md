# 🎊 START HIER - QUICK SETUP GUIDE

## 5 Minuten Klaar! ⚡

---

## STAP 1️⃣: WEBSITE OPENEN (Meteen test!)

### Methode A: Python Server (Aanbevolen) ✅
```bash
# 1. Open Command Prompt/PowerShell
# 2. Navigeer naar sinterklaas-map
cd C:\Users\CedricVANASCH\Documents\sinterklaas

# 3. Start server
python -m http.server 8000

# 4. Open browser en ga naar:
http://localhost:8000

# Website opent! Klaar! 🎮
```

### Methode B: Simpel (Maar minder goed) ⚠️
```
Dubbelklik op index.html
→ Website opent
→ Voortgang wordt NIET opgeslagen (file:// bug)
→ Gebruik dit alleen voor snelle test
```

---

## STAP 2️⃣: TESTEN MET JE OUDERS

**Thuis (1 Computer):**
1. Server draait (Stap 1A)
2. Ouders zitten bij je
3. Open `http://localhost:8000`
4. Speel het spel samen! 🎮
5. Test beide rollen

**Afstand (Eigen Apparaten):**
1. Je ouders krijgen jouw GitHub-link (Stap 3)
2. Elk opent op hun device
3. Zien hun eigen aanwijzingen
4. Spelen samen via telefoon/video

---

## STAP 3️⃣: PUBLICEREN OP GITHUB (Zodat ouders het kunnen spelen)

```bash
# In sinterklaas-map:
cd C:\Users\CedricVANASCH\Documents\sinterklaas

# 1. GitHub repo initialiseren
git init
git add .
git commit -m "Mijn Sinterklaas Escape Room"
git branch -M main

# 2. Remote toevoegen
#    VERVANG: JOUW_GITHUB_NAAM
git remote add origin https://github.com/JOUW_GITHUB_NAAM/sinterklaas-escape-room.git
git push -u origin main

# 3. GitHub Pages aanzetten
#    - Ga naar: github.com/JOUW_GITHUB_NAAM/sinterklaas-escape-room
#    - Settings → Pages
#    - Source: Deploy from a branch
#    - Branch: main, Folder: / (root)
#    - Save
#
#    Website is nu live! 🚀

# 4. Jouw link (Geef dit aan ouders):
https://JOUW_GITHUB_NAAM.github.io/sinterklaas-escape-room/
```

---

## STAP 4️⃣: BRIEF VERBERGEN

**Dit doe je handmatig!** (Website genereert NIETS)

```
1. Schrijf een mooie Sinterklaasbrief
   → Hoe ben je slim, hulpvaardig, etc.
   → Persoonlijke boodschap
   → Onderteken als Sinterklaas

2. Print hem uit

3. Verstop hem op deze locatie:
   📍 De kist van bloemen

4. Klaar! Website stuurt ze daar naartoe! ✓
```

**Locatie veranderen later?**
- Open `script.js`
- Regel 2: `const FINAL_LOCATION = "..."` 
- Verander naar nieuwe plek
- Klaar!

---

## STAP 5️⃣: OUDERS UITNODIGEN 🎁

**Stuur hen:**
```
Hoi, ik heb iets voor jullie gemaakt!

https://JOUW_GITHUB_NAAM.github.io/sinterklaas-escape-room/

Dit is een geheime Sinterklaas Escape Room.
Kunnen jullie de puzzels samen oplossen?

Veel sterkte! 🕵️
```

---

## ✅ KLAAR! JE BENT GEDAAN!

| Wat | Status |
|-----|--------|
| Website werkt | ✅ |
| Puzzels werken | ✅ |
| Twee-spelers systeem | ✅ |
| Design professioneel | ✅ |
| Geen betaalde diensten | ✅ |
| Brief moet je zelf schrijven | ✅ |
| Klaar voor ouders | ✅ |

---

## 🎮 TWEE-SPELERS SYSTEEM

**Hoe werkt het?**

```
Je ouders openen dezelfde link

Mama kiest: "Speler A"
→ Ziet: Versleuteld bericht

Papa kiest: "Speler B"  
→ Ziet: Hoe je ontcijfert

Ze moeten MONDELING praten
om antwoord te vinden!

Dat erzwingen = coöperatie ✓
```

**Beide mogen:**
- Op 1 computer (om de beurt)
- Op 2 computers (thuis)
- Op 2 devices (via afstand)

**Allemaal werkt!** ✅

---

## 🧩 OPLOSSINGEN (Voor als je zelf test)

**Opdracht 1:**
- Input: `GA VERDER NAAR DE RODE KLUIS`

**Opdracht 2:**
- Piet: 18:00, Chocolade
- Noor: 18:30, Boek
- Klaas: 19:00, Mandarijn
- Mina: 19:30, Speculaas

**Opdracht 3:**
- Code: `2479`

---

## ⚠️ PROBLEMEN?

**Website wil niet laden:**
```
→ Python server draait?
→ Poort 8000 vrij?
→ Geen foutmelding in Command Prompt?
```

**Voortgang wordt niet opgeslagen:**
```
→ Zorg dat je Python-server gebruikt!
→ Niet file:// protocol
→ Browser gecached? Ctrl+Shift+R
```

**GitHub link werkt niet:**
```
→ Wacht 5 minuten na push
→ GitHub Pages bouwt website
→ Vernieuw pagina
→ Controleer je username in link
```

**Speler A ziet Speler B's info (mag niet!):**
```
→ Dit mag NIET voorkomen!
→ Vernieuw browser
→ Probeer incognito/privé window
→ Scroll naar boven bij scherm
```

---

## 📚 MEER INFORMATIE

Je hebt ook deze bestanden:

| Bestand | Voor |
|---------|------|
| **README.md** | Basis handleiding |
| **JOUW-ESCAPE-ROOM-OVERZICHT.md** | Volledig overzicht |
| **TWEE-SPELERS-CERTIFICAAT.md** | Hoe twee-spelers systeem werkt |
| **FINALE-VERIFICATIE.md** | Verificatie details |
| **QA-RAPPORT-VEREENVOUDIGD.md** | Alles wat getest is |

---

## 🎊 VEEL STERKTE!

Je hebt een professionele escape room gebouwd.
Jouw ouders gaan ervan genieten! 🎉

Nu even testen en dan naar GitHub Pages! 🚀

---

**Tijd om te beginnen:** ⏱️ 5 minuten
**Complexiteit:** 🟢 Makkelijk
**Resultaat:** ✨ Indrukwekkend

**Veel plezier!** 🎁
