# Arsano – webbplats

Statisk webbplats i ren HTML, CSS och JavaScript. Inget bygg­steg, inget ramverk och
ingen server­kod – filerna kan laddas upp som de är till valfritt webbhotell.

## Innehåll

```
index.html              Startsida – logotyp och slogan, Om oss, Produkter och Kontakt
produkt.html            Produktsida, byggs från produktdata (produkt.html?p=xmarkr)
assets/css/style.css    All formgivning
assets/js/produkter.js  ← ALLT PRODUKTINNEHÅLL LIGGER HÄR
assets/js/app.js        Produktkort på startsidan, produktsida, toppraden
assets/img/             Logotyper och produktbilder
assets/dokument/        Datablad (PDF)
```

Webbplatsen har ljus, benvit botten med mörkt band överst. Startsidan börjar med den stora ARSANO-ordbilden
(`assets/img/arsano-ordbild.png`). Under den kommer Om oss (Vad vi gör), därefter Produkter
som klickbara kort, Tjänster och sist sidfoten med EU- och Sverigeflagga. Raden högst upp är
genomskinlig och blir mörk med en liten logotyp när ordbilden rullats förbi.

Färgerna för uppdateringen ligger sist i `style.css` (`--white`, `--paper`) och skriver över de
ljusa reglerna ovanför.

Enda länken i menyn är **Produkter**, som hoppar till produktkorten på startsidan. Varje
kort leder till en egen produktsida, och därifrån tar man sig tillbaka genom att klicka på
logotypen eller på Produkter.

Sloganen "Tillgängligt och användarvänligt" visas inte längre. Vill du ha tillbaka den,
lägg `<p class="start-slogan">…</p>` efter ordbilden i `index.html`.

## Språk (svenska, engelska, ukrainska)

Uppe till höger finns tre runda flaggor. Valet sparas i webbläsaren, och första gången
väljs språk efter besökarens webbläsarinställning (svenska, ukrainska, annars engelska).
Länk direkt till ett språk: `index.html?lang=uk`, `?lang=en` eller `?lang=sv`.

**Du skriver bara på svenska.** Översättningarna ligger i `assets/sprak/en.js` och
`assets/sprak/uk.js` och slås upp på den svenska texten själv – det finns inga nycklar att
hålla reda på. Vid varje push till GitHub körs `verktyg/oversatt.mjs` automatiskt
(`.github/workflows/oversatt.yml`). Det läser sidorna, hittar text som är ny eller ändrad,
översätter bara den, tar bort det som inte längre används och sparar språkfilerna i en egen
commit. Kör `git pull` efteråt så att du har dem lokalt.

- **Engångsinställning:** lägg en API-nyckel som hemlighet i repot under Settings →
  Secrets and variables → Actions: `ANTHROPIC_API_KEY` (Claude) eller `DEEPL_API_KEY` (DeepL).
- **Rätta en översättning:** ändra direkt i `en.js`/`uk.js`. Rättelsen ligger kvar tills
  den svenska texten ändras.
- **Text som inte ska översättas:** lägg `translate="no"` på elementet.
- Saknas en översättning visas den svenska texten tills verktyget har körts.
- Köra själv: `cd verktyg && npm install && ANTHROPIC_API_KEY=... node oversatt.mjs`
  (`--kontroll` visar bara vad som saknas).
- Nya HTML-sidor i rotmappen kommer med automatiskt, så länge de laddar
  `assets/js/sprak.js` i `<head>` och har `<div class="sprakval" data-sprakval></div>` i sidhuvudet.

## Lägga till en produkt

Öppna `assets/js/produkter.js` och lägg till ett block i listan. Längst ned i filen finns
en färdig mall att kopiera. Produkten dyker automatiskt upp som kort på startsidan och får en egen
sida – ingen HTML behöver ändras.

Viktiga fält:

| Fält | Betydelse |
|---|---|
| `id` | Kortnamn utan mellanslag. Blir adressen: `produkt.html?p=DITT-ID` |
| `publik` | `true` ger ett produktkort och en egen produktsida. `false` samlas i ett gråat kort "Fler system – under utveckling" |
| `status` | `"tillganglig"`, `"utveckling"` eller `"kommande"` |
| `accent` | Produktens färg, syns som en tunn rad överst på produktkortet |
| `spec` | Lista med `["Etikett", "Värde"]` som blir tabellen Teknisk data |
| `kortbild` | Bild på produktkortet på startsidan. Utelämnas den används `bild` |
| `film` | Film (mp4) som spelas tyst på repeat på produktsidan i stället för bilden. `filmbild` är stillbilden som visas innan filmen laddat. Filmen ska helst sakna ljudspår |
| `datablad` | Sökväg till PDF. Utelämna fältet om datablad saknas |
| `miljodatablad` | Sökväg till miljödatablad i PDF. Ger en andra nedladdningsknapp under databladet. Utelämna fältet om det saknas |

Produkter som inte är annonserade lämnar du kvar som `publik: false`. De syns då bara som
ett gråat kort bland produkterna, vilket signalerar att portföljen växer utan att avslöja något.

Bilder lägger du i `assets/img/`, filmer i `assets/video/` och datablad i `assets/dokument/`.

Teknisk data, logotyp och text visas till vänster på produktsidan, film eller bild till höger.

## Innan publicering

Följande behöver fyllas i – sök efter hakparenteser i filerna:

- `index.html`, avsnittet Kontakt – telefonnummer, organisationsnummer och säte
- `assets/dokument/Xmarkr-miljodatablad.pdf` – filen som ligger där nu är en platshållare
  och behöver bytas mot det riktiga miljödatabladet. Sökvägen är densamma, så ingen kod
  behöver ändras.

Gå också igenom texterna på startsidan och under Allmän info. De är skrivna utifrån den
konstruktionsfilosofi som framgår av Xmarkr-databladet och bör läsas igenom så att de
stämmer med hur du själv vill beskriva verksamheten. Ingen text innehåller påståenden om
certifieringar, referenskunder eller årtal – lägg bara till sådant du kan styrka.

## Publicering

- **GitHub Pages** – lägg mappen i ett repo, aktivera Pages under Settings → Pages.
- **Netlify / Cloudflare Pages** – dra och släpp mappen i webbgränssnittet.
- **Vanligt webbhotell** – ladda upp hela mappen med FTP.

Ingen av sidorna kräver HTTPS-specifika funktioner, men använd HTTPS ändå.

## Typsnitt

Rubriker och brödtext använder Inter, som hämtas från Google Fonts. Om besökaren är offline
eller om du tar bort `<link>`-taggen faller sidan tillbaka på systemets standardtypsnitt
(San Francisco, Segoe UI, Roboto) och ser fortfarande bra ut. Vill du slippa externa anrop
helt kan du ladda ned Inter och lägga in det som `@font-face` i `style.css`.

## Logotypen

Tre varianter finns i `assets/img/`:

- `arsano-mark.png` – vit cirkel med svart ordbild, genomskinlig utanför cirkeln. Används i
  sidhuvud och sidfot, det vill säga mot mörk bakgrund.
- `arsano-mark-ink.png` – enbart de svarta strecken, genomskinlig bakgrund. För ljusa ytor,
  tryck och dokument.
- `favicon.png` – flikikon.

Alla tre är genererade ur originalbilden i 512 px. Har du logotypen som vektor (SVG eller
AI) är det värt att byta ut dem – då blir märket knivskarpt i alla storlekar.

## Att tänka på framöver

- Menyn ligger i både `index.html` och `produkt.html`. Lägger du till en menypost behöver du
  göra det på båda ställena.
- Om oss nås direkt via `index.html#om-oss` – praktiskt att länka till i mejl.
- Vill du ha ett kontaktformulär i stället för e-postlänkar går det att koppla in Formspree
  eller Netlify Forms – de tar emot inskick utan att du behöver egen server.
