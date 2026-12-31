import type { LocaleFile } from "../types";

// Informal "du", as Swedish randonneurs write to each other. Terms follow
// Randonneurs Sverige usage: kontroll, maxtid, startgrupp, brevetkort.
const sv: LocaleFile = {
  code: "sv",
  name: "Svenska",
  ogLocale: "sv_SE",
  // Sweden's flag is 16:10 (5-2-9 by 4-2-4); the fly is trimmed to fit 3:2.
  flag: `<rect width="60" height="40" fill="#006aa7"/><rect x="20" width="8" height="40" fill="#fecc02"/><rect y="16" width="60" height="8" fill="#fecc02"/>`,
  strings: {
    meta: {
      title: "Tidskalkylator för Paris–Brest–Paris {year}",
      description:
        "Planera ditt randonneuräventyr Paris-Brest-Paris {year} med den här (helt inofficiella) PBP-kalkylatorn. Finslipa ditt tidsschema, lägg upp din strategi och håll dig före maxtiderna.",
      keywords:
        "Paris-Brest-Paris, PBP, PBP {year}, cykellopp, tidskalkylator, planera brevet, brevet, randonneur, följa tidsschemat, långdistanscykling, långlopp",
    },
    header: {
      unofficial: "(helt inofficiell)",
      title: "Tidskalkylator för Paris–Brest–Paris {year}",
    },
    footer: {
      madeBy: "Gjord i Kanada av",
    },
    nav: {
      language: "Språk",
      about: "Om",
      close: "Stäng",
    },
    provisional:
      "Preliminärt: ACP har ännu inte publicerat hela banan för {year}. Distanser märkta med ≈ är platshållare, kontrollernas stängningstider märkta med ≈ är uppskattade utifrån tiderna 2023, och startgrupperna visas efter starttid tills de har fått sina bokstäver.",
    summary: {
      label: "Din plan",
      finish: "Mål",
      elapsed: "Totaltid",
      inHand: "Marginal",
    },
    chart: {
      xAxisLabel: "Kilometer",
      yAxisLabel: "Timmar",
      night: "Natt",
      arrivalTime: "Ankomsttid",
      departureTime: "Avgångstid",
      controlCloses: "Kontrollen stänger:",
      timeInHand: "Marginal",
      distanceTo: "Avstånd till",
      projectedTime: "Beräknad tid",
      projectedFinishTime: "Beräknad tid i mål",
      limitAverage: "{0}-timmarssnitt",
      closingLine: "Kontrollernas stängningstider",
      bulge: "Huvudfältet (uppskattat)",
      bulgeAbout: "Om huvudfältet",
      bulgeInfo:
        "Var de flesta cyklister troligen är, utifrån ankomsttiderna i PBP {0}. Vid varje kontroll är det ljusa bandet den kortaste tidsperiod då hälften av cyklisterna kom fram, och det mörka den kortaste då var femte kom fram. Banan ändras mellan upplagorna, så se det som en fingervisning.",
      label: "Diagram över beräknad totaltid mot distans",
    },
    instructions:
      "Så gör du: Börja med att välja startgrupp, snittfart och tid vid kontrollerna. Anpassa sedan inställningarna för varje etapp. Håll muspekaren över punkterna i diagrammet ovan för att se mer om varje kontroll.",
    settings: {
      generalSettings: "Allmänna inställningar",
      startingWave: "Startgrupp",
      speed: "Fart (km/h)",
      timeAtCtrl: "Tid vid kontroller (timmar)",
      hoursGroup: "{0} timmar",
      waveSpecial: "specialcyklar",
      waveWomen: "damgrupp",
      waveAll: "alla cyklar",
      nightSlowdown: "Cykla långsammare på natten",
      nightSlowdownAbout: "Om långsammare fart på natten",
      nightSlowdownHint:
        "Enligt data från cyklisterna i PBP 2023: {0} % långsammare den andra natten, {1} % den tredje och {2} % den fjärde. Den första natten och etapper med egen fart ändras inte.",
    },
    timeTable: {
      distance: "Distans",
      speed: "Fart",
      speedUnit: "Fart (km/h)",
      elapsedTime: "Totaltid",
      control: "Kontroll",
      controlClosed: "Kontrollen stängde {0}",
      overLimit: "Över maxtiden på {0} timmar",
      arrival: "Ankomst",
      arrivalTime: "Ankomsttid",
      timeInHand: "Marginal",
      hoursAtCtrl: "Timmar vid kontroll",
      departure: "Avgång",
      departureTime: "Avgångstid",
      controlPoint: "Kontroll",
      foodOnly: "Endast mat och service, ingen kontroll",
      startFinish: "Start och mål",
      estimated: "Distansen är en platshållare, ännu inte publicerad av ACP",
      speedTo: "Fart till {0} (km/h)",
      hoursAt: "Timmar i {0}",
    },
    about: {
      title: "Om den här sajten",
      aboutCopy:
        "Den här kalkylatorn är till för att hjälpa dig planera din tidsstrategi för {0} {year}. Hur fort ska du cykla? Var ska du stanna och sova? Hur mycket tid har du råd att lägga på att äta bakverk vid kontrollerna? Lek med inställningarna och testa olika scenarier.{1}Förutom att ange allmänna snittvärden för fart och tid vid kontrollerna kan du också anpassa dem för varje etapp.{1}Proffstips: Håll muspekaren över kontrollerna i diagrammet för att se din marginal och avståndet till nästa kontroll.",
      factorsTitle: "Några viktiga saker att tänka på",
      factorsStart: "Du kommer troligen att gå ut hårdare än du tänkt.",
      factorsNight: "Du cyklar långsammare på natten.",
      factorsWeather:
        "Vädret påverkar din fart och hur länge du blir kvar vid kontrollerna.",
      factorsPrepared:
        "Mycket hinner hända på 1200 km. Kalkylatorn kan hjälpa dig att planera loppet, men var beredd att tänka om i stunden när förutsättningarna ändras.",
      questionsTitle: "Frågor och synpunkter",
      questionsCopy:
        "Det kan finnas antaganden här som är helt fel! Rapportera gärna buggar på {0}. Övriga synpunkter är du välkommen att skicka via plattformarna nedan.",
      signOff: "Vi ses på vägarna!{0}Mark Allen",
    },
    notFound: {
      title: "Sidan hittades inte",
      body: "Tyvärr kunde vi inte hitta det du letade efter.",
      home: "Till startsidan",
    },
  },
};

export default sv;
