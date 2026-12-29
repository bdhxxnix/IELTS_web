// One-based PDF boundaries. Each last entry is the first excluded page,
// so answer sheets between sections are never included.
function paper(
  listening: [number, number, number, number, number],
  reading: [number, number, number, number],
  writing: [number, number, number],
  speaking: number,
) {
  return { listening, reading, writing, speaking: [speaking, speaking + 1] };
}

// Slashes separate accepted variants, underscores preserve spaces.
// Each pair index is the first question of an unordered two-answer group.
export const books = {
  15: {
    tests: [
      paper([12,13,15,17,18], [18,22,26,30], [30,31,32], 32),
      paper([33,34,36,38,39], [39,42,46,51], [51,52,53], 53),
      paper([54,56,58,59,60], [60,64,68,73], [73,74,75], 75),
      paper([76,77,79,81,82], [82,86,90,95], [95,96,97], 97),
    ],
    keys: {
      listening: [
        "Jamieson afternoon communication week 10/ten suit passport personality feedback time A B A C river 1422 top pass steam capital G F A E B C C A B D shelter oil roads insects grass/grasses water soil dry simple nest/nests",
        "Eustatis review dance Chat healthy posters wood lake insects blog C A B C E C B A G D B D B C G B D C H F irrigation women wire/wires seed/seeds posts transport preservation fish/fishes bees design",
        "furniture meetings diary detail/details 1_year/one_year deliveries tidy team heavy customer B A C B C B B D A E page size graphic/graphics structure purpose assumption/assumptions A C C B mud clay metal hair bath/baths disease/diseases perfume salt science tax",
        "journalist shopping Staunfirth return 23.70 online delay information platform/platforms parking D C G H A E A D A C B A B A A A B B A C wealth technology power textile/textiles machines newspapers local lighting windows advertising",
      ],
      reading: [
        "oval husk seed mace FALSE NOT_GIVEN TRUE Arabs plague lime Run Mauritius tsunami C B E G D human_error car-sharing/car_sharing ownership mileage C D A E A C C D A B E A D E B expeditions/unique_expeditions uncontacted/isolated surface/land_surface",
        "B C F D E A safety traffic carriageway mobile dangerous communities healthy F A D A genetic_traits heat_loss ears fat/insulating_fat emissions/carbon_emissions B C A C C A B B D F H C D E NOT_GIVEN YES NO NO",
        "TRUE FALSE NOT_GIVEN TRUE NOT_GIVEN FALSE TRUE resignation materials miners family collectors income iii vi v x iv viii i wheels film filter waste performance servicing C B F A E D F B C G B D A A",
        "water diet drought erosion desert branches/its_branches/huarango_branches/the_branches leaves_and_bark/bark_and_leaves/leaves_bark/bark_leaves trunk/its_trunk/huarango_trunk/the_trunk NOT_GIVEN FALSE TRUE FALSE NOT_GIVEN NOT_GIVEN FALSE TRUE FALSE FALSE TRUE words finger direction commands fires technology award D E F H B C D B YES NOT_GIVEN NO YES NOT_GIVEN D",
      ],
    },
    pairs: { listening: [[29],[21,23],[17,19],[17,19]], reading: [[23,25],[],[],[]] },
  },
  16: {
    tests: [
      paper([12,13,15,17,18], [18,22,26,31], [31,32,33], 33),
      paper([34,35,37,39,40], [40,44,49,54], [54,55,56], 56),
      paper([57,58,60,62,63], [63,67,71,75], [75,76,77], 77),
      paper([78,79,81,83,84], [84,88,92,97], [97,98,99], 99),
    ],
    keys: {
      listening: [
        "egg tower car animals bridge movie/film decorate Wednesdays Fradstone parking C A B C H C G B I A C E B E D C A H F G practical publication choices negative play capitalism depression logic opportunity practice/practise",
        "frame 195 payment Grandparents colour/color hand background focus ten_days/10_days plastic C B A A C D A B B C B A C C history paper humans/people stress graph evaluate creativity therapy fitness balance brain motivation isolation calories obesity habit",
        "park blue reference story rain snack medication helmet tent 199 A C B C D F A H C G C D C E C A B A A C grandmother decade equipment economic basic round bone rough style sheep",
        "28th 550 Chervil garage garden parking wood bridge monument March C A B B C F A I E H B C B C C F D E B A spice/spices colony/settlement fat head movement balance/balancing brain smell rats forest",
      ],
      reading: [
        "FALSE FALSE NOT_GIVEN TRUE TRUE FALSE TRUE violent tool meat photographer game frustration iv vii ii v i viii vi city priests trench location B D B D C D G E C F B A C A B C",
        "TRUE NOT_GIVEN TRUE FALSE FALSE TRUE TRUE NOT_GIVEN Ridgeway documents soil fertility Rhiannon D C A G B H E YES NO NOT_GIVEN YES NOT_GIVEN NO B C B D D A C F G FALSE NOT_GIVEN NOT_GIVEN TRUE TRUE",
        "FALSE NOT_GIVEN FALSE TRUE TRUE lightweight bronze levels hull triangular music grain towboats D C F H G B microorganisms/micro-organisms reindeer insects B C A C NOT_GIVEN TRUE TRUE NOT_GIVEN FALSE FALSE H D G C A warm/warm_winter summer mustard_plants/mustard_plant/mustard",
        "posts canal ventilation lid weight climbing FALSE NOT_GIVEN FALSE TRUE gold architect/architect's_name/the_architect/the_architect's_name/architect's harbour/harbor/the_harbour/the_harbor A B D B D H F B C YES NO NOT_GIVEN YES iii vi ii i vii v C B A NO NOT_GIVEN YES NO YES",
      ],
    },
    pairs: { listening: [[21,23],[19],[11,13,21,23],[21,23]], reading: [[25],[],[23,25],[]] },
  },
  17: {
    tests: [
      paper([3,4,6,8,9], [9,13,17,21], [21,22,23], 23),
      paper([24,25,27,29,30], [30,34,38,43], [43,44,45], 45),
      paper([46,47,49,51,52], [52,56,60,65], [65,66,67], 67),
      paper([68,69,71,73,74], [74,78,82,86], [86,87,88], 88),
    ],
    keys: {
      listening: [
        "litter dogs insects butterflies wall island boots beginners spoons 35/thirty_five A C B B A D B C D E A B B A C C A E F C puzzle logic confusion meditation stone coins tree breathing paper anxiety",
        "collecting records West transport art hospital garden quiz tickets poster B C C B D C G A E F D E D C A E F B C C 321,000/321000 vocabulary podcast smartphones bilingual playground picture grammar identity fluent",
        "family fit hotels Carrowniskey week bay September 19/nineteen 30/thirty boots B E C C A E D G F C B A A B C A D B F H mud feathers shape moon neck evidence destinations oceans recovery atlas",
        "floor/floors fridge shirts windows balcony electrician dust police training review A A A C A C B C B A C E A D B F A D C G golden healthy climate rock/rocks diameter tube fire steam cloudy litre/liter",
      ],
      reading: [
        "population suburbs businessmen funding press soil FALSE NOT_GIVEN TRUE TRUE FALSE FALSE NOT_GIVEN A F E D fortress bullfights opera salt shops C D B E H J F B D NOT_GIVEN NO NO YES B C A B D",
        "rock cave clay Essenes Hebrew NOT_GIVEN FALSE TRUE TRUE FALSE FALSE TRUE NOT_GIVEN C B E A C B D A C A flavour/flavor size salt D A A C A NO NOT_GIVEN YES NO NOT_GIVEN F D E B",
        "carnivorous scent pouch fossil habitat TRUE FALSE NOT_GIVEN FALSE NOT_GIVEN FALSE TRUE NOT_GIVEN F G A H B E C B C solid orangutan/orang-utan/Sumatran_orangutan/Sumatran_orang-utan carbon_stocks biodiversity D B C D C NO YES NOT_GIVEN NO H D I B F",
        "FALSE FALSE NOT_GIVEN TRUE NOT_GIVEN TRUE droppings coffee mosquitoes protein unclean culture houses E A D F C descendants sermon fine innovation B E B D D E F B H E FALSE NOT_GIVEN NOT_GIVEN TRUE memory numbers communication visual",
      ],
    },
    pairs: {
      listening: [[15,17,19], [21], [11], [21,23]],
      reading: [[23,25], [], [21], [23,25]],
    },
  },
  18: {
    tests: [
      paper([12,13,15,17,18], [18,22,27,31], [31,32,33], 33),
      paper([34,36,38,40,41], [41,45,50,54], [54,55,56], 56),
      paper([57,58,60,62,63], [63,67,72,77], [77,78,79], 79),
      paper([80,81,83,85,86], [86,90,94,98], [98,99,100], 100),
    ],
    keys: {
      listening: [
        "DW30_7YZ 24th_April/24_April dentist parking Claxby late evening supermarket pollution storage C A A B E B G D A F A B A C B A B E A C fences family helicopters stress sides breathing feet employment weapons tourism",
        "training discount taxi service English Wivenhoe equipment 9.75 deliveries Sunday B E B C G C D B H A C A B B A B D A C F convenient suits tailor profession visible string/strings waist/waists perfume image handbag",
        "Marrowfield relative socialise/socialize full Domestic_Life clouds timing Animal_Magic animal_movement dark B C B D C B B C A A A E B D G E B C F A technical cheap thousands identification tracking military location prediction database trust",
        "receptionist Medical Chastons appointments database experience confident temporary 1.15 parking B A A C F G E A C B B D D A C G F A B C plot poverty Europe poetry drawings furniture lamps harbour/harbor children relatives",
      ],
      reading: [
        "lettuces 1000_kg/1,000_kg food_consumption/consumption pesticides journeys producers flavour/flavor TRUE NOT_GIVEN FALSE TRUE FALSE NOT_GIVEN B A C E B B C C fire nutrients cavities hawthorn rare C F A E B sustainability fuel explosions bankrupt C D B D A",
        "deer_antlers/antlers timber_posts/posts tree_trunks oxen glaciers druids burial calendar TRUE FALSE FALSE TRUE NOT_GIVEN C A B D C D YES NOT_GIVEN NO YES C A E NOT_GIVEN NOT_GIVEN TRUE FALSE TRUE NOT_GIVEN FALSE transport staircases engineering rule Roman Paris outwards",
        "G D C F architects moisture layers speed C A B D A iii viii vi v vii i iv A C B speed 50/fifty strict B A C C H D F E B NO NOT_GIVEN YES NO NOT_GIVEN",
        "D C E B D energy food gardening obesity C D A D B C D C B A E B D YES NO NOT_GIVEN YES YES NOT_GIVEN NO NO I F A C H E B A D C",
      ],
    },
    pairs: {
      listening: [[14,27,29], [11,13,25], [11,13,21,23], [21]],
      reading: [[], [], [], [10,12]],
    },
  },
  19: {
    tests: [
      paper([9,10,12,14,15], [15,19,24,29], [29,30,31], 31),
      paper([32,34,36,38,39], [39,43,47,51], [51,52,53], 53),
      paper([54,56,58,60,61], [61,65,69,74], [74,75,76], 76),
      paper([77,78,80,82,83], [83,87,91,95], [95,96,97], 97),
    ],
    // Answer key, PDF pages 119–126
    keys: {
      listening: [
        "69/sixty-nine stream data map visitors sounds freedom skills 4.95 leaders B A B C A G C B D A B D A E D G C B F H walls son fuel oxygen rectangular lamps family winter soil rain",
        "Mathieson beginners college New 11/eleven/11_am/11am/eleven_am instrument ear clapping recording alone A B A B C A C E A B A B B B E B A C C A move short discs oxygen tube temperatures protein space seaweed endangered",
        "harbour/harbor bridge 3.30/3:30/three_thirty/half_past_three/half_3/half_three/½_3/½_three rose sign purple samphire melon coconut strawberry C D F G B H D E B C C B A A C C H E B F clothing mouths salt toothpaste fertilisers/fertilizers nutrients growth weight acid society",
        "Kaeden locker/lockers passport uniform third/3rd 0412_665_903/0412665903 yellow plastic ice gloves C E A D A B C A C B A C A B C D F A C G competition food disease agriculture maps cattle speed monkeys fishing flooding",
      ],
      reading: [
        "FALSE FALSE NOT_GIVEN FALSE NOT_GIVEN TRUE TRUE paint topspin training intestines/gut weights grips D G C A G B B D C E grain punishment ransom D A C D G J H B E C YES NOT_GIVEN NO NOT_GIVEN",
        "piston coal workshops labour/labor quality railway/railways sanitation NOT_GIVEN FALSE NOT_GIVEN TRUE TRUE NOT_GIVEN D F A C F injury serves excitement visualisation/visualization B D A E H A C B J I YES NOT_GIVEN YES NOT_GIVEN NO C B D",
        "FALSE FALSE TRUE NOT_GIVEN TRUE NOT_GIVEN FALSE caves stone bones beads pottery spices G A H B carbon fires biodiversity ditches subsidence A C D B D A C B C E F B NO YES NO NOT_GIVEN NOT_GIVEN YES",
        "FALSE TRUE FALSE NOT_GIVEN FALSE TRUE colonies spring endangered habitat/habitats Europe southern diet C F E D D B A E B C waste machinery caution C C B A egalitarianism status hunting domineering autonomy NOT_GIVEN NO YES NOT_GIVEN NO",
      ],
    },
    pairs: { listening: [[21,23],[17,19],[17,19],[11,13]], reading: [[20,22],[23,25],[],[]] },
  },
  20: {
    tests: [
      paper([3,4,6,8,10], [11,16,21,27], [28,29,30], 33),
      paper([39,41,43,45,46], [47,52,57,63], [64,66,67], 71),
      paper([77,78,82,84,85], [86,91,96,102], [103,104,105], 108),
      paper([114,115,117,120,121], [122,126,131,137], [138,139,140], 143),
    ],
    // Answer pages follow each listening and reading test.
    keys: {
      listening: [
        "fish roof Spanish vegetarian Audley hotel reviews local 30/thirty average A B C A B C A E C E C E A C A B A B A C factories dead whale apartments park art beaches ferry bikes drone",
        "break time shower money memory lifting fall taxi insurance stress D I H E A B B A B A D G B A E C A A B C photos/photographs/pictures vegan chefs/cooks journalists/reporters health coffee environment reputation price/cost soil",
        "239/two_hundred_thirty-nine/two_hundred_and_thirty-nine modern lamp Aaron damage electronic insurance space app exchanges B A A C B C B A G E B A C A C B F E B D adaptation cognitive desks taps blue voice pregnant shoulders police temperature",
        "Kings/King's 125/one_hundred_and_twenty-five walking boat Tuesday space vegetarian 2.30/2:30/two_thirty 75/seventy-five port B C A C D F B H C G C E A C C A A B B C rats snakes tourism traffic rain poison building dog noise combination",
      ],
      reading: [
        "FALSE FALSE FALSE NOT_GIVEN TRUE TRUE bulbs soil feathers deer 1980 funding stakeholders C G B E C B A B C A oak flooring keel C A D C B G F E D YES NOT_GIVEN NO YES YES",
        "tail flippers hair seagrasses lips buoyancy TRUE NOT_GIVEN FALSE NOT_GIVEN TRUE NOT_GIVEN TRUE B F B laziness anxious threats exams perfectionists guilt A C A E NO YES NOT_GIVEN NO NOT_GIVEN YES F D H B G B D C",
        "potatoes butter meat crystals cellophane tin refrigerator NOT_GIVEN TRUE FALSE TRUE FALSE NOT_GIVEN v ii iv vii iii vi C E B D tentacles protection colour/color A C B A B A C C B D B C B C",
        "teacher charcoal skyscrapers flowers bones landscape rivers FALSE TRUE FALSE TRUE NOT_GIVEN NOT_GIVEN C A D F pumps dams float crops trees B E A C D G B C B D E B C A jackals diseases food foxes",
      ],
    },
    pairs: { listening: [[17,19,21,23,25],[],[],[11,13,21,23]], reading: [[],[23,25],[20,22],[]] },
  },
  21: {
    tests: [
      paper([11,12,14,16,17], [17,21,26,30], [30,31,32], 32),
      paper([33,34,36,38,39], [39,43,47,52], [52,53,54], 54),
      paper([55,56,58,60,61], [61,65,69,73], [73,74,75], 75),
      paper([76,77,79,81,82], [82,86,90,95], [95,96,97], 97),
    ],
    // Answer key, PDF pages 118–125
    keys: {
      listening: [
        "10/ten weather safety discount dictionary certificate towel café/cafe videos lockers A B A A A C C A B C B D C E G B F H A E metal/metals slow demand equator recycle fungus weather strong roots soil",
        "13_January/13th_January/13th_of_January/the_13th_of_January/13.01/13.1 48/forty-eight pizza India mirror 6_April/6th_April/6th_of_April/the_6th_of_April/06.04/6.4 natural 67.50/sixty-seven_fifty shirt hammer B E C D F B D A H E B E C D A C C D F A pollution tax chocolate timing cost rules diving vegan wifi videos",
        "Northern week 250/two_hundred_and_fifty voucher window books blanket dolphins Drum Italian C E B E B C F A B D B D D E G B F A H D disease ecosystem holiday/holidays pets sugar light virus behaviour/behavior database photograph",
        "Leigh motorbike hairdresser suit laptop Monday coffee books plants cinema C E A B C G D A F B B A B B E I A D H G routine trials calming pillows anxiety medication awake distraction nature volume",
      ],
      reading: [
        "mining education notes journals Venice canteen friends TRUE NOT_GIVEN FALSE NOT_GIVEN TRUE TRUE C B A G breath questionnaire wellbeing depression C A B D C B A C A H F I A G C YES NOT_GIVEN NO YES",
        "rats visual half temperature vivid TRUE FALSE NOT_GIVEN FALSE TRUE FALSE NOT_GIVEN NOT_GIVEN E G C D B A B D prosperity whistles bodies ancestors jewellery/jewelry B A C F G I C A D NO NOT_GIVEN NO YES B",
        "dust blood coat horns habitat routes streams FALSE FALSE TRUE NOT_GIVEN TRUE NOT_GIVEN NOT_GIVEN FALSE NOT_GIVEN TRUE FALSE lanes boarding wheelchairs fuel flood smartcards gates queues A A D A E F D B NO NOT_GIVEN NOT_GIVEN YES YES NO",
        "TRUE FALSE TRUE NOT_GIVEN NOT_GIVEN FALSE TRUE cow_dung fermentation/fermentation_process pipes time money price I J H B E F NO NOT_GIVEN YES NO C D D G J I C A E NO NOT_GIVEN NOT_GIVEN YES B C D A",
      ],
    },
    pairs: { listening: [[21,23],[11,13,21,23,25],[11,13,21,23],[11,13]], reading: [[],[20],[],[]] },
  },
};

export type Volume = keyof typeof books;
export type Skill = keyof ReturnType<typeof paper>;
export const volumes = Object.keys(books).map(Number).reverse() as Volume[];

export function grade(volume: Volume, skill: "listening" | "reading", test: number, answers: string[]) {
  const { keys, pairs } = books[volume];
  const expected = keys[skill][test].split(" ").map(word => word.replaceAll("_", " "));
  const matches = (i: number, key: string) => {
    const input = (answers[i] || "").trim().toLowerCase().replace(/\s+/g, " ").replaceAll("’", "'");
    const variants = key.toLowerCase().split("/");
    if (variants.includes(input)) return true;
    if (skill !== "reading") return false;
    const short: Record<string, string> = { TRUE: "t", FALSE: "f", YES: "y", NO: "n", "NOT GIVEN": "ng" };
    return short[key] === input;
  };
  // Match unordered pairs once per letter, including partial credit.
  for (const n of pairs[skill][test]) {
    if (matches(n, expected[n-1]) || matches(n-1, expected[n])) {
      [expected[n-1], expected[n]] = [expected[n], expected[n-1]];
    }
  }
  return expected.map((key, i) => ({ key, correct: matches(i, key) }));
}
