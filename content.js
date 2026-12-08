// U.S. annual mean pay: BLS OEWS, May 2025, national Table 1.
// https://www.bls.gov/news.release/archives/ocwage_05152026.htm
const quizContent = {
  fields: {
    mechanical: {
      name: "Mechanical engineering",
      fact: "Low bike gears make hills easier to climb.",
      challenge: "Same front gear. Which back gear makes climbing easier?",
      options: ["Smaller gear","Bigger gear"],
      correct: 1,
      explanation: "A bigger back gear moves you less distance per pedal turn, so each turn feels easier.",
      sourceName: "Trek Bicycle",
      sourceUrl: "https://www.trekbikes.com/us/en_US/how-to-shift-gears/",
      alt: "Notebook sketch of two gears of different sizes with arrows showing their rotation.",
      annualPay: 113610,
      degree: "mechanical engineering",
      projects: ["Build a robot claw","Make a mini pinball machine","Race a rubber-band car"],
    },
    electrical: {
      name: "Electrical engineering",
      fact: "A magnet and a loop of wire make a speaker cone shake.",
      challenge: "How does sound reach your ear?",
      options: ["Waves in the air","Electricity in the air"],
      correct: 0,
      explanation: "The shaking cone pushes the air and sends sound waves to your ear.",
      sourceName: "Yamaha",
      sourceUrl: "https://usa.yamaha.com/business/audio/resources/self-training/better-sound/part1-02.html",
      alt: "Notebook sketch of a speaker cone sending sound waves through the air.",
      annualPay: 125100,
      degree: "electrical engineering",
      projects: ["Wire a light-up scoreboard","Make a tiny speaker","Build a buzzer game"],
    },
    civil: {
      name: "Civil engineering",
      fact: "Bridge sections get a little longer on hot days. Gaps give them room to grow.",
      challenge: "What happens to the gap on a hot day?",
      options: ["It widens","It stays the same","It narrows"],
      correct: 2,
      explanation: "The two ends grow toward each other, making the gap smaller.",
      sourceName: "Florida Department of Transportation",
      sourceUrl: "https://www.fdot.gov/docs/default-source/maintenance/STR/BI/Reference-Manual/BMRM-Chapter-8.pdf#page=5",
      alt: "A bridge deck with a gap between two sections.",
      annualPay: 108670,
      degree: "civil engineering",
      projects: ["Test a popsicle-stick bridge","Design a skate park","Build a model flood barrier"],
    },
    aerospace: {
      name: "Aerospace engineering",
      fact: "During its first flight on Mars, NASA’s helicopter cast a shadow. Someone got the photo.",
      challenge: "Who took the photo?",
      options: ["The helicopter","A satellite","The rover"],
      correct: 0,
      explanation: "The helicopter caught its own shadow with the camera it used to find its way.",
      sourceName: "NASA / JPL-Caltech",
      sourceUrl: "https://science.nasa.gov/photojournal/ingenuitys-first-black-and-white-image-from-the-air/",
      alt: "An original sketch of a small helicopter hovering above its shadow on Mars.",
      annualPay: 142060,
      degree: "aerospace engineering",
      projects: ["Test paper-plane wings","Design a parachute","Balance a model glider"],
    },
  },
  questions: [
    {
      title: "Rescue the Renegade Knight.",
      scene: "A toy Renegade Knight is stuck across a model canyon. Your class has a robot and a drone. The knight forgot the horse.",
      prompt: "What would you build for the rescue?",
      choices: [
        {field: "mechanical", text: "Build a robot claw to pick up the knight."},
        {field: "civil", text: "Build a bridge for the robot."},
        {field: "electrical", text: "Wire a light to signal “knight found.”"},
        {field: "psychology", text: "Test what helps teammates stay calm."},
        {field: "aerospace", text: "Balance the drone to carry the knight."},
      ]
    },
    {
      title: "Race day, sort of.",
      scene: "Our balloon car traveled three inches. Sideways. The team is taking volunteers.",
      prompt: "Which job would you grab?",
      choices: [
        {field: "civil", text: "Find where the bridge bends."},
        {field: "electrical", text: "Fix the finish-line light."},
        {field: "psychology", text: "Ask why drivers get nervous before racing."},
        {field: "aerospace", text: "Test which balloon straw sends the car farthest."},
        {field: "mechanical", text: "Fix the wobbly front wheel."},
      ]
    },
    {
      title: "An arcade from scratch.",
      scene: "Your class is building a cardboard arcade. Admission is free. Bragging rights are outrageously expensive.",
      prompt: "Which part would you make?",
      choices: [
        {field: "electrical", text: "Light up the target when it’s hit."},
        {field: "psychology", text: "Find out what makes players try again."},
        {field: "aerospace", text: "Build a paper plane for a hoop game."},
        {field: "mechanical", text: "Build a snappy pinball flipper."},
        {field: "civil", text: "Build a cardboard entrance arch."},
      ]
    },
    {
      title: "One very windy rehearsal.",
      scene: "Your class is rehearsing an outdoor science show. The wind has apparently signed up as a volunteer.",
      prompt: "Which mystery would you investigate?",
      choices: [
        {field: "psychology", text: "Why people freeze on stage."},
        {field: "aerospace", text: "A drone drifting sideways."},
        {field: "mechanical", text: "Windmill blades getting stuck."},
        {field: "civil", text: "A tower leaning in the wind."},
        {field: "electrical", text: "Lights flickering when the fan starts."},
      ]
    },
    {
      title: "Message in a bottle.",
      scene: "A model river carries plastic bottles past your tiny cleanup station. One bottle has already made three victory laps.",
      prompt: "You have one more test run. What would you try?",
      choices: [
        {field: "aerospace", text: "Compare two paper-plane wing shapes."},
        {field: "mechanical", text: "Try a wider paddle to scoop bottles."},
        {field: "civil", text: "Reshape the bank to steer the water."},
        {field: "electrical", text: "Make a light blink for each bottle."},
        {field: "psychology", text: "Test which sign gets people to recycle."},
      ]
    },
    {
      title: "The workbench is yours.",
      scene: "The projects are in. You’ve got a free afternoon and the whole table to yourself.",
      prompt: "Which mini-project would you take for a spin?",
      choices: [
        {field: "mechanical", text: "Build a toy bug that walks."},
        {field: "civil", text: "Test a paper bridge with coins."},
        {field: "electrical", text: "Make a doorbell from a buzzer."},
        {field: "psychology", text: "Try a memory game on your friends."},
        {field: "aerospace", text: "Balance a paper plane with a paper clip."},
      ]
    },
  ]
};
