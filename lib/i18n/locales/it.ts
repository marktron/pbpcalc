import type { LocaleFile } from "../types";

const it: LocaleFile = {
  code: "it",
  name: "Italiano",
  ogLocale: "it_IT",
  flag: `<rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ce2b37"/>`,
  strings: {
    meta: {
      title: "Calcolatore di tabella di marcia Paris–Brest–Paris {year}",
      description:
        "Pianifica la tua Paris-Brest-Paris {year} con questo calcolatore (del tutto non ufficiale). Organizza la tabella di marcia, prepara la strategia e resta entro i tempi limite.",
      keywords:
        "Paris-Brest-Paris, Parigi-Brest-Parigi, PBP, PBP {year}, ciclismo, tabella di marcia, brevetto, randonnée, randonneur, lunga distanza",
    },
    header: {
      unofficial: "(del tutto non ufficiale)",
      title: "Calcolatore di tabella di marcia Paris–Brest–Paris {year}",
    },
    footer: {
      madeBy: "Realizzato in Canada da",
    },
    nav: {
      language: "Lingua",
      about: "Informazioni",
      close: "Chiudi",
    },
    provisional:
      "Provvisorio: l'ACP non ha ancora pubblicato il percorso completo del {year}. Le distanze con ≈ sono indicative, gli orari di chiusura dei controlli con ≈ sono stimati dagli orari del 2023, e le batterie di partenza sono indicate per orario finché non vengono assegnate le lettere.",
    summary: {
      label: "Il tuo piano",
      finish: "Arrivo",
      elapsed: "Tempo impiegato",
      inHand: "Margine",
    },
    chart: {
      xAxisLabel: "Chilometri",
      yAxisLabel: "Ore",
      night: "Notte",
      arrivalTime: "Arrivo",
      departureTime: "Partenza",
      controlCloses: "Chiusura del controllo:",
      timeInHand: "Margine",
      distanceTo: "Distanza fino a",
      projectedTime: "Tempo previsto",
      projectedFinishTime: "Tempo finale previsto",
      limitAverage: "Media delle {0} ore",
      closingLine: "Chiusura dei controlli",
      bulge: "Grosso del gruppo (stima)",
      bulgeAbout: "Informazioni sul grosso del gruppo",
      bulgeInfo:
        "Dove si troverà probabilmente il grosso dei partecipanti, in base agli orari di arrivo della PBP {0}. A ogni controllo, la fascia chiara è l'intervallo più breve in cui è arrivata metà dei partecipanti, quella scura il più breve in cui ne è arrivato 1 su 5. Il percorso cambia da un'edizione all'altra: prendila come un'indicazione.",
      label: "Grafico del tempo previsto in funzione della distanza",
    },
    instructions:
      "Istruzioni: scegli la batteria di partenza, la velocità media e il tempo di sosta ai controlli. Poi personalizza i valori per ogni tappa. Passa il mouse sui punti del grafico qui sopra per vedere più dettagli su ogni controllo.",
    settings: {
      generalSettings: "Impostazioni generali",
      startingWave: "Batteria di partenza",
      speed: "Velocità (km/h)",
      timeAtCtrl: "Sosta ai controlli (ore)",
      hoursGroup: "{0} ore",
      waveSpecial: "bici speciali",
      waveWomen: "solo donne",
      waveAll: "tutte le bici",
      nightSlowdown: "Più piano di notte",
      nightSlowdownAbout: "Informazioni sull'andatura di notte",
      nightSlowdownHint:
        "Dai tempi dei partecipanti alla PBP 2023: {0}% più piano la seconda notte, {1}% la terza e {2}% la quarta. La prima notte e i tratti con una velocità propria non cambiano.",
    },
    timeTable: {
      distance: "Distanza",
      speed: "Velocità",
      speedUnit: "Velocità (km/h)",
      elapsedTime: "Tempo impiegato",
      control: "Controllo",
      controlClosed: "Controllo chiuso alle {0}",
      overLimit: "Oltre il tempo limite di {0} ore",
      arrival: "Arrivo",
      arrivalTime: "Ora di arrivo",
      timeInHand: "Margine",
      hoursAtCtrl: "Ore al controllo",
      departure: "Partenza",
      departureTime: "Ora di partenza",
      controlPoint: "Controllo",
      foodOnly: "Solo ristoro e servizi, non è un controllo",
      startFinish: "Partenza e arrivo",
      estimated: "Distanza indicativa, non ancora pubblicata dall'ACP",
      speedTo: "Velocità fino a {0} (km/h)",
      hoursAt: "Ore a {0}",
    },
    about: {
      title: "Informazioni sul sito",
      aboutCopy:
        "Questo calcolatore ti aiuta a pianificare la tabella di marcia per la {0} {year}. A che velocità andare? Dove fermarti a dormire? Quanto tempo puoi permetterti di passare a mangiare dolci ai controlli? Gioca con le opzioni per provare scenari diversi.{1}Oltre alle medie generali di velocità e di sosta ai controlli, puoi personalizzarle per ogni tappa.{1}Consiglio: passa il mouse sui controlli nel grafico per vedere il tuo margine e la distanza fino al controllo successivo.",
      factorsTitle: "Alcune cose importanti da considerare",
      factorsStart: "Probabilmente partirai più veloce di quanto vorresti.",
      factorsNight: "Di notte andrai più piano.",
      factorsWeather:
        "Il meteo influirà sulla tua velocità e sul tempo che passerai ai controlli.",
      factorsPrepared:
        "In 1200 km succedono molte cose. Questo calcolatore aiuta a pianificare, ma preparati ad adattarti sul momento quando le circostanze cambiano.",
      questionsTitle: "Domande e commenti",
      questionsCopy:
        "Alcune ipotesi fatte qui potrebbero essere del tutto sbagliate! Segnala eventuali errori su {0}. Per ogni altro commento, scrivimi sulle piattaforme qui sotto.",
      signOff: "Ci vediamo sulla strada!{0}Mark Allen",
    },
    notFound: {
      title: "Pagina non trovata",
      body: "Non abbiamo trovato quello che cercavi.",
      home: "Torna alla home",
    },
  },
};

export default it;
