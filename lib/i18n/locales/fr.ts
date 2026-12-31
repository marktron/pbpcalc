import type { LocaleFile } from "../types";

const fr: LocaleFile = {
  code: "fr",
  name: "Français",
  ogLocale: "fr_FR",
  flag: `<rect width="20" height="40" fill="#0055a4"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ef4135"/>`,
  strings: {
    meta: {
      title: "Calculateur de parcours Paris–Brest–Paris {year}",
      description:
        "Planifiez votre Paris-Brest-Paris {year} avec ce calculateur de parcours (pas officiel !). Organisez votre horaire, préparez votre stratégie et gardez de l'avance sur les délais.",
      keywords:
        "Paris-Brest-Paris, PBP, PBP {year}, cyclisme, calculateur de parcours, brevet, randonneur, longue distance",
    },
    header: {
      unofficial: "(pas officiel !)",
      title: "Calculateur de parcours Paris–Brest–Paris {year}",
    },
    footer: {
      madeBy: "Créé au Canada par",
    },
    nav: {
      language: "Langue",
      about: "À propos",
      close: "Fermer",
    },
    provisional:
      "Provisoire : l'ACP n'a pas encore publié le parcours complet de {year}. Les distances marquées ≈ sont indicatives, les heures de fermeture des contrôles marquées ≈ sont estimées à partir de celles de 2023, et les vagues de départ sont indiquées par heure de départ en attendant l'attribution des lettres.",
    summary: {
      label: "Votre plan",
      finish: "Arrivée",
      elapsed: "Temps écoulé",
      inHand: "Marge de temps",
    },
    chart: {
      xAxisLabel: "Kilomètres",
      yAxisLabel: "Heures",
      night: "Nuit",
      arrivalTime: "Heure d'arrivée",
      departureTime: "Heure de départ",
      controlCloses: "Fermeture :",
      timeInHand: "Marge de temps",
      distanceTo: "Distance jusqu'à",
      projectedTime: "Temps prévu",
      projectedFinishTime: "Heure d'arrivée prévue",
      limitAverage: "Moyenne pour {0} h",
      closingLine: "Fermeture des contrôles",
      bulge: "Gros du peloton (estimation)",
      bulgeAbout: "À propos du gros du peloton",
      bulgeInfo:
        "Là où se trouvera sans doute le gros des participants, d'après les heures de passage du PBP {0}. À chaque contrôle, la bande claire est le plus court intervalle pendant lequel la moitié des participants est passée, et la bande foncée le plus court pendant lequel 1 sur 5 est passé. Le parcours change d'une édition à l'autre : c'est un repère, pas une prévision.",
      label: "Graphique du temps écoulé prévu en fonction de la distance",
    },
    instructions:
      "Instructions : Commencez par choisir votre vague de départ, votre vitesse moyenne et le temps passé aux contrôles. Ensuite, personnalisez les paramètres pour chaque étape de votre parcours. Passez la souris sur les points du graphique ci-dessus pour voir plus d'informations sur chaque point de contrôle.",
    settings: {
      generalSettings: "Paramètres généraux",
      startingWave: "Vague",
      speed: "Vitesse (km/h)",
      timeAtCtrl: "Temps aux contrôles (heures)",
      hoursGroup: "{0} heures",
      waveSpecial: "vélos spéciaux",
      waveWomen: "vague féminine",
      waveAll: "tous vélos",
      nightSlowdown: "Rouler moins vite la nuit",
      nightSlowdownAbout: "À propos de la vitesse de nuit",
      nightSlowdownHint:
        "D'après les données des participants du PBP 2023 : {0} % moins vite la deuxième nuit, {1} % la troisième et {2} % la quatrième. La première nuit et les étapes ayant leur propre vitesse ne changent pas.",
    },
    timeTable: {
      distance: "Distance",
      speed: "Vitesse",
      speedUnit: "Vitesse (km/h)",
      elapsedTime: "Temps écoulé",
      control: "Contrôle",
      controlClosed: "Contrôle fermé à {0}",
      overLimit: "Au-delà du délai de {0} heures",
      arrival: "Arrivée",
      arrivalTime: "Heure d'arrivée",
      timeInHand: "Marge de temps",
      hoursAtCtrl: "Heures au contrôle",
      departure: "Départ",
      departureTime: "Heure de départ",
      controlPoint: "Contrôle",
      foodOnly: "Restauration et services uniquement, pas de contrôle",
      startFinish: "Départ et arrivée",
      estimated: "Distance indicative, pas encore publiée par l'ACP",
      speedTo: "Vitesse jusqu'à {0} (km/h)",
      hoursAt: "Heures à {0}",
    },
    about: {
      title: "À propos de ce site Web",
      aboutCopy:
        "Ce calculateur est conçu pour vous aider à planifier votre stratégie horaire pour le {0} {year}. À quelle vitesse devriez-vous rouler ? Où devriez-vous vous arrêter pour dormir ? Combien de temps pouvez-vous vous permettre de passer à manger des pâtisseries aux contrôles ? Jouez avec les options pour tester différents scénarios.{1}En plus de définir des moyennes générales pour la vitesse et le temps aux contrôles, vous pouvez également personnaliser ces paramètres pour chaque étape.{1}Astuce de pro : Passez la souris sur les points de contrôle du graphique pour obtenir le détail de votre marge de temps et de la distance jusqu'au prochain contrôle.",
      factorsTitle: "Quelques facteurs importants à considérer",
      factorsStart: "Vous commencerez probablement plus rapidement que prévu.",
      factorsNight: "Vous roulerez plus lentement la nuit.",
      factorsWeather:
        "La météo influencera votre vitesse et le temps que vous passerez aux contrôles.",
      factorsPrepared:
        "Beaucoup de choses se passeront sur 1200 km. Bien que ce calculateur puisse vous aider à planifier votre parcours, soyez prêt à vous adapter en fonction des circonstances changeantes.",
      questionsTitle: "Questions et commentaires",
      questionsCopy:
        "Il se peut que certaines hypothèses faites ici soient complètement erronées ! Veuillez signaler tout problème sur {0}. N'hésitez pas à envoyer vos commentaires sur les plateformes ci-dessous.",
      signOff: "À bientôt sur la route !{0}Mark Allen",
    },
    notFound: {
      title: "Page introuvable",
      body: "Désolé, nous n'avons pas trouvé ce que vous cherchiez.",
      home: "Retour à l'accueil",
    },
  },
};

export default fr;
