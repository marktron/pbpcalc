import type { LocaleFile } from "../types";

const es: LocaleFile = {
  code: "es",
  name: "Español",
  ogLocale: "es_ES",
  // Without the coat of arms, as on Spain's civil flag.
  flag: `<rect width="60" height="40" fill="#aa151b"/><rect y="10" width="60" height="20" fill="#f1bf00"/>`,
  strings: {
    meta: {
      title: "Calculadora de ruta París–Brest–París {year}",
      description:
        "Planifica tu aventura randonneur en la París-Brest-París {year} con esta calculadora de ruta PBP (nada oficial). Organiza tu horario, prepara tu estrategia y mantén margen sobre los tiempos límite.",
      keywords:
        "París-Brest-París, Paris-Brest-Paris, PBP, PBP {year}, ciclismo, calculadora de ruta, brevet, randonneur, larga distancia",
    },
    header: {
      unofficial: "(nada oficial)",
      title: "Calculadora de ruta París–Brest–París {year}",
    },
    footer: {
      madeBy: "Hecho en Canadá por",
    },
    nav: {
      language: "Idioma",
      about: "Acerca de",
      close: "Cerrar",
    },
    provisional:
      "Provisional: el ACP aún no ha publicado el recorrido completo de {year}. Las distancias marcadas con ≈ son orientativas, las horas de cierre de los controles marcadas con ≈ están estimadas a partir de las de 2023, y los grupos de salida se muestran por hora de salida hasta que se asignen las letras.",
    summary: {
      label: "Tu plan",
      finish: "Llegada",
      elapsed: "Tiempo total",
      inHand: "Margen de tiempo",
    },
    chart: {
      xAxisLabel: "Kilómetros",
      yAxisLabel: "Horas",
      night: "Noche",
      arrivalTime: "Llegada",
      departureTime: "Salida",
      controlCloses: "Cierre del control:",
      timeInHand: "Margen de tiempo",
      distanceTo: "Distancia hasta",
      projectedTime: "Tiempo previsto",
      projectedFinishTime: "Tiempo final previsto",
      limitAverage: "Media de {0} horas",
      closingLine: "Cierre de los controles",
      bulge: "Grueso del pelotón (estimación)",
      bulgeAbout: "Más sobre el grueso del pelotón",
      bulgeInfo:
        "Dónde estará probablemente el grueso de los participantes, según las horas de llegada de la PBP {0}. En cada control, la franja clara es el intervalo más corto en el que llegó la mitad de los participantes, y la oscura el más corto en el que llegó 1 de cada 5. El recorrido cambia de una edición a otra: tómalo como una guía.",
      label: "Gráfico del tiempo previsto según la distancia",
    },
    instructions:
      "Instrucciones: elige tu grupo de salida, tu velocidad media y el tiempo de parada en los controles. Después ajusta los valores de cada tramo. Pasa el ratón por los puntos del gráfico de arriba para ver más información sobre cada control.",
    settings: {
      generalSettings: "Ajustes generales",
      startingWave: "Grupo de salida",
      speed: "Velocidad (km/h)",
      timeAtCtrl: "Tiempo en controles (horas)",
      hoursGroup: "{0} horas",
      waveSpecial: "máquinas especiales",
      waveWomen: "grupo femenino",
      waveAll: "todas las bicicletas",
      nightSlowdown: "Más despacio de noche",
      nightSlowdownAbout: "Más sobre el ritmo de noche",
      nightSlowdownHint:
        "Según los datos de los participantes de la PBP 2023: un {0} % más despacio la segunda noche, un {1} % la tercera y un {2} % la cuarta. La primera noche y los tramos con velocidad propia no cambian.",
    },
    timeTable: {
      distance: "Distancia",
      speed: "Velocidad",
      speedUnit: "Velocidad (km/h)",
      elapsedTime: "Tiempo transcurrido",
      control: "Control",
      controlClosed: "Control cerrado: {0}",
      overLimit: "Fuera del tiempo límite de {0} horas",
      arrival: "Llegada",
      arrivalTime: "Hora de llegada",
      timeInHand: "Margen de tiempo",
      hoursAtCtrl: "Horas en el control",
      departure: "Salida",
      departureTime: "Hora de salida",
      controlPoint: "Control",
      foodOnly: "Solo avituallamiento y servicios, no es un control",
      startFinish: "Salida y meta",
      estimated: "Distancia orientativa, aún no publicada por el ACP",
      speedTo: "Velocidad hasta {0} (km/h)",
      hoursAt: "Horas en {0}",
    },
    about: {
      title: "Acerca de este sitio",
      aboutCopy:
        "Esta calculadora te ayuda a planificar tu estrategia de tiempos para la {0} {year}. ¿A qué velocidad deberías ir? ¿Dónde deberías parar a dormir? ¿Cuánto tiempo puedes permitirte comiendo pasteles en los controles? Juega con las opciones para probar distintos escenarios.{1}Además de fijar las medias generales de velocidad y de tiempo en los controles, puedes ajustarlas para cada tramo.{1}Consejo: pasa el ratón por los controles del gráfico para ver tu margen de tiempo y la distancia hasta el siguiente control.",
      factorsTitle: "Algunos factores importantes",
      factorsStart: "Probablemente saldrás más rápido de lo que pretendes.",
      factorsNight: "De noche irás más despacio.",
      factorsWeather:
        "El tiempo afectará a tu velocidad y a lo que tardes en los controles.",
      factorsPrepared:
        "En 1200 km pasan muchas cosas. Esta calculadora te ayuda a planificar, pero prepárate para adaptarte sobre la marcha cuando cambien las circunstancias.",
      questionsTitle: "Preguntas y comentarios",
      questionsCopy:
        "¡Puede que algunas suposiciones de esta página sean totalmente erróneas! Por favor, informa de cualquier error en {0}. Cualquier otro comentario es bienvenido en las plataformas de abajo.",
      signOff: "¡Nos vemos en la carretera!{0}Mark Allen",
    },
    notFound: {
      title: "Página no encontrada",
      body: "No hemos encontrado lo que buscabas.",
      home: "Ir al inicio",
    },
  },
};

export default es;
