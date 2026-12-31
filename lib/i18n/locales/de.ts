import type { LocaleFile } from "../types";

const de: LocaleFile = {
  code: "de",
  name: "Deutsch",
  ogLocale: "de_DE",
  flag: `<rect width="60" height="13.34" fill="#000"/><rect y="13.33" width="60" height="13.34" fill="#dd0000"/><rect y="26.66" width="60" height="13.34" fill="#ffce00"/>`,
  strings: {
    meta: {
      title: "Paris–Brest–Paris {year} Fahrtplaner",
      description:
        "Plane dein Randonneur-Abenteuer Paris-Brest-Paris {year} mit diesem (völlig inoffiziellen) PBP-Fahrtplaner. Optimiere deinen Zeitplan, plane deine Strategie und bleib innerhalb der Zeitlimits.",
      keywords:
        "Paris-Brest-Paris, PBP, PBP {year}, Radsport, Fahrtplaner, Brevet, Randonneur, Langstrecke",
    },
    header: {
      unofficial: "(völlig inoffiziell)",
      title: "Paris–Brest–Paris {year} Fahrtplaner",
    },
    footer: {
      madeBy: "Entwickelt in Kanada von",
    },
    nav: {
      language: "Sprache",
      about: "Über diese Seite",
      close: "Schließen",
    },
    provisional:
      "Vorläufig: Der ACP hat die vollständige Strecke für {year} noch nicht veröffentlicht. Mit ≈ markierte Distanzen sind Platzhalter, mit ≈ markierte Kontrollschlusszeiten sind aus den Zeiten von 2023 geschätzt, und die Startgruppen werden nach Startzeit angezeigt, bis die Buchstaben vergeben sind.",
    summary: {
      label: "Dein Plan",
      finish: "Ziel",
      elapsed: "Gesamtzeit",
      inHand: "Zeitpuffer",
    },
    chart: {
      xAxisLabel: "Kilometer",
      yAxisLabel: "Stunden",
      night: "Nacht",
      arrivalTime: "Ankunft",
      departureTime: "Abfahrt",
      controlCloses: "Kontrolle schließt:",
      timeInHand: "Zeitpuffer",
      distanceTo: "Distanz bis",
      projectedTime: "Geplante Zeit",
      projectedFinishTime: "Geplante Zielzeit",
      limitAverage: "{0}-Stunden-Schnitt",
      closingLine: "Kontrollschluss",
      bulge: "Hauptfeld (geschätzt)",
      bulgeAbout: "Mehr zum Hauptfeld",
      bulgeInfo:
        "Wo die meisten Teilnehmer voraussichtlich sind, nach den Ankunftszeiten von PBP {0}. An jeder Kontrolle zeigt das hellere Band die kürzeste Zeitspanne, in der die Hälfte der Teilnehmer ankam, das dunklere die kürzeste, in der jeder Fünfte ankam. Die Strecke ändert sich von Ausgabe zu Ausgabe, daher nur als Anhaltspunkt.",
      label: "Diagramm der geplanten Gesamtzeit über die Distanz",
    },
    instructions:
      "Anleitung: Wähle zuerst deine Startgruppe, deine Durchschnittsgeschwindigkeit und die Zeit an den Kontrollen. Passe dann die Werte für jeden Abschnitt deiner Fahrt an. Fahre mit der Maus über die Punkte im Diagramm oben, um mehr über jede Kontrolle zu erfahren.",
    settings: {
      generalSettings: "Allgemeine Einstellungen",
      startingWave: "Startgruppe",
      speed: "Geschwindigkeit (km/h)",
      timeAtCtrl: "Zeit an Kontrollen (Stunden)",
      hoursGroup: "{0} Stunden",
      waveSpecial: "Spezial-Maschinen",
      waveWomen: "Frauengruppe",
      waveAll: "alle Räder",
      nightSlowdown: "Nachts langsamer fahren",
      nightSlowdownAbout: "Mehr zum langsameren Fahren bei Nacht",
      nightSlowdownHint:
        "Nach den Zeiten der PBP-Teilnehmer 2023: in der zweiten Nacht {0} % langsamer, in der dritten {1} %, in der vierten {2} %. Die erste Nacht und Abschnitte mit eigener Geschwindigkeit bleiben unverändert.",
    },
    timeTable: {
      distance: "Distanz",
      speed: "Tempo",
      speedUnit: "Geschwindigkeit (km/h)",
      elapsedTime: "Gesamtzeit",
      control: "Kontrolle",
      controlClosed: "Kontrolle schloss um {0}",
      overLimit: "Über dem Zeitlimit von {0} Stunden",
      arrival: "Ankunft",
      arrivalTime: "Ankunftszeit",
      timeInHand: "Zeitpuffer",
      hoursAtCtrl: "Standzeit (Std.)",
      departure: "Abfahrt",
      departureTime: "Abfahrtszeit",
      controlPoint: "Kontrolle",
      foodOnly: "Nur Verpflegung und Service, keine Kontrolle",
      startFinish: "Start und Ziel",
      estimated: "Platzhalter-Distanz, vom ACP noch nicht veröffentlicht",
      speedTo: "Geschwindigkeit bis {0} (km/h)",
      hoursAt: "Stunden in {0}",
    },
    about: {
      title: "Über diese Seite",
      aboutCopy:
        "Dieser Rechner hilft dir, deine Zeitstrategie für {0} {year} zu planen. Wie schnell solltest du fahren? Wo solltest du schlafen? Wie viel Zeit kannst du dir leisten, an den Kontrollen Gebäck zu essen? Spiele mit den Einstellungen, um verschiedene Szenarien zu testen.{1}Neben den allgemeinen Durchschnittswerten für Geschwindigkeit und Zeit an den Kontrollen kannst du diese auch für jeden Abschnitt einzeln anpassen.{1}Profi-Tipp: Fahre mit der Maus über die Kontrollpunkte im Diagramm, um deinen Zeitpuffer und die Distanz bis zur nächsten Kontrolle zu sehen.",
      factorsTitle: "Einige wichtige Punkte",
      factorsStart: "Du wirst wahrscheinlich schneller losfahren als geplant.",
      factorsNight: "Nachts fährst du langsamer.",
      factorsWeather:
        "Das Wetter beeinflusst dein Tempo und wie lange du an den Kontrollen bleibst.",
      factorsPrepared:
        "Auf 1200 km passiert viel. Dieser Rechner hilft bei der Planung, aber sei bereit, dich unterwegs anzupassen, wenn sich die Umstände ändern.",
      questionsTitle: "Fragen und Feedback",
      questionsCopy:
        "Manche Annahmen hier könnten völlig falsch sein! Bitte melde Fehler auf {0}. Anderes Feedback kannst du gern über die Plattformen unten schicken.",
      signOff: "Wir sehen uns auf der Straße!{0}Mark Allen",
    },
    notFound: {
      title: "Seite nicht gefunden",
      body: "Wir konnten die gesuchte Seite leider nicht finden.",
      home: "Zur Startseite",
    },
  },
};

export default de;
