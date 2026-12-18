/* ==========================================================================
   ARSANO — produktdata
   --------------------------------------------------------------------------
   Här ligger allt produktinnehåll. Lägg till en ny produkt genom att kopiera
   ett block nedan och fylla i fälten. Inget annat behöver ändras – både
   produktlistan och produktsidan läser från den här filen.

   Fält:
     id        unikt kortnamn, används i adressen (produkt.html?p=DITT-ID)
     namn      produktnamn
     kicker    kort undertitel, en rad
     status    "tillganglig" | "utveckling" | "kommande"
     accent    produktens accentfärg (hex)
     kort      kort beskrivning till produktkortet, 1–2 meningar
     ingress   längre inledning på produktsidan
     bild      sökväg till huvudbild (utelämna för produkter utan bild)
     kortbild  bild på produktkortet (valfritt, annars används bild)
     film      sökväg till film (mp4) som spelas på repeat på produktsidan,
               i stället för bild. filmbild = stillbild som visas innan filmen laddat
     punkter   [{rubrik, text}] – huvudegenskaper
     spec      [[etikett, värde]] – teknisk data
     anvandning[] och avsedd[] – listor på produktsidan
     galleri   [{bild, text}] – bildsekvens (valfritt)
     datablad  sökväg till PDF (valfritt)
     miljodatablad sökväg till miljödatablad i PDF (valfritt)
     publik    true = syns med egen produktsida.
               false = visas som platshållare, ingen detaljsida.
   ========================================================================== */

const PRODUKTER = [

  {
    id: "xmarkr",
    namn: "Xmarkr",
    kicker: "Modulärt luftburet mål",
    status: "tillganglig",
    accent: "#E9530A",
    publik: true,
    logotyp: "assets/img/xmarkr-logo-ljus.png",
    bild: "assets/img/xmarkr-hero.png",
    kortbild: "assets/img/xmarkr-kort.png",
    film: "assets/video/xmarkr-film.mp4",
    filmbild: "assets/video/xmarkr-film-poster.jpg",
    kort: "Luftburet mål för C-UAS- och skjututbildning. Vid träff frigörs ett högkontrastpulver som ger omedelbar visuell indikering – helt utan elektronik.",
    ingress: "Xmarkr är ett modulärt luftburet mål för realistisk C-UAS- och skjututbildning. Vid träff frigörs ett högkontrastpulver som ger en tydlig och omedelbar visuell indikering – helt utan elektronik eller sensorer. Systemet monteras utan specialverktyg och är utvecklat för låg logistisk belastning, hög driftsäkerhet och enkel återställning mellan övningsmoment.",

    punkter: [
      { rubrik: "Omedelbar träffindikering", text: "Pulvermolnet syns på avstånd och i realtid, vilket ger direkt feedback och effektivare utvärdering." },
      { rubrik: "Ingen elektronik eller batteri", text: "Rent mekanisk funktion. Fungerar i alla miljöer och är alltid redo." },
      { rubrik: "Verktygsfri montering", text: "Monteras på sekunder i fält utan specialverktyg." },
      { rubrik: "Tål upprepade träffar", text: "Tål omkring 15–20 träffar beroende på avstånd." },
      { rubrik: "Modulär och återanvändbar bas", text: "Endast förbrukningskomponenterna byts mellan övningsmoment." },
      { rubrik: "Låg logistisk belastning", text: "Kompakt, lätt och enkel att transportera och hantera." },
      { rubrik: "Miljöanpassade förbrukningsdelar", text: "Reducerad miljöpåverkan efter genomförd övning." }
    ],

    spec: [
      ["Totalmassa (utan motvikt)", "ca 120g"],
      ["Totalmassa (inklusive motvikt)", "ca 160g"],
      ["Målets storlek", "235 x 235 x 24 mm"],
      ["Motviktens storlek", "Ø 33 x 60 mm"],
      ["Linlängd", "7.5 m (15m med motvikt)"],
      ["Höljesmaterial", "Miljöplast"],
      ["Markeringsmedium", "Högkontrastpulver (vitt)"],
      ["Linmaterial", "Dyneema® / PP"],
      ["Drifttemperatur", "−30 till +55 °C"]
    ],

    galleri: [
      { bild: "assets/img/xmarkr-funktion-mork.png", text: "01 Träff · 02 Frigöring · 03 Indikation" }
    ],
    
  },

  {
    id: "smarkr",
    namn: "Smarkr",
    kicker: "Mål för högre hastigheter",
    status: "utveckling",
    accent: "#9AA0A6",
    publik: true,
    logotyp: "assets/img/smarkr-logo-ljus.png",
    bild: "assets/img/smarkr-kort.png",
    kort: "Mål med stabil flygbana i högre hastigheter, för automatkarbin, kulsprutor, vapenstationer eller interceptorer.",
    ingress: "SMARKR är ett mål utformat för att ha en stabil flygbana och i högre hastigheter. Målet lämpar sig väl att verka med automatkarbin, kulsprutor, vapenstationer eller interceptorer. Målet är biologiskt nedbrytbart och ger indikation av träff genom ett högkontrastpulver."
    /* spec: [ ["Totalmassa", "…"], ["Målets storlek", "…"] ]  ← fyll i när data finns */
  }

  /* --- Platshållare för kommande produkter. Sätt tillbaka (ta bort
         kommentaren) för att visa det gråa kortet "Fler system" igen. -------
  ,{
    id: "kommande-a",
    namn: "Under utveckling",
    kicker: "Ej annonserad",
    status: "kommande",
    publik: false,
    kort: "Ytterligare system är under utveckling. Information lämnas när produkten annonseras."
  },

  {
    id: "kommande-b",
    namn: "Under utveckling",
    kicker: "Ej annonserad",
    status: "kommande",
    publik: false,
    kort: "Ytterligare system är under utveckling. Information lämnas när produkten annonseras."
  }
  ------------------------------------------------------------------------ */

  /* --- Mall för ny produkt: kopiera, avkommentera och fyll i --------------
  ,{
    id: "produktnamn",
    namn: "Produktnamn",
    kicker: "Kort undertitel",
    status: "tillganglig",
    accent: "#0F1113",
    publik: true,
    bild: "assets/img/produktnamn.png",
    kort: "En eller två meningar till produktkortet.",
    ingress: "Längre inledande text på produktsidan.",
    punkter: [ { rubrik: "Egenskap", text: "Förklaring." } ],
    spec: [ ["Etikett", "Värde"] ],
    anvandning: [ "Användningsområde" ],
    avsedd: [ "Målgrupp" ],
    datablad: "assets/dokument/Produktnamn-datablad.pdf"
  }
  ------------------------------------------------------------------------ */

];

const STATUSTEXT = {
  tillganglig: "Tillgänglig",
  utveckling:  "Under utveckling",
  kommande:    "Ej annonserad"
};
