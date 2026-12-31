import type { LocaleFile } from "../types";

// One page for riders from Bosnia-Herzegovina, Croatia and Serbia, in Latin
// script, informal "ti". Wording is chosen to dodge words the three standards
// spell differently (no nominative "vrijeme/vreme", no "tačka/točka", no
// "gdje/gde", future clitic always before the verb); durations use "h" so that
// 80, 84 and 90 all stay grammatical. Forced choices are listed in the notes.
const sh: LocaleFile = {
  code: "sh",
  name: "Bosanski / Hrvatski / Srpski",
  ogLocale: "sr_RS",
  intl: "sr-Latn",
  alsoFor: ["sr", "hr", "bs"],
  // A neutral badge: no single flag stands for this language.
  flag: `<rect width="60" height="40" fill="#2f3957"/><text x="30" y="27" font-size="19" font-weight="700" text-anchor="middle" fill="#fff" font-family="system-ui, sans-serif">BHS</text>`,
  strings: {
    meta: {
      title: "Kalkulator vožnje Paris–Brest–Paris {year}",
      description:
        "Isplaniraj svoju randonneursku avanturu Paris-Brest-Paris {year} uz ovaj (potpuno neslužbeni) PBP kalkulator vožnje. Napravi optimalan raspored, razradi strategiju i ostani ispred vremenskih limita.",
      keywords:
        "Paris-Brest-Paris, Pariz-Brest-Pariz, PBP, PBP {year}, biciklistički događaj, kalkulator vožnje, planiranje breveta, brevet, praćenje napretka, biciklizam na duge staze, randonneur, randoneri",
    },
    header: {
      unofficial: "(potpuno neslužbeno)",
      title: "Kalkulator vožnje Paris–Brest–Paris {year}",
    },
    footer: {
      madeBy: "U Kanadi napravio",
    },
    nav: {
      language: "Jezik",
      about: "O stranici",
      close: "Zatvori",
    },
    provisional:
      "Privremeno: ACP još nije objavio kompletnu rutu za {year}. Udaljenosti označene znakom ≈ su privremene, vremena zatvaranja kontrola označena znakom ≈ približno su izračunata prema vremenima iz 2023. godine, a startne grupe prikazane su po vremenu starta dok ne dobiju slova.",
    summary: {
      label: "Tvoj plan",
      finish: "Cilj",
      elapsed: "Proteklo",
      inHand: "Rezerva",
    },
    chart: {
      xAxisLabel: "Kilometri",
      yAxisLabel: "Sati",
      night: "Noć",
      arrivalTime: "Dolazak",
      departureTime: "Polazak",
      controlCloses: "Kontrola se zatvara:",
      timeInHand: "Vremenska rezerva",
      distanceTo: "Udaljenost do grada",
      projectedTime: "Predviđeno trajanje",
      projectedFinishTime: "Predviđeni dolazak na cilj",
      limitAverage: "Srednja brzina za {0} h",
      closingLine: "Zatvaranje kontrola",
      bulge: "Glavnina (procena)",
      bulgeAbout: "O glavnini",
      bulgeInfo:
        "Gde će verovatno biti većina učesnika, prema vremenima dolaska sa PBP {0}. Na svakoj kontroli svetlija traka je najkraći period u kojem je stigla polovina učesnika, a tamnija najkraći u kojem je stigao svaki peti. Ruta se menja od izdanja do izdanja, pa ovo uzmi kao orijentir.",
      label: "Grafikon predviđenog trajanja vožnje u odnosu na udaljenost",
    },
    instructions:
      "Kako se koristi: prvo izaberi startnu grupu, srednju brzinu i boravak na kontrolama. Zatim prilagodi parametre za svaku etapu vožnje. Zadrži miš na oznakama na grafikonu iznad za više informacija o svakoj kontroli.",
    settings: {
      generalSettings: "Osnovni parametri",
      startingWave: "Startna grupa",
      speed: "Brzina (km/h)",
      timeAtCtrl: "Boravak na kontrolama (sati)",
      hoursGroup: "{0} h",
      waveSpecial: "specijalni bicikli",
      waveWomen: "ženska grupa",
      waveAll: "svi bicikli",
      nightSlowdown: "Vozi sporije noću",
      nightSlowdownAbout: "O sporijoj vožnji noću",
      nightSlowdownHint:
        "Prema podacima učesnika PBP 2023: {0}% sporije druge noći, {1}% treće i {2}% četvrte. Prva noć i etape sa sopstvenom brzinom se ne menjaju.",
    },
    timeTable: {
      distance: "Udaljenost",
      speed: "Brzina",
      speedUnit: "Brzina (km/h)",
      elapsedTime: "Proteklo",
      control: "Kontrola",
      controlClosed: "Kontrola zatvorena u {0}",
      overLimit: "Preko limita od {0} h",
      arrival: "Dolazak",
      arrivalTime: "Termin dolaska",
      timeInHand: "Rezerva",
      hoursAtCtrl: "Sati na kontroli",
      departure: "Polazak",
      departureTime: "Termin polaska",
      controlPoint: "Kontrola",
      foodOnly: "Samo hrana i usluge, nije kontrola",
      startFinish: "Start i cilj",
      estimated: "Privremena udaljenost, ACP je još nije objavio",
      speedTo: "Brzina do grada {0} (km/h)",
      hoursAt: "Sati u gradu {0}",
    },
    about: {
      title: "O ovoj stranici",
      aboutCopy:
        "Ovaj kalkulator je napravljen da ti pomogne u planiranju vremenske strategije za {0} {year}. Koliko brzo voziti? Na kojem kilometru stati i odspavati? Koliko vremena sebi možeš priuštiti uz peciva na kontrolama? Poigraj se opcijama i isprobaj razne varijante.{1}Osim što postavljaš osnovne srednje brojke za brzinu i boravak na kontrolama, možeš ih prilagoditi i za svaku etapu posebno.{1}Profi preporuka: zadrži miš na kontrolama na grafikonu za detaljan prikaz vremenske rezerve i udaljenosti do iduće kontrole.",
      factorsTitle: "Nekoliko važnih faktora koje treba imati na umu",
      factorsStart: "Po svoj prilici ćeš krenuti brže nego što planiraš.",
      factorsNight: "Noću ćeš voziti sporije.",
      factorsWeather:
        "Vremenske prilike će se odraziti na tvoju brzinu i na to koliko se zadržavaš na kontrolama.",
      factorsPrepared:
        "Na 1200 km mnogo toga će se dogoditi. Ovaj kalkulator može pomoći u planiranju vožnje, ali pripremi se na to da ćeš se u hodu prilagođavati novim okolnostima.",
      questionsTitle: "Pitanja i povratne informacije",
      questionsCopy:
        "Moguće je da su neke pretpostavke na ovoj stranici potpuno pogrešne! Molim te, greške prijavi na {0}. Sve ostale povratne informacije slobodno pošalji preko platformi ispod.",
      signOff: "Vidimo se na putu!{0}Mark Allen",
    },
    notFound: {
      title: "Stranica nije pronađena",
      body: "Nažalost, nismo našli ono što tražiš.",
      home: "Idi na početnu",
    },
  },
};

export default sh;
