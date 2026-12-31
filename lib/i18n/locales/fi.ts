import type { LocaleFile } from "../types";

// Sinuttelu, plain standard Finnish. Terms follow Randonneurs Finland
// (randonneurs.fi): brevetti, kontrolli ("kontrollilla"), brevettikortti,
// aikaraja, lähtöryhmä, erikoispyörät. Town names are never inflected: they
// follow a colon or the word "kohteeseen".
const fi: LocaleFile = {
  code: "fi",
  name: "Suomi",
  ogLocale: "fi_FI",
  flag: `<rect width="60" height="40" fill="#fff"/><rect x="16.67" width="10" height="40" fill="#003580"/><rect y="14.55" width="60" height="10.9" fill="#003580"/>`,
  strings: {
    meta: {
      title: "Paris–Brest–Paris {year} -ajolaskuri",
      description:
        "Suunnittele vuoden {year} Paris-Brest-Parisin randonneur-seikkailusi tällä (täysin epävirallisella) PBP-ajolaskurilla. Hio aikataulusi, suunnittele strategiasi ja pysy aikarajoissa.",
      keywords:
        "Paris-Brest-Paris, PBP, PBP {year}, pyöräilytapahtuma, ajolaskuri, brevetin suunnittelu, etenemisen seuranta, pitkän matkan pyöräily, randonneur-pyöräily, brevetti, randonneur",
    },
    header: {
      unofficial: "(täysin epävirallinen)",
      title: "Paris–Brest–Paris {year} -ajolaskuri",
    },
    footer: {
      madeBy: "Tehnyt Kanadassa",
    },
    nav: {
      language: "Kieli",
      about: "Tietoja",
      close: "Sulje",
    },
    provisional:
      "Alustava: ACP ei ole vielä julkaissut vuoden {year} koko reittiä. ≈-merkityt matkat ovat alustavia arvioita, ≈-merkityt kontrollien sulkeutumisajat on arvioitu vuoden 2023 aikojen perusteella, ja lähtöryhmät näytetään lähtöajan mukaan, kunnes ryhmien kirjaimet on jaettu.",
    summary: {
      label: "Suunnitelmasi",
      finish: "Maali",
      elapsed: "Matka-aika",
      inHand: "Pelivara",
    },
    chart: {
      xAxisLabel: "Kilometrit",
      yAxisLabel: "Tunnit",
      night: "Yö",
      arrivalTime: "Saapumisaika",
      departureTime: "Lähtöaika",
      controlCloses: "Kontrolli sulkeutuu:",
      timeInHand: "Pelivara",
      distanceTo: "Matka kohteeseen",
      projectedTime: "Arvioitu aika",
      projectedFinishTime: "Arvioitu maaliaika",
      limitAverage: "{0} tunnin keskiarvo",
      closingLine: "Kontrollien sulkeutumisajat",
      bulge: "Pääjoukko (arvio)",
      bulgeAbout: "Tietoa pääjoukosta",
      bulgeInfo:
        "Missä useimmat ajajat todennäköisesti ovat, PBP {0}:n saapumisaikojen perusteella. Kullakin kontrollilla vaalea kaista on lyhin aikaväli, jonka aikana puolet ajajista saapui, ja tumma lyhin, jonka aikana joka viides saapui. Reitti muuttuu kerrasta toiseen, joten pidä tätä suuntaa-antavana.",
      label: "Kaavio arvioidusta matka-ajasta suhteessa matkaan",
    },
    instructions:
      "Ohjeet: Valitse ensin lähtöryhmäsi, keskinopeutesi ja kontrolleilla kuluva aika. Muokkaa sitten asetuksia ajosi jokaiselle osuudelle. Vie hiiri yllä olevan kaavion pisteiden päälle, niin näet lisätietoja kustakin kontrollista.",
    settings: {
      generalSettings: "Yleiset asetukset",
      startingWave: "Lähtöryhmä",
      speed: "Nopeus (km/h)",
      timeAtCtrl: "Aika kontrolleilla (tuntia)",
      hoursGroup: "{0} tuntia",
      waveSpecial: "erikoispyörät",
      waveWomen: "naisten ryhmä",
      waveAll: "kaikki pyörät",
      nightSlowdown: "Aja hitaammin yöllä",
      nightSlowdownAbout: "Tietoa hitaammasta yöajosta",
      nightSlowdownHint:
        "PBP 2023 -ajajien tietojen perusteella: toisena yönä {0} % hitaammin, kolmantena {1} % ja neljäntenä {2} %. Ensimmäinen yö ja osuudet, joilla on oma nopeus, eivät muutu.",
    },
    timeTable: {
      distance: "Matka",
      speed: "Nopeus",
      speedUnit: "Nopeus (km/h)",
      elapsedTime: "Matka-aika",
      control: "Kontrolli",
      controlClosed: "Kontrolli sulkeutui: {0}",
      overLimit: "Yli {0} tunnin aikarajan",
      arrival: "Saapuminen",
      arrivalTime: "Saapumisaika",
      timeInHand: "Pelivara",
      hoursAtCtrl: "Tunnit kontrollilla",
      departure: "Lähtö",
      departureTime: "Lähtöaika",
      controlPoint: "Kontrolli",
      foodOnly: "Vain ruokaa ja palveluita, ei kontrolli",
      startFinish: "Lähtö ja maali",
      estimated: "Alustava matka, ACP ei ole vielä julkaissut sitä",
      speedTo: "Nopeus matkalla kohteeseen {0} (km/h)",
      hoursAt: "Tunnit kohteessa: {0}",
    },
    about: {
      title: "Tietoja sivustosta",
      aboutCopy:
        "Tämä laskuri on tehty avuksi, kun suunnittelet vuoden {year} {0}-ajosi aikataulustrategiaa. Kuinka kovaa kannattaa ajaa? Missä kannattaa pysähtyä nukkumaan? Kuinka paljon aikaa sinulla on varaa käyttää leivonnaisten syömiseen kontrolleilla? Leiki vaihtoehdoilla ja kokeile erilaisia skenaarioita.{1}Yleisten nopeuden ja kontrolliajan keskiarvojen lisäksi voit muokata niitä myös jokaiselle osuudelle erikseen.{1}Vinkki konkarilta: Vie hiiri kaavion kontrollipisteiden päälle, niin näet erittelyn pelivarastasi ja matkasta seuraavalle kontrollille.",
      factorsTitle: "Muutama tärkeä huomioitava asia",
      factorsStart: "Lähdet luultavasti liikkeelle kovempaa kuin aiot.",
      factorsNight: "Yöllä ajat hitaammin.",
      factorsWeather:
        "Sää vaikuttaa nopeuteesi ja siihen, kuinka kauan viivyt kontrolleilla.",
      factorsPrepared:
        "1200 kilometrin aikana ehtii tapahtua paljon. Tämä laskuri auttaa suunnittelemaan ajoasi, mutta varaudu mukautumaan lennosta, kun olosuhteet muuttuvat.",
      questionsTitle: "Kysymykset ja palaute",
      questionsCopy:
        "Täällä voi olla tehty oletuksia, jotka ovat täysin pielessä! Ilmoitathan bugeista palvelussa {0}. Muuta palautetta saa vapaasti lähettää alla olevissa palveluissa.",
      signOff: "Nähdään tien päällä!{0}Mark Allen",
    },
    notFound: {
      title: "Sivua ei löytynyt",
      body: "Valitettavasti emme löytäneet etsimääsi.",
      home: "Etusivulle",
    },
  },
};

export default fi;
