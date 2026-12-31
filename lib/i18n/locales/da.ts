import type { LocaleFile } from "../types";

// Informal "du", as on Audax Randonneurs Danemark's own pages. Club terms:
// brevet, kontrol / kontrolsted, lukketid, tidsgrænse, margin, startgruppe.
const da: LocaleFile = {
  code: "da",
  name: "Dansk",
  ogLocale: "da_DK",
  // Dannebrog is 37:28; cropped at the fly to fill the 3:2 frame.
  flag: `<rect width="60" height="40" fill="#c8102e"/><rect x="17.14" width="5.72" height="40" fill="#fff"/><rect y="17.14" width="60" height="5.72" fill="#fff"/>`,
  strings: {
    meta: {
      title: "Turberegner til Paris–Brest–Paris {year}",
      description:
        "Planlæg dit randonneur-eventyr på Paris-Brest-Paris {year} med denne (helt uofficielle) PBP-turberegner. Optimer din tidsplan, læg din strategi, og hold dig inden for tidsgrænserne.",
      keywords:
        "Paris-Brest-Paris, PBP, PBP {year}, cykelløb, turberegner, brevet, brevetplanlægning, tidsplan, langdistancecykling, randonneur, audax",
    },
    header: {
      unofficial: "(helt uofficiel)",
      title: "Turberegner til Paris–Brest–Paris {year}",
    },
    footer: {
      madeBy: "Lavet i Canada af",
    },
    nav: {
      language: "Sprog",
      about: "Om",
      close: "Luk",
    },
    provisional:
      "Foreløbig: ACP har endnu ikke offentliggjort hele ruten for {year}. Distancer markeret med ≈ er pladsholdere, kontrollernes lukketider markeret med ≈ er anslået ud fra tiderne i 2023, og startgrupperne vises efter starttid, indtil de får tildelt bogstaver.",
    summary: {
      label: "Din plan",
      finish: "Mål",
      elapsed: "Forløbet tid",
      inHand: "Tidsmargin",
    },
    chart: {
      xAxisLabel: "Kilometer",
      yAxisLabel: "Timer",
      night: "Nat",
      arrivalTime: "Ankomsttid",
      departureTime: "Afgangstid",
      controlCloses: "Kontrollen lukker:",
      timeInHand: "Tidsmargin",
      distanceTo: "Distance til",
      projectedTime: "Forventet tid",
      projectedFinishTime: "Forventet sluttid",
      limitAverage: "{0}-timers snit",
      closingLine: "Kontrollernes lukketider",
      bulge: "Hovedfeltet (anslået)",
      bulgeAbout: "Om hovedfeltet",
      bulgeInfo:
        "Hvor de fleste ryttere sandsynligvis er, ud fra ankomsttiderne i PBP {0}. Ved hver kontrol er det lyse bånd det korteste tidsrum, hvor halvdelen af rytterne ankom, og det mørke det korteste, hvor hver femte ankom. Ruten ændrer sig fra gang til gang, så brug det som en rettesnor.",
      label: "Diagram over forventet forløbet tid i forhold til distance",
    },
    instructions:
      "Vejledning: Start med at vælge din startgruppe, din gennemsnitsfart og tiden på kontrollerne. Tilpas derefter indstillingerne for hver etape af din tur. Hold musen over punkterne på grafen ovenfor for at se mere om hvert kontrolsted.",
    settings: {
      generalSettings: "Generelle indstillinger",
      startingWave: "Startgruppe",
      speed: "Fart (km/h)",
      timeAtCtrl: "Tid på kontroller (timer)",
      hoursGroup: "{0} timer",
      waveSpecial: "specialcykler",
      waveWomen: "kvindegruppe",
      waveAll: "alle cykler",
      nightSlowdown: "Kør langsommere om natten",
      nightSlowdownAbout: "Om langsommere fart om natten",
      nightSlowdownHint:
        "Ud fra data om rytterne i PBP 2023: {0} % langsommere den anden nat, {1} % den tredje og {2} % den fjerde. Den første nat og etaper med egen fart ændres ikke.",
    },
    timeTable: {
      distance: "Distance",
      speed: "Fart",
      speedUnit: "Fart (km/h)",
      elapsedTime: "Forløbet tid",
      control: "Kontrol",
      controlClosed: "Kontrollen lukkede kl. {0}",
      overLimit: "Over tidsgrænsen på {0} timer",
      arrival: "Ankomst",
      arrivalTime: "Ankomsttid",
      timeInHand: "Tidsmargin",
      hoursAtCtrl: "Timer på kontrol",
      departure: "Afgang",
      departureTime: "Afgangstid",
      controlPoint: "Kontrolsted",
      foodOnly: "Kun mad og service, ikke et kontrolsted",
      startFinish: "Start og mål",
      estimated: "Pladsholder-distance, endnu ikke offentliggjort af ACP",
      speedTo: "Fart til {0} (km/h)",
      hoursAt: "Timer i {0}",
    },
    about: {
      title: "Om denne side",
      aboutCopy:
        "Denne beregner er lavet til at hjælpe dig med at planlægge din tidsstrategi til {0} {year}. Hvor hurtigt skal du køre? Hvor skal du stoppe for at sove? Hvor meget tid har du råd til at bruge på at spise bagværk på kontrolstederne? Leg med indstillingerne, og afprøv forskellige scenarier.{1}Ud over at sætte generelle gennemsnit for fart og tid på kontrollerne kan du også tilpasse dem for hver etape.{1}Pro-tip: Hold musen over kontrolstederne på grafen for at få en oversigt over din tidsmargin og distancen til næste kontrol.",
      factorsTitle: "Nogle vigtige ting at tænke på",
      factorsStart: "Du lægger sandsynligvis hurtigere ud, end du har tænkt dig.",
      factorsNight: "Du kører langsommere om natten.",
      factorsWeather:
        "Vejret påvirker din fart, og hvor længe du bliver på kontrollerne.",
      factorsPrepared:
        "Der sker meget på 1200 km. Beregneren kan hjælpe dig med at planlægge turen, men vær klar til at tilpasse dig undervejs, når forholdene ændrer sig.",
      questionsTitle: "Spørgsmål og feedback",
      questionsCopy:
        "Der kan være antagelser her, som er helt forkerte! Meld gerne fejl på {0}. Du er velkommen til at sende al anden feedback på platformene nedenfor.",
      signOff: "Vi ses på landevejen!{0}Mark Allen",
    },
    notFound: {
      title: "Siden blev ikke fundet",
      body: "Beklager, vi kunne ikke finde det, du ledte efter.",
      home: "Til forsiden",
    },
  },
};

export default da;
