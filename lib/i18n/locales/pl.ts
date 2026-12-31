import type { LocaleFile } from "../types";

// Informal singular "ty", as riders write to each other; phrased so nothing
// depends on the reader's gender. "PK" (punkt kontrolny) is the riders' own
// abbreviation and is used in short labels; hours are abbreviated "godz." so
// the numeral never forces a plural form. Town names follow the word "punkt",
// which takes the declension so the name itself can stay as it is.
const pl: LocaleFile = {
  code: "pl",
  name: "Polski",
  ogLocale: "pl_PL",
  flag: `<rect width="60" height="40" fill="#fff"/><rect y="20" width="60" height="20" fill="#dc143c"/>`,
  strings: {
    meta: {
      title: "Kalkulator przejazdu Paris–Brest–Paris {year}",
      description:
        "Zaplanuj swoją randonneurską przygodę na Paris-Brest-Paris {year} z tym (zupełnie nieoficjalnym) kalkulatorem przejazdu PBP. Zoptymalizuj harmonogram, zaplanuj strategię i zmieść się w limitach czasu z zapasem.",
      keywords:
        "Paris-Brest-Paris, Paryż-Brest-Paryż, PBP, PBP {year}, impreza kolarska, kalkulator przejazdu, planowanie brevetu, brevet, brewet, śledzenie postępów, kolarstwo długodystansowe, ultrakolarstwo, randonneur, randonneuring",
    },
    header: {
      unofficial: "(zupełnie nieoficjalny)",
      title: "Kalkulator przejazdu Paris–Brest–Paris {year}",
    },
    footer: {
      madeBy: "Zrobione w Kanadzie. Autor:",
    },
    nav: {
      language: "Język",
      about: "O stronie",
      close: "Zamknij",
    },
    provisional:
      "Wersja wstępna: ACP nie opublikował jeszcze pełnej trasy na rok {year}. Dystanse oznaczone ≈ są tymczasowe, godziny zamknięcia punktów kontrolnych oznaczone ≈ oszacowano na podstawie godzin z 2023 r., a grupy startowe są pokazane według godziny startu, dopóki nie zostaną im przydzielone litery.",
    summary: {
      label: "Twój plan",
      finish: "Meta",
      elapsed: "Czas przejazdu",
      inHand: "Zapas czasu",
    },
    chart: {
      xAxisLabel: "Kilometry",
      yAxisLabel: "Godziny",
      night: "Noc",
      arrivalTime: "Godzina przyjazdu",
      departureTime: "Godzina wyjazdu",
      controlCloses: "Zamknięcie PK:",
      timeInHand: "Zapas czasu",
      distanceTo: "Dystans do punktu",
      projectedTime: "Planowany czas",
      projectedFinishTime: "Planowany czas ukończenia",
      limitAverage: "Średnia na {0} godz.",
      closingLine: "Godziny zamknięcia PK",
      bulge: "Główna grupa (szacunek)",
      bulgeAbout: "O głównej grupie",
      bulgeInfo:
        "Gdzie prawdopodobnie będzie większość uczestników, na podstawie czasów przyjazdu z PBP {0}. Na każdym punkcie kontrolnym jaśniejszy pas to najkrótszy przedział czasu, w którym przyjechała połowa uczestników, a ciemniejszy to najkrótszy, w którym przyjechał co piąty. Trasa zmienia się z edycji na edycję, więc traktuj to jako wskazówkę.",
      label: "Wykres planowanego czasu od startu względem dystansu",
    },
    instructions:
      "Instrukcja: Zacznij od wyboru grupy startowej, średniej prędkości i czasu spędzanego na punktach kontrolnych. Potem dostosuj ustawienia dla każdego odcinka swojej trasy. Najedź kursorem na punkty na wykresie powyżej, aby zobaczyć więcej informacji o każdym punkcie kontrolnym.",
    settings: {
      generalSettings: "Ustawienia ogólne",
      startingWave: "Grupa startowa",
      speed: "Prędkość (km/h)",
      timeAtCtrl: "Czas na PK (godz.)",
      hoursGroup: "{0} godz.",
      waveSpecial: "rowery specjalne",
      waveWomen: "grupa kobiet",
      waveAll: "wszystkie rowery",
      nightSlowdown: "Wolniejsza jazda nocą",
      nightSlowdownAbout: "O wolniejszej jeździe nocą",
      nightSlowdownHint:
        "Na podstawie danych uczestników PBP 2023: {0}% wolniej drugiej nocy, {1}% trzeciej i {2}% czwartej. Pierwsza noc i odcinki z własną prędkością pozostają bez zmian.",
    },
    timeTable: {
      distance: "Dystans",
      speed: "Prędkość",
      speedUnit: "Prędkość (km/h)",
      elapsedTime: "Czas od startu",
      control: "PK",
      controlClosed: "PK zamknięty o {0}",
      overLimit: "Ponad limit {0} godz.",
      arrival: "Przyjazd",
      arrivalTime: "Godzina przyjazdu",
      timeInHand: "Zapas czasu",
      hoursAtCtrl: "Godziny na PK",
      departure: "Wyjazd",
      departureTime: "Godzina wyjazdu",
      controlPoint: "Punkt kontrolny",
      foodOnly: "Tylko jedzenie i usługi, to nie jest punkt kontrolny",
      startFinish: "Start i meta",
      estimated: "Dystans tymczasowy, jeszcze nieopublikowany przez ACP",
      speedTo: "Prędkość do punktu {0} (km/h)",
      hoursAt: "Godziny na punkcie {0}",
    },
    about: {
      title: "O tej stronie",
      aboutCopy:
        "Ten kalkulator powstał, żeby pomóc ci zaplanować strategię czasową na {0} {year}. Jak szybko jechać? Gdzie zatrzymać się na sen? Ile czasu możesz sobie pozwolić spędzić na punktach kontrolnych, zajadając ciastka? Pobaw się opcjami, żeby przetestować różne scenariusze.{1}Oprócz ogólnych średnich dla prędkości i czasu na punktach kontrolnych możesz też dostosować je osobno dla każdego odcinka.{1}Wskazówka: najedź kursorem na punkty kontrolne na wykresie, aby zobaczyć szczegóły swojego zapasu czasu i dystans do następnego punktu kontrolnego.",
      factorsTitle: "Kilka ważnych rzeczy do przemyślenia",
      factorsStart: "Pewnie wystartujesz szybciej, niż zamierzasz.",
      factorsNight: "Nocą będziesz jechać wolniej.",
      factorsWeather:
        "Pogoda wpłynie na twoją prędkość i na to, ile czasu spędzisz na punktach kontrolnych.",
      factorsPrepared:
        "Na 1200 km sporo się wydarzy. Ten kalkulator może pomóc zaplanować przejazd, ale nastaw się na to, że trzeba będzie dostosowywać się na bieżąco, gdy okoliczności się zmienią.",
      questionsTitle: "Pytania i uwagi",
      questionsCopy:
        "Niektóre przyjęte tu założenia mogą być kompletnie błędne! Błędy zgłaszaj, proszę, w serwisie {0}. Wszelkie inne uwagi śmiało wysyłaj przez platformy poniżej.",
      signOff: "Do zobaczenia na trasie!{0}Mark Allen",
    },
    notFound: {
      title: "Nie znaleziono strony",
      body: "Niestety, nie udało się znaleźć tego, czego szukasz.",
      home: "Strona główna",
    },
  },
};

export default pl;
