import type { LocaleFile } from "../types";

// Informal je/jij, as Dutch and Flemish randonneur clubs write to their riders.
// Terms follow Randonneurs Nederland (controle, brevetkaart, sluitingstijd,
// tijdslimiet, startgroep); the event keeps its French name, as on their site.
const nl: LocaleFile = {
  code: "nl",
  name: "Nederlands",
  ogLocale: "nl_NL",
  flag: `<rect width="60" height="13.34" fill="#ae1c28"/><rect y="13.33" width="60" height="13.34" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#21468b"/>`,
  strings: {
    meta: {
      title: "Ritcalculator Paris–Brest–Paris {year}",
      description:
        "Plan je randonneursavontuur Paris-Brest-Paris {year} met deze (totaal onofficiële) PBP-ritcalculator. Optimaliseer je schema, bepaal je strategie en blijf de tijdslimieten voor.",
      keywords:
        "Paris-Brest-Paris, Parijs-Brest-Parijs, PBP, PBP {year}, fietsevenement, ritcalculator, brevet plannen, voortgang volgen, langeafstandsfietsen, randonneur, randonneurs, brevetten",
    },
    header: {
      unofficial: "(totaal onofficieel)",
      title: "Ritcalculator Paris–Brest–Paris {year}",
    },
    footer: {
      madeBy: "Gemaakt in Canada door",
    },
    nav: {
      language: "Taal",
      about: "Over",
      close: "Sluiten",
    },
    provisional:
      "Voorlopig: de ACP heeft de volledige route voor {year} nog niet gepubliceerd. Afstanden met ≈ zijn voorlopige waarden, sluitingstijden van controles met ≈ zijn geschat op basis van de tijden van 2023, en startgroepen worden op starttijd getoond tot de letters zijn toegekend.",
    summary: {
      label: "Jouw plan",
      finish: "Finish",
      elapsed: "Reistijd",
      inHand: "Reservetijd",
    },
    chart: {
      xAxisLabel: "Kilometers",
      yAxisLabel: "Uren",
      night: "Nacht",
      arrivalTime: "Aankomsttijd",
      departureTime: "Vertrektijd",
      controlCloses: "Controle sluit:",
      timeInHand: "Reservetijd",
      distanceTo: "Afstand tot",
      projectedTime: "Verwachte tijd",
      projectedFinishTime: "Verwachte finishtijd",
      limitAverage: "{0}-uursgemiddelde",
      closingLine: "Sluitingstijden controles",
      bulge: "Grote groep (schatting)",
      bulgeAbout: "Over de grote groep",
      bulgeInfo:
        "Waar de meeste rijders waarschijnlijk zijn, op basis van de aankomsttijden van PBP {0}. Bij elke controle is de lichte band de kortste periode waarin de helft van de rijders aankwam, en de donkere band de kortste waarin 1 op de 5 aankwam. De route verschilt per editie, dus zie het als een richtlijn.",
      label: "Grafiek van de verwachte reistijd tegen de afstand",
    },
    instructions:
      "Instructies: kies eerst je startgroep, je gemiddelde snelheid en de tijd die je bij de controles doorbrengt. Pas daarna de instellingen voor elk traject van je rit aan. Beweeg met de muis over de punten in de grafiek hierboven voor meer informatie over elke controle.",
    settings: {
      generalSettings: "Algemene instellingen",
      startingWave: "Startgroep",
      speed: "Snelheid (km/h)",
      timeAtCtrl: "Tijd bij controles (uren)",
      hoursGroup: "{0} uur",
      waveSpecial: "velomobielen etc.",
      waveWomen: "vrouwengroep",
      waveAll: "alle fietsen",
      nightSlowdown: "'s Nachts langzamer rijden",
      nightSlowdownAbout: "Over langzamer rijden in de nacht",
      nightSlowdownHint:
        "Op basis van gegevens van de rijders van PBP 2023: {0}% langzamer in de tweede nacht, {1}% in de derde en {2}% in de vierde. De eerste nacht en trajecten met een eigen snelheid blijven ongewijzigd.",
    },
    timeTable: {
      distance: "Afstand",
      speed: "Snelheid",
      speedUnit: "Snelheid (km/h)",
      elapsedTime: "Reistijd",
      control: "Controle",
      controlClosed: "Controle gesloten om {0}",
      overLimit: "Over de limiet van {0} uur",
      arrival: "Aankomst",
      arrivalTime: "Aankomsttijd",
      timeInHand: "Reservetijd",
      hoursAtCtrl: "Uren bij controle",
      departure: "Vertrek",
      departureTime: "Vertrektijd",
      controlPoint: "Controle",
      foodOnly: "Alleen eten en voorzieningen, geen controle",
      startFinish: "Start en finish",
      estimated: "Voorlopige afstand, nog niet gepubliceerd door de ACP",
      speedTo: "Snelheid naar {0} (km/h)",
      hoursAt: "Uren in {0}",
    },
    about: {
      title: "Over deze site",
      aboutCopy:
        "Deze calculator is bedoeld om je te helpen bij je tijdsplanning voor {0} {year}. Hoe hard moet je rijden? Waar moet je stoppen om te slapen? Hoeveel tijd kun je je veroorloven om bij de controles gebakjes te eten? Speel met de opties om verschillende scenario's uit te proberen.{1}Naast algemene gemiddelden voor snelheid en tijd bij de controles kun je die ook per traject aanpassen.{1}Tip: beweeg met de muis over de controles in de grafiek voor een overzicht van je reservetijd en de afstand tot de volgende controle.",
      factorsTitle: "Een paar belangrijke factoren om rekening mee te houden",
      factorsStart: "Je start waarschijnlijk sneller dan je van plan bent.",
      factorsNight: "'s Nachts rijd je langzamer.",
      factorsWeather:
        "Het weer beïnvloedt je snelheid en hoe lang je bij de controles blijft.",
      factorsPrepared:
        "In 1200 km gebeurt er veel. Deze calculator kan je helpen je rit te plannen, maar wees erop voorbereid dat je je onderweg moet aanpassen als de omstandigheden veranderen.",
      questionsTitle: "Vragen en feedback",
      questionsCopy:
        "Misschien zijn hier aannames gedaan die helemaal niet kloppen! Meld bugs alsjeblieft op {0}. Andere feedback is van harte welkom via de platforms hieronder.",
      signOff: "Tot ziens op de weg!{0}Mark Allen",
    },
    notFound: {
      title: "Pagina niet gevonden",
      body: "Sorry, we konden niet vinden wat je zocht.",
      home: "Naar de startpagina",
    },
  },
};

export default nl;
