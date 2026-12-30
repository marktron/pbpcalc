// {year}, {0}, {1}… are placeholders. See lib/format.ts `fill` and
// components/About.tsx for how they are replaced.
export const en = {
  meta: {
    title: "{year} Paris–Brest–Paris Ride Calculator",
    description:
      "Plan your {year} Paris-Brest-Paris randonneuring adventure with this (totally unofficial) PBP Ride Calculator. Optimize your schedule, plan your strategy, and stay ahead of the time limits.",
    keywords:
      "Paris-Brest-Paris, PBP, PBP {year}, cycling event, ride calculator, brevet planning, progress tracking, long-distance cycling, randonneuring",
  },
  header: {
    unofficial: "(totally unofficial)",
    title: "{year} Paris–Brest–Paris Ride Calculator",
  },
  footer: {
    madeBy: "Made in Canada by",
  },
  nav: {
    language: "Language",
    about: "About",
    close: "Close",
  },
  provisional:
    "Provisional: ACP has not yet published the full {year} route. Distances marked ≈ are placeholders, control closing times marked ≈ are estimated from the 2023 times, and start waves are shown by start time until wave letters are assigned.",
  summary: {
    label: "Your plan",
    finish: "Finish",
    elapsed: "Elapsed",
    inHand: "Time in hand",
  },
  chart: {
    xAxisLabel: "Kilometers",
    yAxisLabel: "Hours",
    night: "Night",
    arrivalTime: "Arrival time",
    departureTime: "Departure time",
    controlCloses: "Control closes:",
    timeInHand: "Time in hand",
    distanceTo: "Distance to",
    projectedTime: "Projected Time",
    projectedFinishTime: "Projected Finish Time",
    limitAverage: "{0} Hour Average",
    closingLine: "Control closing times",
    label: "Chart of projected elapsed time against distance",
  },
  instructions:
    "Instructions: Start by choosing your starting wave, average speed and time spent at controls. Then customize the settings for each stage of your ride. Mouse over the points on the graph above to see more info about each control point.",
  settings: {
    generalSettings: "General Settings",
    startingWave: "Starting Wave",
    speed: "Speed (km/h)",
    timeAtCtrl: "Time at Controls (hours)",
    hoursGroup: "{0} hours",
    waveSpecial: "special machines",
    waveWomen: "women's wave",
    waveAll: "all bikes",
    nightSlowdown: "Ride slower at night",
    nightSlowdownAbout: "About riding slower at night",
    nightSlowdownHint:
      "From PBP 2023 rider data: {0}% slower on the second night, {1}% on the third and {2}% on the fourth. The first night and legs with their own speed are not changed.",
  },
  timeTable: {
    distance: "Distance",
    speed: "Speed",
    speedUnit: "Speed (km/h)",
    elapsedTime: "Elapsed Time",
    control: "Control",
    controlClosed: "Control closed at {0}",
    overLimit: "Over the {0} hour limit",
    arrival: "Arrival",
    arrivalTime: "Arrival Time",
    timeInHand: "Time in Hand",
    hoursAtCtrl: "Hours at Control",
    departure: "Departure",
    departureTime: "Departure Time",
    controlPoint: "Control Point",
    foodOnly: "Food and services only, not a control point",
    startFinish: "Start and finish",
    estimated: "Placeholder distance, not yet published by ACP",
    speedTo: "Speed to {0} (km/h)",
    hoursAt: "Hours at {0}",
  },
  about: {
    title: "About this site",
    aboutCopy:
      "This calculator is designed to help plan your {year} {0} timing strategy. How fast should you go? Where should you stop to sleep? How much time can you afford to spend eating pastries at control points? Play around with the options to test various scenarios.{1}In addition to setting general averages for speed and time at controls, you can also customize those for each segment.{1}Pro tip: Mouse over the control points on the graph for a breakdown of your time in hand and distance to the next control.",
    factorsTitle: "Some important factors to consider",
    factorsStart: "You will probably start faster than you intend.",
    factorsNight: "You will ride slower at night.",
    factorsWeather:
      "The weather will affect your speed and how long you spend at controls.",
    factorsPrepared:
      "A lot will happen during 1200km. While this calculator can help plan your ride, be prepared to adapt in the moment as circumstances change.",
    questionsTitle: "Questions & feedback",
    questionsCopy:
      "There might be assumptions made here that are completely wrong! Please report any bugs on {0}. Feel free to send any other feedback on the platforms below.",
    signOff: "See you on the road!{0}Mark Allen",
  },
  notFound: {
    title: "Page not found",
    body: "Sorry, we couldn’t find what you were looking for.",
    home: "Go home",
  },
};

export type Strings = typeof en;
