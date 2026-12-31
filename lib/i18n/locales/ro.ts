import type { LocaleFile } from "../types";

// Informal singular "tu", as riders talk to each other; terms follow Randonneurs
// România (punct de control, val de start, timp limită, biciclete speciale).
// Hour counts are written "{0} de ore": every PBP limit is 20 or more.
const ro: LocaleFile = {
  code: "ro",
  name: "Română",
  ogLocale: "ro_RO",
  flag: `<rect width="20" height="40" fill="#002b7f"/><rect x="20" width="20" height="40" fill="#fcd116"/><rect x="40" width="20" height="40" fill="#ce1126"/>`,
  strings: {
    meta: {
      title: "Calculator de tură Paris–Brest–Paris {year}",
      description:
        "Planifică-ți aventura de randonneur la Paris-Brest-Paris {year} cu acest calculator de tură PBP (total neoficial). Optimizează-ți programul, pune-ți la punct strategia și rămâi în avans față de timpii limită.",
      keywords:
        "Paris-Brest-Paris, PBP, PBP {year}, eveniment de ciclism, calculator de tură, planificare brevet, urmărirea progresului, ciclism pe distanțe lungi, ciclism de anduranță, randonneuring, randonneur, brevet",
    },
    header: {
      unofficial: "(total neoficial)",
      title: "Calculator de tură Paris–Brest–Paris {year}",
    },
    footer: {
      madeBy: "Făcut în Canada de",
    },
    nav: {
      language: "Limbă",
      about: "Despre",
      close: "Închide",
    },
    provisional:
      "Provizoriu: ACP nu a publicat încă traseul complet pentru {year}. Distanțele marcate cu ≈ sunt valori provizorii, orele de închidere a controalelor marcate cu ≈ sunt estimate pe baza orelor din 2023, iar valurile de start sunt afișate după ora de start până la atribuirea literelor.",
    summary: {
      label: "Planul tău",
      finish: "Sosire",
      elapsed: "Timp total",
      inHand: "Rezervă de timp",
    },
    chart: {
      xAxisLabel: "Kilometri",
      yAxisLabel: "Ore",
      night: "Noapte",
      arrivalTime: "Ora sosirii",
      departureTime: "Ora plecării",
      controlCloses: "Controlul se închide:",
      timeInHand: "Rezervă de timp",
      distanceTo: "Distanța până la",
      projectedTime: "Timp estimat",
      projectedFinishTime: "Ora estimată la sosire",
      limitAverage: "Medie pentru {0} de ore",
      closingLine: "Închiderea controalelor",
      bulge: "Grosul plutonului (estimare)",
      bulgeAbout: "Despre grosul plutonului",
      bulgeInfo:
        "Unde se vor afla probabil cei mai mulți participanți, pe baza orelor de sosire de la PBP {0}. La fiecare punct de control, banda deschisă este cel mai scurt interval în care a sosit jumătate dintre participanți, iar cea închisă cel mai scurt în care a sosit 1 din 5. Traseul se schimbă de la o ediție la alta, așa că ia-o ca pe un reper.",
      label: "Grafic al timpului total estimat în funcție de distanță",
    },
    instructions:
      "Instrucțiuni: Începe prin a-ți alege valul de start, viteza medie și timpul petrecut la controale. Apoi ajustează setările pentru fiecare etapă a turei tale. Treci cu mouse-ul peste punctele din graficul de mai sus ca să vezi mai multe informații despre fiecare punct de control.",
    settings: {
      generalSettings: "Setări generale",
      startingWave: "Val de start",
      speed: "Viteză (km/h)",
      timeAtCtrl: "Timp la controale (ore)",
      hoursGroup: "{0} de ore",
      waveSpecial: "biciclete speciale",
      waveWomen: "valul feminin",
      waveAll: "toate bicicletele",
      nightSlowdown: "Mergi mai încet noaptea",
      nightSlowdownAbout: "Despre mersul mai încet noaptea",
      nightSlowdownHint:
        "Din datele participanților la PBP 2023: cu {0}% mai încet în a doua noapte, {1}% în a treia și {2}% în a patra. Prima noapte și etapele cu viteză proprie nu se schimbă.",
    },
    timeTable: {
      distance: "Distanță",
      speed: "Viteză",
      speedUnit: "Viteză (km/h)",
      elapsedTime: "Timp total",
      control: "Control",
      controlClosed: "Control închis la {0}",
      overLimit: "Peste limita de {0} de ore",
      arrival: "Sosire",
      arrivalTime: "Ora sosirii",
      timeInHand: "Rezervă de timp",
      hoursAtCtrl: "Ore la control",
      departure: "Plecare",
      departureTime: "Ora plecării",
      controlPoint: "Punct de control",
      foodOnly: "Doar mâncare și servicii, nu este punct de control",
      startFinish: "Start și sosire",
      estimated: "Distanță provizorie, încă nepublicată de ACP",
      speedTo: "Viteză până la {0} (km/h)",
      hoursAt: "Ore la {0}",
    },
    about: {
      title: "Despre acest site",
      aboutCopy:
        "Acest calculator e gândit să te ajute să-ți planifici strategia de timp pentru {0} {year}. Cât de repede ar trebui să mergi? Unde ar trebui să te oprești să dormi? Cât timp îți permiți să petreci mâncând produse de patiserie la punctele de control? Joacă-te cu opțiunile ca să testezi diverse scenarii.{1}Pe lângă stabilirea mediilor generale pentru viteză și timpul la controale, le poți personaliza și pentru fiecare etapă.{1}Pont: Treci cu mouse-ul peste punctele de control din grafic pentru o defalcare a rezervei tale de timp și a distanței până la următorul control.",
      factorsTitle: "Câțiva factori importanți de luat în calcul",
      factorsStart: "Probabil vei porni mai repede decât ți-ai propus.",
      factorsNight: "Noaptea vei merge mai încet.",
      factorsWeather:
        "Vremea îți va influența viteza și timpul petrecut la controale.",
      factorsPrepared:
        "Multe se vor întâmpla în 1200 de km. Acest calculator te poate ajuta să-ți planifici tura, dar pregătește-te să te adaptezi pe loc, pe măsură ce se schimbă împrejurările.",
      questionsTitle: "Întrebări și feedback",
      questionsCopy:
        "S-ar putea ca unele presupuneri făcute aici să fie complet greșite! Te rog să raportezi orice bug pe {0}. Orice alt feedback îl poți trimite liniștit pe platformele de mai jos.",
      signOff: "Ne vedem pe drum!{0}Mark Allen",
    },
    notFound: {
      title: "Pagina nu a fost găsită",
      body: "Ne pare rău, nu am găsit ce căutai.",
      home: "Înapoi la prima pagină",
    },
  },
};

export default ro;
