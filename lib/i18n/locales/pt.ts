import type { LocaleFile } from "../types";

// Brazilian Portuguese (most Portuguese-speaking PBP riders are Brazilian), in
// the vocabulary of Randonneurs Brasil: "PC" for a control, "largada", "folga".
// Where the choice was free, wording that also reads naturally in Portugal
// ("PC" instead of controle/controlo, "cursor" instead of mouse/rato).
const pt: LocaleFile = {
  code: "pt",
  name: "Português",
  ogLocale: "pt_BR",
  intl: "pt-BR",
  // Brazil's flag, simplified: most Portuguese-speaking PBP riders are Brazilian.
  flag: `<rect width="60" height="40" fill="#009c3b"/><path d="M30 4 55 20 30 36 5 20Z" fill="#ffdf00"/><circle cx="30" cy="20" r="8.5" fill="#002776"/><path d="M21.8 18.2A14 14 0 0 1 38.3 22" fill="none" stroke="#fff" stroke-width="1.6"/>`,
  strings: {
    meta: {
      title: "Calculadora de percurso Paris–Brest–Paris {year}",
      description:
        "Planeje sua aventura randonneur no Paris-Brest-Paris {year} com esta calculadora de percurso do PBP (nada oficial). Otimize seus horários, monte sua estratégia e fique à frente dos tempos limite.",
      keywords:
        "Paris-Brest-Paris, PBP, PBP {year}, evento de ciclismo, calculadora de percurso, planejamento de brevet, acompanhamento do progresso, ciclismo de longa distância, randonneur, audax, BRM, PC",
    },
    header: {
      unofficial: "(nada oficial)",
      title: "Calculadora de percurso Paris–Brest–Paris {year}",
    },
    footer: {
      madeBy: "Feito no Canadá por",
    },
    nav: {
      language: "Idioma",
      about: "Sobre",
      close: "Fechar",
    },
    provisional:
      "Provisório: o ACP ainda não publicou o percurso completo de {year}. As distâncias marcadas com ≈ são provisórias, os horários de fechamento dos PCs marcados com ≈ são estimados a partir dos horários de 2023, e as ondas de largada aparecem pelo horário de largada até que as letras das ondas sejam atribuídas.",
    summary: {
      label: "Seu plano",
      finish: "Chegada",
      elapsed: "Decorrido",
      inHand: "Margem",
    },
    chart: {
      xAxisLabel: "Quilômetros",
      yAxisLabel: "Horas",
      night: "Noite",
      arrivalTime: "Hora de chegada",
      departureTime: "Hora de saída",
      controlCloses: "PC fecha:",
      timeInHand: "Margem",
      distanceTo: "Distância até",
      projectedTime: "Tempo previsto",
      projectedFinishTime: "Hora de chegada prevista",
      limitAverage: "Média para {0} horas",
      closingLine: "Fechamento dos PCs",
      bulge: "Pelotão principal (estimativa)",
      bulgeAbout: "Sobre o pelotão principal",
      bulgeInfo:
        "Onde a maioria dos participantes provavelmente estará, com base nos horários de chegada do PBP {0}. Em cada posto de controle, a faixa clara é o menor intervalo em que chegou metade dos participantes, e a escura o menor em que chegou 1 em cada 5. O percurso muda de uma edição para outra, então use como referência.",
      label: "Gráfico do tempo decorrido previsto em função da distância",
    },
    instructions:
      "Instruções: comece escolhendo sua onda de largada, sua velocidade média e o tempo gasto nos PCs. Depois, ajuste as configurações de cada trecho do seu pedal. Passe o cursor sobre os pontos do gráfico acima para ver mais informações sobre cada PC.",
    settings: {
      generalSettings: "Configurações gerais",
      startingWave: "Onda de largada",
      speed: "Velocidade (km/h)",
      timeAtCtrl: "Tempo nos PCs (horas)",
      hoursGroup: "{0} horas",
      waveSpecial: "bicicletas especiais",
      waveWomen: "onda feminina",
      waveAll: "todas as bicicletas",
      nightSlowdown: "Pedalar mais devagar à noite",
      nightSlowdownAbout: "Sobre pedalar mais devagar à noite",
      nightSlowdownHint:
        "Com base nos dados dos participantes do PBP 2023: {0}% mais devagar na segunda noite, {1}% na terceira e {2}% na quarta. A primeira noite e os trechos com velocidade própria não mudam.",
    },
    timeTable: {
      distance: "Distância",
      speed: "Velocidade",
      speedUnit: "Velocidade (km/h)",
      elapsedTime: "Tempo decorrido",
      control: "PC",
      controlClosed: "PC fechado às {0}",
      overLimit: "Acima do limite de {0} horas",
      arrival: "Chegada",
      arrivalTime: "Hora de chegada",
      timeInHand: "Margem",
      hoursAtCtrl: "Horas no PC",
      departure: "Saída",
      departureTime: "Hora de saída",
      controlPoint: "Posto de controle",
      foodOnly: "Só alimentação e serviços, não é um PC",
      startFinish: "Largada e chegada",
      estimated: "Distância provisória, ainda não publicada pelo ACP",
      speedTo: "Velocidade até {0} (km/h)",
      hoursAt: "Horas em {0}",
    },
    about: {
      title: "Sobre este site",
      aboutCopy:
        "Esta calculadora foi feita para ajudar você a planejar sua estratégia de tempo para o {0} {year}. Em que ritmo você deve pedalar? Onde parar para dormir? Quanto tempo dá para gastar comendo doces de padaria nos PCs? Brinque com as opções para testar vários cenários.{1}Além de definir médias gerais de velocidade e de tempo nos PCs, você também pode ajustá-las para cada trecho.{1}Dica de mestre: passe o cursor sobre os PCs no gráfico para ver o detalhe da sua margem e a distância até o próximo PC.",
      factorsTitle: "Alguns fatores importantes a considerar",
      factorsStart:
        "Você provavelmente vai largar mais rápido do que pretende.",
      factorsNight: "Você vai pedalar mais devagar à noite.",
      factorsWeather:
        "O clima vai afetar sua velocidade e quanto tempo você fica parado nos PCs.",
      factorsPrepared:
        "Muita coisa acontece em 1200 km. Esta calculadora pode ajudar a planejar seu pedal, mas esteja pronto para se adaptar na hora, conforme as circunstâncias mudarem.",
      questionsTitle: "Dúvidas e sugestões",
      questionsCopy:
        "Pode haver suposições aqui que estão completamente erradas! Por favor, relate qualquer bug no {0}. Fique à vontade para mandar qualquer outro comentário pelas plataformas abaixo.",
      signOff: "A gente se vê na estrada!{0}Mark Allen",
    },
    notFound: {
      title: "Página não encontrada",
      body: "Desculpe, não encontramos o que você procurava.",
      home: "Voltar ao início",
    },
  },
};

export default pt;
