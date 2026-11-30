# Componenten

Alle voorbeelden komen uit de Cyberweerbaarheid Monitor (`app/templates/*.html`, `app/static/style.css`).
De CSS is hier samengevoegd tot de waarden die je **werkelijk ziet**: in de app worden een aantal oudere
regels onderaan overschreven, bijvoorbeeld door `border-radius: 0 !important`. Waar de app nog een vaste
kleur gebruikte, staat hier de variabele uit `tokens.css`.

Algemene kenmerken:
- **Vierkant en vlak.** Geen afgeronde hoeken, geen schaduwen. Diepte komt van grijze vlakken (`--vlak`)
  en oranje accentstrepen (`--accentstreep`).
- **Oranje (`--merk`) is voor vlakken en strepen**, niet voor lopende tekst. Tekstlinks gebruiken `--link`.
- **Witte tekst op oranje is altijd groot én vet**: `--fs-op-merk` (1.1875rem = 19px) met `font-weight: 700`,
  ook op mobiel. Kleine tekst op oranje (actieve chip, bestandsicoon) wordt `--tekst-donker-op-merk`.
- **Rood als tekstkleur** gebruikt `--rood-tekst`, rood als vlak gebruikt `--rood`. In de donkere modus
  verschillen die twee.
- Links in lijsten en "lees verder"-links krijgen een `›` ervoor; terug-links een `‹`.

---

## 1. Kop en navigatie

Wit kopvlak met een verticaal oranje **lint** in het midden. Daarin staat een eigen icoon, met de appnaam
rechts ervan. Daaronder volgt een volledig oranje **menubalk**. Gebruik nooit het logo of wapen van de
Rijksoverheid.

```html
<a class="skip" href="#inhoud">Naar de inhoud</a>
<header class="kop">
  <div class="kop-merk">
    <a class="beeldmerk" href="/" aria-label="Cyberweerbaarheid Monitor – startpagina">
      <span class="lint" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26">…schild…</svg></span>
      <span class="merknaam"><span class="merk-titel">Cyberweerbaarheid</span><span class="merk-sub">Monitor</span></span>
    </a>
  </div>
  <nav class="menubalk" aria-label="Hoofdmenu">
    <div class="wrap menubalk-inner">
      <div class="nav">
        <a href="/" class="actief">Nieuws</a>
        <a href="/nist/">NIST CSF</a>
        <a href="/dashboards">Dashboards</a>
      </div>
      <div class="nav nav-rechts">
        <a href="/beheer">Beheer</a>
        <form method="post" action="/logout" class="inline"><button class="linkknop" type="submit">Uitloggen</button></form>
      </div>
    </div>
  </nav>
</header>
<main class="wrap" id="inhoud">…</main>
```

```css
.kop { background: var(--bg); }
.kop-merk { height: var(--kop-hoogte); position: relative; }
.beeldmerk { position: absolute; top: 0; left: calc(50% - var(--lint-breedte) / 2);
             display: flex; align-items: flex-start; gap: var(--ruimte-3); color: var(--tekst); }
.lint { width: var(--lint-breedte); height: var(--lint-hoogte); background: var(--merk);
        display: flex; align-items: flex-end; justify-content: center; padding-bottom: 10px; color: var(--tekst-op-merk); }
.merknaam { display: flex; flex-direction: column; padding-top: 22px; line-height: var(--lh-merk); white-space: nowrap; }
.merk-titel { font-size: var(--fs-merk-titel); font-weight: var(--fw-vet); }
.merk-sub { font-size: 1.05rem; color: var(--zacht); }

.menubalk { background: var(--merk); }
.menubalk-inner { display: flex; align-items: stretch; justify-content: space-between; flex-wrap: wrap; }
.nav { display: flex; align-items: stretch; flex-wrap: wrap; }
.nav-rechts { margin-left: auto; }
.nav a, .linkknop { color: var(--tekst-op-merk); padding: .75rem 1rem; font: inherit;
                    font-size: var(--fs-op-merk); font-weight: var(--fw-vet); display: flex; align-items: center; }
.nav a:hover, .linkknop:hover { background: var(--merk-hover); text-decoration: none; }
.nav a.actief { background: var(--merk-hover); box-shadow: inset 0 calc(-1 * var(--accentstreep)) 0 var(--tekst-op-merk); }
.linkknop { background: none; border: 0; cursor: pointer; }

.skip { position: absolute; left: -9999px; top: 0; background: var(--merk); color: var(--tekst-op-merk);
        font-size: var(--fs-op-merk); font-weight: var(--fw-vet); padding: .5rem 1rem; z-index: 10; }
.skip:focus { left: 1rem; }
main.wrap { padding-top: var(--ruimte-7); padding-bottom: var(--ruimte-4); }
.wrap { max-width: var(--container); margin: 0 auto; padding: 0 var(--goot); }

@media (max-width: 600px) {
  .kop-merk { height: var(--kop-hoogte-mobiel); }
  .beeldmerk { left: var(--goot); }                     /* lint links uitlijnen */
  .lint { width: var(--lint-breedte-mobiel); height: var(--lint-hoogte-mobiel); padding-bottom: 6px; }
  .merknaam { padding-top: 14px; }
  .merk-titel { font-size: 1.1rem; }
  .nav a, .linkknop { padding: .6rem .55rem; }      /* tekstgrootte blijft --fs-op-merk */
}
```

Regels:
- De menutekst blijft op mobiel 19px (alleen de padding wordt kleiner). Op een smal scherm loopt het menu
  daardoor over twee regels, en dat is de bedoeling.
- Het actieve menu-item heeft een donkerder vlak (`--merk-hover`) en een witte streep van 4px onderaan.
- Inloggen en uitloggen staan rechts in de menubalk.
- Neem altijd de link "Naar de inhoud" op als eerste element in `<body>`.

---

## 2. Voettekst

Een volledig oranje vlak met drie kolommen (2fr 1fr 1fr), op mobiel één kolom. Alle tekst is wit en vet
(minimaal 1.1rem), en links krijgen een `›` ervoor.

```html
<footer class="voettekst">
  <div class="wrap">
    <div class="voet-kolommen">
      <div><h2>Cyberweerbaarheid Monitor</h2><p>Actuele informatie over onze cyberweerbaarheid…</p></div>
      <div><h3>Onderwerpen</h3><ul><li><a href="/">Nieuws</a></li><li><a href="/dashboards">Dashboards</a></li></ul></div>
      <div><h3>Service</h3><ul><li><a href="/login">Inloggen beheer</a></li></ul></div>
    </div>
    <div class="voet-onder"><span>Cyberweerbaarheid Monitor</span><span class="db-label">Database: sqlite</span></div>
  </div>
</footer>
```

```css
.voettekst { background: var(--merk-diep); color: var(--tekst-op-merk); margin-top: var(--ruimte-9); padding: var(--ruimte-8) 0 var(--ruimte-6); }
.voet-kolommen { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: var(--ruimte-7); }
.voettekst h2, .voettekst h3 { color: var(--tekst-op-merk); font-size: 1.25rem; margin-bottom: .6rem; }
.voettekst p, .voettekst li { color: var(--tekst-op-merk); font-size: var(--fs-op-merk); font-weight: var(--fw-vet); margin: 0; }
.voettekst ul { list-style: none; margin: 0; padding: 0; }
.voettekst li { margin-bottom: .35rem; }
.voettekst a { color: var(--tekst-op-merk); }
.voettekst a:hover { color: var(--tekst-op-merk); text-decoration: underline; }
.voettekst a::before { content: "› "; }
.voet-onder { border-top: var(--rand-dun) solid var(--wit-transparant); margin-top: var(--ruimte-7); padding-top: var(--ruimte-4);
              font-size: var(--fs-op-merk); font-weight: var(--fw-vet); display: flex; justify-content: space-between; gap: var(--ruimte-4); flex-wrap: wrap; }
@media (max-width: 700px) { .voet-kolommen { grid-template-columns: 1fr; gap: var(--ruimte-5); } }
```

---

## 3. Knoppen

| Soort | Uiterlijk |
|---|---|
| `.knop` | Achtergrondkleur, 2px oranje rand, donkere vetgedrukte tekst |
| `.knop.primair` | Oranje vlak, witte tekst, 1.1rem vet. Hooguit één per scherm |
| `.knop.gevaar` | Rand en tekst in `--gevaar`, voor verwijderen en wissen |
| `.linkknop` | Knop die eruitziet als een link (in de menubalk) |

```html
<div class="acties">
  <button class="knop primair" type="submit">Opslaan</button>
  <a class="knop" href="/">Annuleren</a>
</div>
<form method="post" action="…/verwijderen" onsubmit="return confirm('Dit bericht verwijderen?')">
  <button class="knop gevaar" type="submit">Verwijderen</button>
</form>
```

```css
.knop { display: inline-block; padding: .5rem 1rem; font: inherit; font-size: var(--fs-knop); font-weight: var(--fw-vet);
        border: var(--rand-knop) solid var(--merk); background: var(--bg); color: var(--tekst); cursor: pointer; }
.knop:hover { background: var(--merk-licht); border-color: var(--merk-hover); color: var(--tekst); text-decoration: none; }
.knop.primair { background: var(--merk); border-color: var(--merk); color: var(--tekst-op-merk); font-size: var(--fs-op-merk); }
.knop.primair:hover { background: var(--merk-hover); border-color: var(--merk-hover); }
.knop.gevaar { border-color: var(--gevaar); color: var(--gevaar); }
.acties { display: flex; gap: var(--ruimte-2); flex-wrap: wrap; align-items: center; margin-top: var(--ruimte-4); }
```

### Filterknoppen (chips)
```html
<div class="chips">
  <a class="chip actief" href="/">Alles</a>
  <a class="chip" href="/?categorie=Tip">Tip</a>
</div>
```
```css
.chips { display: flex; gap: .4rem; flex-wrap: wrap; margin-bottom: var(--ruimte-4); }
.chip { padding: .25rem .75rem; border: var(--rand-knop) solid var(--merk); background: var(--kaart);
        color: var(--tekst); font-size: var(--fs-klein); font-weight: var(--fw-half); }
.chip:hover { background: var(--merk-licht); text-decoration: none; }
.chip.actief { background: var(--merk); border-color: var(--merk); color: var(--tekst-donker-op-merk); } /* kleine tekst → donker */
```

---

## 4. Formuliervelden

Het label staat boven het veld en is half vet. De hint staat eronder, klein en grijs. Velden hebben een
1px-rand in `--veld-rand` en de volle breedte. Bij focus verschijnt een oranje ring van 3px.

```html
<form method="post" class="kaart formulier">
  <label>Titel <input name="title" required maxlength="200"></label>
  <label>Categorie <select name="category"><option>Algemeen</option></select></label>
  <label>Tekst
    <textarea name="body" rows="12" required></textarea>
    <span class="hint">Laat een lege regel tussen alinea's.</span>
  </label>
  <label class="vinkje"><input type="checkbox" name="published" checked> Gepubliceerd</label>
  <div class="acties"><button class="knop primair" type="submit">Opslaan</button></div>
</form>
```

```css
.formulier { display: flex; flex-direction: column; gap: var(--ruimte-4); max-width: 760px; }
.formulier.smal { max-width: 420px; margin: var(--ruimte-7) auto; }          /* inloggen, eerste installatie */
.formulier label { display: flex; flex-direction: column; gap: .3rem; font-weight: var(--fw-half); font-size: var(--fs-knop); }
.formulier label.vinkje { flex-direction: row; align-items: center; gap: var(--ruimte-2); font-weight: var(--fw-normaal); }
input, select, textarea { font: inherit; padding: .55rem .7rem; width: 100%;
                          border: var(--rand-dun) solid var(--veld-rand); background: var(--bg); color: var(--tekst); }
input[type=checkbox] { width: auto; }
.hint { font-weight: var(--fw-normaal); font-size: var(--fs-hint); color: var(--zacht); }
.veldenrij { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--ruimte-4); }
fieldset.keuze { border: var(--rand-dun) solid var(--rand); padding: var(--ruimte-4); display: flex; flex-direction: column; gap: var(--ruimte-3); margin: 0; }
fieldset.keuze legend { font-weight: var(--fw-half); padding: 0 .4rem; }
```

---

## 5. Kaarten en vlakken

```html
<div class="kaart">
  <h2>Grootste gaten</h2>
  …
</div>

<aside class="zijkolom">
  <div class="kaart"><h3>Dashboards</h3><ul class="lijst">…</ul></div>   <!-- grijs vlak, geen rand -->
</aside>

<div class="kpis">
  <div class="kpi"><span class="kpi-waarde">2.1<span class="kpi-van"> / 3.1</span></span>
    <span class="kpi-label">Gemiddelde volwassenheid</span></div>
  <div class="kpi kpi-alarm"><span class="kpi-waarde">1</span><span class="kpi-label">Acties over deadline</span></div>
</div>
```

```css
.kaart { background: var(--kaart); border: var(--rand-dun) solid var(--rand); padding: var(--ruimte-5); margin-bottom: var(--ruimte-4); box-shadow: var(--schaduw); }
.kaart.leeg { text-align: center; color: var(--zacht); padding: var(--ruimte-8) var(--ruimte-4); }
.zijkolom .kaart { background: var(--vlak); border: 0; }
.kolommen { display: grid; grid-template-columns: minmax(0, 1fr) var(--zijkolom); gap: var(--ruimte-5); align-items: start; }
.raster { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: var(--ruimte-4); }

/* kerncijfer: grijs vlak met oranje streep erboven */
.kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: var(--ruimte-4); margin-bottom: var(--ruimte-4); }
.kpi { display: flex; flex-direction: column; padding: var(--ruimte-4) var(--ruimte-5); background: var(--vlak); border: 0; border-top: var(--accentstreep) solid var(--merk); }
.kpi-waarde { font-size: var(--fs-kpi); font-weight: var(--fw-vet); font-variant-numeric: tabular-nums; }
.kpi-van { font-size: 1rem; color: var(--zacht); font-weight: 500; }
.kpi-label { color: var(--zacht); font-size: var(--fs-tabel); }
.kpi-alarm { border-top-color: var(--rood); }
.kpi-alarm .kpi-waarde { color: var(--rood-tekst); }

/* uitgelicht (vastgezet) item */
.bericht { border: 0; border-bottom: var(--rand-dun) solid var(--rand); padding: var(--ruimte-5) 0; }
.bericht.vastgezet { background: var(--merk-licht); padding: var(--ruimte-5); border-bottom: 0; border-top: var(--accentstreep) solid var(--merk); }

/* informatieblok ("Wat doen wij hieraan?") */
.info { border-left: var(--accentstreep) solid var(--merk); }
details.bewerk summary { cursor: pointer; color: var(--link); font-size: var(--fs-tabel); }   /* niet --merk: 3,22:1 */

@media (max-width: 860px) { .kolommen { grid-template-columns: 1fr; } }
```

Labels bij een item:
```html
<span class="label cat-waarschuwing">Waarschuwing</span> <span class="label">Vastgezet</span>
```
```css
.label { font-size: var(--fs-label); font-weight: var(--fw-half); text-transform: uppercase; letter-spacing: .04em;
         padding: .15rem .5rem; background: var(--merk-licht); color: var(--tekst); }
.label.cat-waarschuwing { background: var(--waarschuwing-bg); color: var(--waarschuwing-tekst); }
.label.cat-incident { background: var(--fout-bg); color: var(--fout-tekst); }
.label.cat-tip { background: var(--ok-bg); color: var(--ok-tekst); }
.label.concept { background: var(--rand); color: var(--zacht); }
```

---

## 6. Tabellen

Tabellen hebben horizontale lijnen, geen verticale. Kolomkoppen zijn grijs en half vet, en zijn klikbaar
om te sorteren (▲/▼). Een rij krijgt een lichtoranje vlak als je eroverheen gaat. Getallen staan rechts
uitgelijnd met tabular-nums. Een rij die te laat is, krijgt een rode streep links. Zet brede tabellen in
`.tabel-scroll`.

```html
<div class="tabelkop"><h2>Gegevens</h2><input type="search" id="zoek" placeholder="Zoeken in tabel…"></div>
<div class="tabel-scroll">
  <table class="tabel">
    <thead><tr><th data-kolom="0">Maatregel</th><th>Status</th><th class="getal">Score</th></tr></thead>
    <tbody>
      <tr><td>MFA voor alle accounts</td><td><span class="status st-gereed">Gereed</span></td><td class="getal">5</td></tr>
      <tr class="rij-te-laat"><td>Incident response plan</td><td><span class="status st-open">Open</span> <span class="status st-te-laat">Te laat</span></td><td class="getal">1</td></tr>
    </tbody>
  </table>
</div>
```

```css
.tabel-scroll { overflow-x: auto; }
.tabel { width: 100%; border-collapse: collapse; font-size: var(--fs-tabel); }
.tabel th, .tabel td { text-align: left; padding: .5rem .6rem; border-bottom: var(--rand-dun) solid var(--rand); white-space: nowrap; }
.tabel th { color: var(--zacht); font-weight: var(--fw-half); position: sticky; top: 0; background: var(--kaart); cursor: pointer; user-select: none; }
.tabel th[data-sort=asc]::after { content: " ▲"; }
.tabel th[data-sort=desc]::after { content: " ▼"; }
.tabel tbody tr:hover { background: var(--merk-licht); }
.tabel.compact td { padding: .35rem .5rem; }
.tabel.vast { table-layout: fixed; }               /* gelijke kolombreedtes, bv. in rapporten */
.getal { text-align: right !important; font-variant-numeric: tabular-nums; }
.wrap-cel { white-space: normal !important; min-width: 220px; }
.rij-te-laat td:first-child { box-shadow: inset 3px 0 0 var(--rood); }
.rij-afgerond { opacity: .6; }
.tabelkop { display: flex; justify-content: space-between; align-items: center; gap: var(--ruimte-4); flex-wrap: wrap; margin-bottom: var(--ruimte-3); }

/* statuspillen */
.status { display: inline-block; font-size: var(--fs-mini); font-weight: var(--fw-half); padding: .1rem .5rem; white-space: nowrap; background: var(--rand); color: var(--tekst); }
.st-open { background: var(--st-open-bg); color: var(--st-open-tekst); }
.st-in-uitvoering { background: var(--st-uitvoering-bg); color: var(--st-uitvoering-tekst); }
.st-gereed { background: var(--ok-bg); color: var(--ok-tekst); }
.st-te-laat { background: var(--rood); color: var(--tekst-op-merk); }
.prio-hoog { color: var(--rood-tekst); } .prio-middel { color: var(--prio-middel); } .prio-laag { color: var(--zacht); }

/* bestandsicoon bij bewijsstukken: kleine tekst → donker op oranje, wit op grijs */
.bewijs-icoon { font-size: .62rem; font-weight: var(--fw-vet); padding: .1rem .3rem; min-width: 2.4rem; text-align: center;
                background: var(--merk); color: var(--tekst-donker-op-merk); }
.bewijs-icoon.link { background: var(--zacht); color: var(--bg); }
```

---

## 7. Meldingen

Een vlak in de juiste toon, met een linkerrand van 6px in de tekstkleur (`currentColor`).
Er zijn drie soorten: `ok`, `fout` en `info`.

```html
<div class="melding ok">Bericht geplaatst.</div>
<div class="melding fout">Titel en tekst zijn verplicht.</div>
<div class="melding info">Gefilterd op <strong>Status = Open</strong> (3 van 12 regels). <a href="…">Filter wissen</a></div>
```

```css
.melding { padding: var(--ruimte-3) var(--ruimte-4); margin-bottom: var(--ruimte-4); border-left: var(--meldingstreep) solid currentColor; }
.melding.ok   { background: var(--ok-bg);   color: var(--ok-tekst); }
.melding.fout { background: var(--fout-bg); color: var(--fout-tekst); }
.melding.info { background: var(--info-bg); color: var(--info-tekst); }
```

---

## 8. Links

- **Lopende tekst:** `--link`, zonder onderstreping. Bij hover komt er een onderstreping.
- **Actielinks ("Lees verder", "Alle dashboards"):** class `.lees`, half vet, met `›` ervoor. Zet geen →
  in de tekst zelf.
- **Terug-links:** class `.terug`, met `‹` ervoor.
- **Lijsten met links (zijkolom):** `.lijst`, elk item met een scheidingslijn en `›` voor de link.

```html
<a class="terug" href="/nist/">NIST-overzicht</a>
<a class="lees" href="/nieuws/3">Lees verder</a>
<ul class="lijst">
  <li><a href="/dashboards/1">Kwetsbaarheden</a><span class="klein">42 regels · 29 nov 2026</span></li>
</ul>
```

```css
a { color: var(--link); text-decoration: none; }
a:hover { color: var(--link); text-decoration: underline; }
.lees { font-size: var(--fs-tabel); font-weight: var(--fw-half); }
.lees::before { content: "› "; font-weight: var(--fw-vet); }
.terug { display: inline-block; margin-bottom: var(--ruimte-3); font-size: var(--fs-tabel); }
.terug::before { content: "‹ "; font-weight: var(--fw-vet); }
.lijst { list-style: none; padding: 0; margin: 0 0 var(--ruimte-3); }
.lijst li { padding: var(--ruimte-2) 0; border-bottom: var(--rand-dun) solid var(--rand); display: flex; flex-direction: column; }
.lijst li > a:first-child::before { content: "› "; font-weight: var(--fw-vet); }
.klein { color: var(--zacht); font-size: var(--fs-klein); }
```

Links in een lichtoranje of grijs vlak worden extra onderstreept, zodat ze ook zonder kleur herkenbaar
zijn. `--link` haalt daar 4,77:1 en 4,81:1. Koppen die als link dienen, blijven `--tekst`:
```css
.bericht.vastgezet a:not(.knop), .melding.info a, .tabel tbody tr:hover a:not(.knop) {
  color: var(--link-op-licht); text-decoration: underline;
}
.bericht.vastgezet h2 a:not(.knop) { color: var(--tekst); text-decoration: none; }  /* specificiteit hoger dan de regel erboven */
```

---

## 9. Grafieken (Chart.js)

Chart.js tekent op een canvas en kan CSS-variabelen niet direct gebruiken. Lees ze daarom uit:

```js
const css = getComputedStyle(document.documentElement);
const token = (naam) => css.getPropertyValue(naam).trim();
const PALET = Array.from({ length: 10 }, (_, i) => token(`--grafiek-${i + 1}`));
const tekstKleur = token("--grafiek-as-tekst");
const rasterKleur = token("--grafiek-raster");
```

Regels uit de app:
- **Statuswaarden** krijgen stoplichtkleuren:
  - Gereed, Opgelost, Gemeld en Laag → `--groen`
  - Deels, In uitvoering, Gepland en Middel → `--oranje`
  - Open, Niet, Geklikt en Hoog → `--rood`
  - Kritiek → `--rood-diep`
  - Meerdere waarden binnen één groep krijgen elk een eigen tint uit `--grafiek-*-tinten`.
- **Balken zonder statuswaarden** (systemen, afdelingen, maanden) in één kleur: `--grafiek-eenkleur`.
- **Ja/Nee krijgt geen** rood of groen.
- **Overige categorieën** (bv. ringdiagram per incidenttype) gebruiken `--grafiek-1` … `--grafiek-10`.
- **Geen afgeronde balken** (`borderRadius: 0`). Bij lange labels (meer dan 14 tekens) gebruik je
  horizontale balken en kort je de labels af op 20 tekens met "…".
- **Radar:** "Huidig" = `--grafiek-eenkleur` met een vulling van 18% dekking, "Doel" = `--grafiek-doel`
  gestippeld (6/4).
