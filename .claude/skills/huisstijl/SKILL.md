---
name: huisstijl
description: Past de oranje huisstijl van de Cyberweerbaarheid Monitor toe op een nieuw of bestaand webproject. Opbouw naar voorbeeld van de Rijkshuisstijl (wit kopvlak met verticaal lint, oranje menubalk, oranje voettekst, vierkante vormen), met #E17000 als merkkleur. Bevat design tokens (tokens.css), componentvoorbeelden (componenten.md) en een WCAG AA-contrastcontrole. Gebruik deze skill als de gebruiker vraagt om "de huisstijl", "onze huisstijl", "de oranje stijl", "dezelfde look & feel als de Cyberweerbaarheid Monitor", of een project wil restylen in deze stijl.
---

# Huisstijl toepassen

Deze skill legt de huisstijl van de Cyberweerbaarheid Monitor vast. Alle waarden komen uit de code van
die app en niet van een website.

- **`tokens.css`** – alle design tokens als CSS-variabelen: kleuren (exacte hex-waarden), typografie,
  ruimte, vormen, breakpoints, donkere modus en print. Daarnaast een kleine basis voor body, koppen,
  links en focus.
- **`componenten.md`** – hoe kop en navigatie, voettekst, knoppen, formuliervelden, kaarten, tabellen,
  meldingen, links en grafieken eruitzien, met HTML- en CSS-voorbeelden.

Lees beide bestanden voordat je begint. Ze staan in dezelfde map als dit bestand.

## Harde regels

1. **Geen hardgecodeerde kleuren, altijd variabelen.** Buiten `tokens.css` komt geen enkele hex-, `rgb()`-,
   `hsl()`- of benoemde kleur (`white`, `black`, `orange` …) voor. Dat geldt voor CSS, inline `style=""`,
   templates en JavaScript. Heb je een kleur nodig die nog niet bestaat? Voeg dan eerst een variabele toe
   aan `tokens.css`, met een commentaar over waarvoor hij dient, en gebruik daarna die variabele.
2. **Ook geen losse lettertypen, groottes, marges en hoeken.** Gebruik `--font`, `--fs-*`, `--fw-*`,
   `--ruimte-*`, `--radius` en `--schaduw`. Een losse waarde mag alleen als er echt geen token past.
   Breakpoints zijn de uitzondering: CSS-variabelen werken niet in `@media`. Gebruik daar de
   letterlijke waarden uit de `--bp-*`-tokens.
3. **Vierkant en vlak.** Geen afgeronde hoeken (`border-radius: 0`) en geen schaduwen. Verwijder bestaande
   `border-radius` en `box-shadow`, of zet ze op `var(--radius)` en `var(--schaduw)`.
4. **Witte tekst op `--merk` (#E17000) alleen groot én vet**: `--fs-op-merk` (1.1875rem = 19px) met `--fw-vet`.
   Het contrast is 3,22:1, dus voldoende voor grote tekst (≥ 18,66px vet) maar niet voor gewone tekst.
   Let op: `rem` rekent vanaf `<html>` (16px), niet vanaf de body (17px). De app zelf gebruikt hier nog
   `--fs-groot` (1.1rem = 17,6px), en dat is net te klein. Neem in nieuwe projecten `--fs-op-merk`.
   Kleine tekst op oranje wordt `--tekst-donker-op-merk`.
5. **Tekstlinks in `--link`** (#B35900), niet in `--merk`. Oranje vlakken en strepen gebruiken `--merk`.
6. **Gebruik nooit het logo of wapen van de Rijksoverheid**, en geen namen of teksten die de indruk wekken
   dat het om een officiële overheidssite gaat. Het lint krijgt een eigen icoon en de eigen projectnaam.

## Werkwijze

### Stap 1 – Tokens opnemen
1. Kopieer `tokens.css` naar het project, naast de bestaande stylesheets
   (bijvoorbeeld `static/css/tokens.css` of `src/styles/tokens.css`).
2. Laad het als **eerste** stylesheet, vóór alle andere CSS:
   ```html
   <link rel="stylesheet" href="/static/css/tokens.css">
   <link rel="stylesheet" href="/static/css/style.css">
   ```
   Bij een bundler (Vite, webpack) importeer je het als eerste in het entrypoint:
   `import "./styles/tokens.css";`.
   Bij Tailwind koppel je de theme-kleuren aan de variabelen
   (`colors: { merk: "var(--merk)", … }`) in plaats van er hex-waarden in te zetten.
3. Zet het lettertype niet nogmaals ergens anders. `tokens.css` regelt `body { font: … var(--font) }`.

### Stap 2 – Bestaande kleuren en lettertypen vervangen (bestaand project)
1. Inventariseer alle kleuren en lettertypen buiten `tokens.css`:
   ```bash
   grep -rnE "#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(" --include=*.{css,scss,less,html,jsx,tsx,vue,js,ts,py} . | grep -v tokens.css
   grep -rnE "\b(white|black|red|green|blue|orange|gray|grey)\b" --include=*.{css,scss} . | grep -v tokens.css
   grep -rnE "font-family|font:" --include=*.{css,scss,less} . | grep -v tokens.css
   ```
2. Vervang elke vondst door de variabele die bij de **rol** past, niet bij de dichtstbijzijnde kleur:

   | Rol in het oude ontwerp | Variabele |
   |---|---|
   | Hoofdkleur / primaire kleur (vaak blauw) | `--merk` (vlakken), `--link` (tekstlinks) |
   | Hover / actief van de hoofdkleur | `--merk-hover` |
   | Lichte tint van de hoofdkleur | `--merk-licht` |
   | Paginaachtergrond | `--bg` |
   | Kaart / paneel | `--kaart` (wit) of `--vlak` (grijs vlak) |
   | Bodytekst | `--tekst` |
   | Secundaire tekst, hints, datums | `--zacht` |
   | Scheidingslijnen, kaartranden | `--rand` |
   | Rand van invoervelden | `--veld-rand` |
   | Succes / fout / info / waarschuwing | `--ok-*`, `--fout-*`, `--info-*`, `--waarschuwing-*` |
   | Verwijderen / gevaarlijke actie | `--gevaar` |
   | Stoplicht in data (goed / matig / slecht) | `--groen`, `--oranje`, `--rood` |
   | Categorische grafiekkleuren | `--grafiek-1` … `--grafiek-10` |
   | Tekst op een oranje vlak | `--tekst-op-merk` (groot en vet) of `--tekst-donker-op-merk` |

3. Vervang alle `font-family`-declaraties door `var(--font)` (en `var(--font-mono)` voor code), of laat ze
   weg zodat het lettertype van `body` wordt overgenomen.
4. JavaScript-grafieken (Chart.js, D3 …) lezen kleuren uit met `getComputedStyle`. Zie §9 van
   `componenten.md`. Ook in JavaScript zet je geen hex-waarden.
5. Kleuren in Python, templates of de backend (bijv. grafiekdata) verwijzen naar een tokennaam en niet
   naar een hex-waarde. De frontend zet die naam om naar de waarde.

### Stap 3 – Componenten stylen volgens componenten.md
Werk de onderdelen in deze volgorde af en neem de structuur (HTML) en de CSS uit `componenten.md` over.
Pas daarbij alleen de class-namen aan als het project eigen namen gebruikt.
1. **Kop en navigatie** (§1): wit kopvlak met het oranje lint in het midden, oranje menubalk met witte
   vetgedrukte items in `--fs-op-merk`, actief item met een witte streep van 4px, en de link "Naar de inhoud".
2. **Voettekst** (§2): oranje vlak, drie kolommen, witte vetgedrukte tekst, links met `›`.
3. **Knoppen** (§3): `.knop`, `.knop.primair` (hooguit één per scherm), `.knop.gevaar`, chips.
4. **Formuliervelden** (§4): label boven het veld, hint eronder, rand `--veld-rand`, oranje focusring.
5. **Kaarten en vlakken** (§5): witte kaart met dunne rand; grijs `--vlak` in de zijkolom en bij
   kerncijfers; oranje accentstreep bovenaan bij uitgelichte items.
6. **Tabellen** (§6): alleen horizontale lijnen, getallen rechts, hover in `--merk-licht`, statuspillen.
7. **Meldingen** (§7): ok, fout en info met een linkerrand van 6px.
8. **Links** (§8): `--link`; `›` voor actie- en lijstlinks, `‹` voor terug-links; geen →-pijlen in de tekst.

Laat functionaliteit ongemoeid: pas alleen styling en markup-classes aan. Verplaats inline styles met
kleuren naar classes.

### Stap 4 – Nieuw project
Gebruik voor een nieuw project direct de markup uit `componenten.md`:
- de basisopbouw `skip-link → header.kop → main.wrap#inhoud → footer.voettekst`
- `tokens.css` + één stylesheet met de componenten.

Gebruik de projectnaam in het lint, met het eerste woord als `.merk-titel` en de rest als `.merk-sub`.

## Afsluitende controle (verplicht)

### 1. Geen hardgecodeerde kleuren meer
```bash
grep -rnE "#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(" --include=*.{css,scss,less,html,jsx,tsx,vue,js,ts} . \
  | grep -v tokens.css | grep -v node_modules
```
Moet leeg zijn. Elke uitzondering moet je kunnen verantwoorden (bijv. een SVG die `currentColor` gebruikt
telt niet mee). Los het anders op.

### 2. Contrast volgens WCAG 2.1 AA
Normen:
- **Gewone tekst:** ≥ 4,5:1.
- **Grote tekst** (≥ 24px, of ≥ 18,66px en vet): ≥ 3:1. Reken in **werkelijke pixels**: `rem` is relatief
  aan `<html>` (standaard 16px), dus 1.1rem = 17,6px. Dat telt níét als grote tekst.
- **UI-componenten en focusindicatoren** (veldranden, focusring, iconen met betekenis): ≥ 3:1 ten
  opzichte van de omgeving.

Controleer elke combinatie van tekst- en achtergrondkleur die in het project voorkomt, ook in de
donkere modus en bij hover. Gebruik bijvoorbeeld:

```python
def lum(h):
    h = h.lstrip('#'); r, g, b = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return .2126 * f(r) + .7152 * f(g) + .0722 * f(b)
def contrast(a, b):
    l1, l2 = sorted([lum(a), lum(b)], reverse=True); return (l1 + .05) / (l2 + .05)
print(round(contrast("#ffffff", "#E17000"), 2))   # 3.22
```

Referentiewaarden van de tokens (lichte modus):

| Combinatie | Contrast | Mag voor |
|---|---|---|
| `--tekst` op `--bg` | 17,40 | alles |
| `--zacht` op `--bg` / op `--vlak` | 6,69 / 6,03 | alles |
| `--link` op `--bg` | 4,83 | alles |
| `--link` op `--merk-licht` | **4,31** | **alleen grote tekst**: zet links in lichtoranje vlakken op `--tekst` + onderstreping |
| `--tekst-op-merk` op `--merk` | **3,22** | **alleen grote vette tekst ≥ 18,66px** → `--fs-op-merk` (19px) + `--fw-vet`. De app gebruikt 17,6px: net te klein |
| `--tekst-op-merk` op `--merk-hover` | 3,98 | alleen grote tekst |
| `--tekst-donker-op-merk` op `--merk` | 5,40 | alles (bv. actieve chip) |
| `--tekst` op `--merk-licht` | 15,54 | alles |
| `--ok-tekst` op `--ok-bg` | 6,99 | alles |
| `--fout-tekst` op `--fout-bg` | 7,73 | alles |
| `--waarschuwing-tekst` op `--waarschuwing-bg` | 7,20 | alles |
| `--st-open-tekst` op `--st-open-bg` | 6,94 | alles |
| `--st-uitvoering-tekst` op `--st-uitvoering-bg` | 6,37 | alles |
| `--gevaar` op `--bg` | 5,44 | alles |
| wit op `--rood` / `--groen` | 5,01 / 4,52 | alles |
| `--tekst` op `--oranje` (geel) | 9,91 | alles. **Nooit wit op `--oranje`** |
| wit op `--f-gv` … `--f-rc` | 4,54 – 14,03 | alles |
| `--veld-rand` op `--bg` | 3,36 | UI-component (≥ 3:1) ✓ |
| `--rand` op `--bg` | 1,41 | alleen decoratief, nooit als enige begrenzing van een invoerveld |

Donkere modus: `--tekst` 14,96, `--link` 9,33, `--zacht` 7,76 op `--bg`.

### 3. Visuele controle
- Bekijk de belangrijkste pagina's op desktop (1280px) en mobiel (390px). Controleer dat het lint links
  staat onder 600px, dat de voettekst één kolom wordt onder 700px en dat er niets horizontaal scrolt.
- Controleer de donkere modus (`prefers-color-scheme: dark`) en de printweergave.
- Bedien alles met het toetsenbord: de link "Naar de inhoud" verschijnt bij Tab en de focusring is
  overal zichtbaar.

Rapporteer aan het eind:
- welke bestanden zijn aangepast;
- of de grep op kleuren leeg is;
- welke contrastcombinaties zijn gecontroleerd, met de uitkomst;
- welke combinaties niet voldoen en hoe die zijn opgelost of bewust zijn geaccepteerd.
