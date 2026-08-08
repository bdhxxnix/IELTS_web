// Real IELTS test prompts extracted from SampleCard components across the writing section.
// Each prompt includes the full model answer for side-by-side comparison after practice.

// ─── Task 1 Prompt Interface ────────────────────────────────────

export interface Task1Prompt {
  id: string;
  chartType:
    | "line-graph"
    | "bar-chart"
    | "pie-chart"
    | "table"
    | "process"
    | "map"
    | "mixed-charts";
  label: string;
  prompt: string;
  imageUrl?: string;
  imageAlt?: string;
  modelAnswer: string;
  contentPageUrl: string;
  source: string;
  band: string;
}

// ─── Task 2 Prompt Interface ────────────────────────────────────

export interface Task2Prompt {
  id: string;
  essayType:
    | "opinion"
    | "discussion"
    | "advantages-disadvantages"
    | "problems-solutions"
    | "two-part"
    | "outweigh"
    | "positive-negative";
  label: string;
  prompt: string;
  modelAnswer: string;
  contentPageUrl: string;
  source: string;
  band: string;
}

// ─── Task 1 Prompts (10 real prompts, 7 chart types) ─────────────

export const TASK1_PROMPTS: Task1Prompt[] = [
  // ── Line Graph (2) ──
  {
    id: "line-graph-aus-unis",
    chartType: "line-graph",
    label: "折线图 — 澳大利亚大学国际学生",
    prompt:
      "The line chart below shows the number of international students enrolled at four Australian universities (A, B, C, and D) between 2000 and 2015.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    imageUrl: "/images/writing/task1/line-graph-australian-unis.png",
    imageAlt:
      "Line graph showing international student enrollment at four Australian universities, 2000-2015",
    modelAnswer:
      "The line graph illustrates the enrollment trends of international students at four Australian universities — referred to as A, B, C, and D — over a 15-year period from 2000 to 2015.\n\n" +
      "Overall, all four universities experienced a significant increase in the number of international students, though the growth rates varied considerably. University A recorded the most substantial rise, while University D saw the least growth.\n\n" +
      "University A demonstrated the most dramatic growth. Starting at 2,000 students in 2000, enrollment rose steadily to approximately 5,000 by 2005. The period from 2005 to 2010 witnessed particularly sharp growth, with numbers more than doubling from 5,000 to 12,000. This upward trajectory continued through to 2015, by which time the figure had reached 16,000 — an eightfold increase over the entire 15-year period.\n\n" +
      "University B also experienced considerable growth, rising from 3,000 in 2000 to 9,000 in 2015, though at a notably slower pace than University A. The most pronounced increase occurred between 2005 and 2010. University C displayed a more modest upward trend, growing consistently from 1,000 to 6,000 over the period. University D recorded the least growth among the four institutions, with numbers increasing from just 500 students in 2000 to 3,000 by 2015 — a steady but unremarkable rise with no significant fluctuations.",
    contentPageUrl: "/writing/task1/line-graph",
    source: "IDP IELTS India",
    band: "Band 9",
  },
  {
    id: "line-graph-asia-urban",
    chartType: "line-graph",
    label: "折线图 — 亚洲四国城市人口",
    prompt:
      "The graph shows the percentage of the population living in cities in four Asian countries — the Philippines, Malaysia, Thailand, and Indonesia — from 1970 to 2020, with projections for 2030 and 2040.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    imageUrl: "/images/writing/task1/line-graph-asia-urban.png",
    imageAlt:
      "Line graph: urban population percentage in Philippines, Malaysia, Thailand, Indonesia, 1970-2040",
    modelAnswer:
      "The line chart presents data on the proportion of urban residents in four Asian countries — the Philippines, Malaysia, Thailand, and Indonesia — from 1970 to 2020, along with projected figures for 2030 and 2040.\n\n" +
      "Overall, it is evident that urban living will increase across all four countries, with Malaysia and the Philippines expected to experience the most pronounced shifts. By 2040, Malaysia is forecast to have the highest proportion of city dwellers.\n\n" +
      "In 1970, the Philippines and Malaysia had the highest urban populations, at roughly 31% and 30% respectively. Malaysia's urbanization rate fluctuated over the subsequent two decades before rising quickly after 1990. It is projected to exceed 80% by 2040. The Philippines experienced a slight decline after 1980 but is expected to recover to above 50% by the end of the period.\n\n" +
      "In contrast, Indonesia and Thailand started from lower bases in 1970, at around 12% and 19% respectively. Indonesia grew steadily throughout the period, overtaking Thailand in 2000 and the Philippines in 2010, and is forecast to reach approximately 55% by 2040. Thailand increased gradually and is expected to reach around 40% by the end of the projection period.",
    contentPageUrl: "/writing/task1/line-graph",
    source: "IDP IELTS Vietnam",
    band: "Band 9",
  },

  // ── Bar Chart (2) ──
  {
    id: "bar-chart-cars",
    chartType: "bar-chart",
    label: "柱状图 — 汽车销量",
    prompt:
      "The bar chart below shows the number of cars sold by three manufacturers (Toyota, Ford, and Honda) in four regions (North America, Europe, Asia, and South America) in 2023.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    imageUrl: "/images/writing/task1/bar-chart-band9.png",
    imageAlt: "Bar chart: car sales by manufacturer and region, 2023",
    modelAnswer:
      "The bar chart illustrates the sales figures for Toyota, Ford, and Honda in 2023 across four regions: North America, Europe, Asia, and South America.\n\n" +
      "Overall, Toyota emerged as the leading manufacturer in terms of sales, followed by Ford and then Honda. The most notable trend is that all three manufacturers had their highest sales in North America, while South America saw the lowest sales figures for all three brands.\n\n" +
      "In North America, Toyota sold the most at ~500,000 units. Ford followed with ~400,000, and Honda trailed with just over 300,000. Europe showed Toyota maintaining its lead at ~300,000, with Ford (~250,000) slightly ahead of Honda (~200,000). In Asia, Toyota reached ~400,000, Ford ~300,000, and Honda ~250,000. South America had the lowest figures — Toyota ~150,000, Ford and Honda both ~100,000, with Honda slightly lagging.",
    contentPageUrl: "/writing/task1/bar-chart",
    source: "IDP IELTS India",
    band: "Band 9",
  },
  {
    id: "bar-chart-wind",
    chartType: "bar-chart",
    label: "柱状图 — 风电发电量",
    prompt:
      "The bar chart below shows the amount of energy generated by wind in four countries (India, Denmark, Germany, and the United States) in four years: 1985, 1990, 1995, and 2000. Units are measured in megawatts.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    imageUrl: "/images/writing/task1/bar-chart-wind-energy.png",
    imageAlt: "Bar chart: wind energy generation in four countries, 1985-2000",
    modelAnswer:
      "The bar chart illustrates how much energy was produced by wind in four countries (India, Denmark, Germany and the United States) in four years (1985, 1990, 1995 and 2000). Units are measured in megawatts.\n\n" +
      "Overall, the US produced the most wind energy over the period given except in the final year when Denmark produced the most. India, Denmark and Germany witnessed a steady climb over the years in the amount of energy they generated, whereas the US showed an initial increase followed by a slight decline.\n\n" +
      "In terms of the US, energy production stood at 1,200 megawatts in 1985. It peaked in 1990 at just over 1,600 before falling by around 100 to 1,500 in the final year.\n\n" +
      "On the other hand, the energy generated in Denmark was just over 200 megawatts in 1985 and then rose almost eight-fold over the years to peak at just over 1,600 in 2000. India also saw a significant rise in energy generation, starting at 200 and ending at 1,200. Lastly, Germany saw a much lower growth rate, only doubling over the period to reach just over 800.",
    contentPageUrl: "/writing/task1/bar-chart",
    source: "IELTS Liz (ieltsliz.com)",
    band: "Band 9",
  },

  // ── Pie Chart (2) ──
  {
    id: "pie-chart-books",
    chartType: "pie-chart",
    label: "饼图 — 书店销售分布",
    prompt:
      "The pie chart below shows the percentage distribution of different types of books sold in a bookstore in a given year.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    imageUrl: "/images/writing/task1/pie-chart-books.png",
    imageAlt: "Pie chart: book sales by category",
    modelAnswer:
      "The pie chart illustrates the percentage of different types of books sold in a particular bookstore during a given year.\n\n" +
      "Fiction books made up the largest segment, accounting for 35% of total sales. Non-Fiction followed as the second most popular category, representing a quarter of all books sold. Children's Books accounted for one-fifth of the total, at 20%. Science and Technology titles contributed 15% of overall sales, while the remaining 5% fell into the Other category.\n\n" +
      "Overall, Fiction and Non-Fiction books dominate the bookstore's sales, together making up 60% of the total. The remaining 40% is distributed across Children's Books, Science & Technology, and Other categories, with the latter two representing more niche interests.",
    contentPageUrl: "/writing/task1/pie-chart",
    source: "IDP IELTS Nepal",
    band: "Band 9",
  },
  {
    id: "pie-chart-france-energy",
    chartType: "pie-chart",
    label: "饼图 — 法国能源结构",
    prompt:
      "The pie charts below show the comparison of different kinds of energy production of France in two years (1995 and 2005).\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    imageUrl: "/images/writing/task1/pie-chart-france-energy.png",
    imageAlt: "Pie charts: France energy production, 1995 vs 2005",
    modelAnswer:
      "The two pie charts illustrate the proportion of five sources of energy production (coal, gas, nuclear, petrol and other sources) in France in two years (1995 and 2005).\n\n" +
      "Overall, in both years, coal and gas together accounted for over half of all energy production, while other sources were the smallest. Gas and coal saw only minimal increases of about 1%. Nuclear and other sources almost doubled. Petrol was the only source to experience a decline over the period.\n\n" +
      "Coal rose from 29.80% in 1995 to 30.93% in 2005. Gas increased from 29.63% to 30.31%. Nuclear grew significantly from 6.40% to 10.10%, while other sources climbed from 4.90% to 9.10%.\n\n" +
      "In contrast, petrol was the only energy source that fell over the period. It dropped from 29.27% in 1995 to 19.55% in 2005 — a significant decline of nearly 10 percentage points. Despite this fall, petrol remained one of the three largest energy sources in France in 2005.",
    contentPageUrl: "/writing/task1/pie-chart",
    source: "IELTS Liz (ieltsliz.com)",
    band: "Band 9",
  },

  // ── Table (2) ──
  {
    id: "table-consumer-spending",
    chartType: "table",
    label: "表格 — 消费者支出",
    prompt:
      "The table below gives information about consumer spending on different items in five different countries in 2002.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    imageUrl: "/images/writing/task1/table-consumer-spending.jpg",
    imageAlt: "Table: consumer spending across five countries, 2002",
    modelAnswer:
      "The table illustrates the proportion of consumer expenditure in five countries on three types of consumer goods in 2002.\n\n" +
      "Overall, the category of consumer goods that all countries spent most on was food, drinks and tobacco, which was three times higher than on the other types of goods. The outlay of Turkey was generally higher than the other four countries. Leisure and education accounted for the lowest percentages across the board.\n\n" +
      "In Turkey, food, drinks and tobacco accounted for 32.14% of consumer spending, the highest proportion recorded. Sweden had the lowest percentage, at 15.77%. Leisure and education attracted under 5% of spending in every country. Turkey's figure was highest at 4.35%, roughly double that of Spain, which had the lowest at just 1.98%.\n\n" +
      "Expenditure on clothing and footwear was notably lower than on food and drink. Italy devoted the highest share to this category at 9%, while Sweden allocated the lowest at 5.40%. The remaining three countries averaged around 6.5%.",
    contentPageUrl: "/writing/task1/table",
    source: "Cambridge IELTS Test Book (via ieltsliz.com)",
    band: "Band 9",
  },
  {
    id: "table-gp-appointments",
    chartType: "table",
    label: "表格 — GP预约数据",
    prompt:
      "The table below shows General Practice (GP) appointment attendance in the United Kingdom over six days in January 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    modelAnswer:
      "The table presents data on the number of GP appointments made in the United Kingdom over six consecutive days in January 2020, along with the percentages of appointments attended and missed.\n\n" +
      "Overall, the highest number of GP appointments was recorded on Monday, while Sunday had by far the fewest. Attendance rates remained relatively stable across all six days, consistently exceeding 85%.\n\n" +
      "The volume of appointments varied dramatically across the week. Monday saw the highest figure at 1,385,000, followed closely by Wednesday (1,218,000), Thursday (1,208,000), Tuesday (1,174,000), and Friday (1,173,000). In stark contrast, Sunday recorded only 5,710 appointments — less than 0.5% of Monday's total.\n\n" +
      "Despite the enormous variation in appointment numbers, attendance rates were remarkably consistent. From Monday to Friday, attendance ranged narrowly from 90% to 91%. Sunday recorded a slightly lower rate of 87%. Missed appointments remained low, ranging from 3% on Thursday to 5% on Tuesday and Friday.",
    contentPageUrl: "/writing/task1/table",
    source: "IDP IELTS India",
    band: "Band 8",
  },

  // ── Process (1) ──
  {
    id: "process-bricks",
    chartType: "process",
    label: "流程图 — 制砖工艺",
    prompt:
      "The diagram below shows the process by which bricks are manufactured for the building industry.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    imageUrl: "/images/writing/task1/process-bricks.jpg",
    imageAlt: "Process diagram: brick manufacturing",
    modelAnswer:
      "The process by which bricks are manufactured for the building industry can be outlined in seven consecutive steps. First the raw material, clay, which was just below the surface of soil in certain clay-rich areas has to be dug up by a digger.\n\n" +
      "Then the lumps of clay are placed on a metal grid in order to break up the big chunks of clay into much smaller areas, which fall through the metal grid onto a roller, whose motion further segregates the bits of clay. Sand and water are added to make a homogenous mixture, which is then either formed in moulds or cut into brick-shaped pieces by means of a wire cutter.\n\n" +
      "Those fresh bricks are then kept in a drying oven for at least 24 and a maximum of 48 hours, several dozens if not hundreds of bricks at a time. The dried bricks are then transferred to a so-called kiln, another type of high temperature oven. First they are kept at a moderate temperature of 200°C-1300°C. This process is followed by cooling down the finished bricks for 48 to 72 hours in a cooling chamber.\n\n" +
      "Once the bricks have cooled down and have become hard, they get packaged and delivered to their final destination, be it a building site or storage.",
    contentPageUrl: "/writing/task1/process",
    source: "IELTS.org 官方样本",
    band: "Band 9",
  },

  // ── Map (1) ──
  {
    id: "map-islip",
    chartType: "map",
    label: "地图 — Islip 城镇中心规划",
    prompt:
      "The maps below show the centre of a small town called Islip as it is now, and the plans for its development.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    imageUrl: "/images/writing/task1/map-islip-now.png",
    imageAlt: "Maps: Islip town centre, current and planned",
    modelAnswer:
      "The maps illustrate the current layout of the centre of a small town called Islip, as well as the proposed changes that are planned for its future development.\n\n" +
      "Overall, the town centre will undergo a comprehensive modernization, with the most significant change being the construction of a new ring road encircling the centre and the pedestrianization of the existing main road. The development will result in a more accessible and commercially consolidated town centre.\n\n" +
      "Currently, the town is bisected by a single main road running east to west, lined with shops on both sides. Under the new plan, this main road will be converted into a pedestrian-only pathway. A new oval dual carriageway will encircle the entire town centre, significantly improving traffic flow. A bus station and car park will replace the shops currently located along the northern side of the main road.\n\n" +
      "The shops on the southern side of the current main road will be consolidated into a single shopping centre. Housing north of the main road will be reduced, while new residential developments will appear to the east. The school, located in the south-east, will be enlarged, likely to accommodate a growing population. The park in the south will be reduced in size to make way for new housing.",
    contentPageUrl: "/writing/task1/map",
    source: "Cambridge IELTS 12 Test 6",
    band: "Band 9",
  },

  // ── Mixed Charts (1) ──
  {
    id: "mixed-uk-visits",
    chartType: "mixed-charts",
    label: "混合图 — 英国旅游数据",
    prompt:
      "The line graph below shows visits to and from the UK from 1979 to 1999. The bar chart shows the most popular countries visited by UK residents in 1999.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    imageUrl: "/images/writing/task1/mixed-charts-uk-visits.jpg",
    imageAlt: "Mixed charts: UK visits 1979-1999 and popular destinations 1999",
    modelAnswer:
      "The line graph illustrates the number of UK residents going abroad from the UK and overseas residents visiting the UK between 1979 and 1999. The bar chart gives information about how many UK residents travelled to five of the most popular countries in 1999. Units are measured in millions of people.\n\n" +
      "Overall, there was an increase in the number of visits to and from the UK over the period given. There were more visits abroad by UK residents than visits to the UK by overseas residents. The most popular country to visit by UK residents was France in 1999.\n\n" +
      "In 1979, the number of visits abroad by UK residents was just under 15 million. This figure rose significantly to reach over 50 million in 1999. Visits to the UK by overseas residents started at around 10 million in 1979, climbing steadily to just under 30 million by the final year.\n\n" +
      "In 1999, France was visited by over 10 million UK residents, followed by Spain at approximately 9 million. The USA and Greece had about 4 million and 3 million visitors respectively. The least popular country visited was Turkey, which had only about 2 million UK residents going there.",
    contentPageUrl: "/writing/task1/mixed-charts",
    source: "Cambridge IELTS Test Books (via ieltsliz.com)",
    band: "Band 9",
  },
];

// ─── Task 2 Prompts (7 real prompts, 7 essay types) ─────────────

export const TASK2_PROMPTS: Task2Prompt[] = [
  {
    id: "opinion-health",
    essayType: "opinion",
    label: "观点型 — 未来健康水平",
    prompt:
      "The average standard of people's health is likely to be lower in the future than it is now.\n\nTo what extent do you agree or disagree?",
    modelAnswer:
      "In recent years, lifestyle habits have changed dramatically due to technological advancements and increasingly busy schedules. I strongly agree with the view that the average standard of health will decline in the future, for several reasons that I will outline below.\n\n" +
      "One of the primary reasons for declining health standards is the growing reliance on fast food and processed meals. As people work longer hours and face greater time pressures, they have less opportunity to prepare nutritious meals at home. Fast food is not only convenient but aggressively marketed, making it the default choice for many. The long-term consequences — rising obesity rates, increased incidence of diabetes and heart disease — are already visible and will only intensify.\n\n" +
      "Another significant factor is the proliferation of screen-based entertainment and sedentary occupations. Children and adults alike spend increasing hours in front of screens — whether for work, gaming, or social media — at the expense of physical activity. This shift is contributing to a range of health problems, from poor posture and eyesight deterioration to more serious conditions linked to inactivity, such as cardiovascular disease.\n\n" +
      "Some argue that advances in fitness technology — smartwatches, fitness apps, and online workout programs — will counteract these trends. However, while such technologies may motivate those already inclined to exercise, they do little for the majority who lack the time or motivation. Evidence suggests that access to fitness technology does not necessarily translate into improved health outcomes for the broader population.\n\n" +
      "In conclusion, while technology brings certain health-related conveniences, the combined effects of poor diet, sedentary behaviour, and insufficient physical activity are likely to drive health standards downward in the coming decades.",
    contentPageUrl: "/writing/task2/opinion",
    source: "IDP IELTS India",
    band: "Band 8",
  },
  {
    id: "discussion-zoos",
    essayType: "discussion",
    label: "讨论型 — 动物园存废",
    prompt:
      "Some people think that zoos are cruel and should be closed down. Others believe that zoos can help protect wild animals.\n\nDiscuss both views and give your opinion.",
    modelAnswer:
      "The role of zoos in modern society has become a contentious issue. While some argue that zoos play a vital role in preserving endangered species, others contend that keeping animals in captivity is fundamentally inhumane. In my view, although zoos have contributed to conservation efforts, the suffering inflicted on animals in substandard facilities means they should not continue in their current form.\n\n" +
      "There is no denying that zoos have achieved notable successes in wildlife conservation. Many zoos run captive breeding programmes that have saved species from the brink of extinction. For instance, the golden lion tamarin, a small monkey native to Brazil, was nearly wiped out by deforestation. Coordinated breeding efforts across several zoos worldwide helped restore its population, with some individuals eventually reintroduced into protected areas of their natural habitat. Without zoos, this species might no longer exist.\n\n" +
      "However, the conservation argument, however valid, does not justify the conditions in which many zoo animals are kept. In numerous facilities around the world, animals are confined to cramped enclosures that bear no resemblance to their natural environments. Large mammals such as lions and elephants are often observed pacing repetitively — a recognised sign of psychological distress. Birds of prey are kept in enclosures too small to allow flight. These conditions cause genuine suffering, both physical and psychological, that cannot be justified by the conservation benefits alone.\n\n" +
      "In conclusion, while zoos have made genuine contributions to species preservation, the physical and emotional harm caused by inadequate living conditions is unacceptable. I believe that zoos should either be required to meet rigorous welfare standards that prioritise animal well-being, or they should not be permitted to operate.",
    contentPageUrl: "/writing/task2/discussion",
    source: "IDP IELTS Vietnam",
    band: "Band 8+",
  },
  {
    id: "adv-disadv-online-shopping",
    essayType: "advantages-disadvantages",
    label: "优劣势型 — 线上购物取代实体店",
    prompt:
      "In many cities, traditional physical retail shops are being replaced by online shopping. What are the advantages and disadvantages of this development?",
    modelAnswer:
      "The shift from physical retail to e-commerce represents one of the defining economic shifts of the past decade. While this transition offers meaningful benefits to consumers and businesses alike, it also carries significant disadvantages that must be weighed carefully.\n\n" +
      "E-commerce offers unparalleled convenience — consumers can compare products, read detailed reviews, and complete purchases within minutes, unconstrained by geography or opening hours. Small businesses gain access to global customer bases. Lower operating overheads — no rent for prime high-street locations, reduced staffing costs — translate into more competitive pricing.\n\n" +
      "Rising town-centre vacancy rates erode community fabric as shops that once served as social hubs close. The workforce effects are felt most acutely by lower-skilled retail, delivery, and warehousing workers, many of whom lack the resources or digital literacy to retrain. Additionally, the environmental costs of individual deliveries and single-use packaging create a growing carbon footprint.\n\n" +
      "These disadvantages do not nullify the gains of e-commerce, but unmanaged digitalisation of retail creates structural inequalities and accelerates urban decline. Targeted tax incentives for local bricks-and-mortar retailers, alongside policies that encourage responsible digital commerce, are essential. While online shopping has transformed consumption for the better, its wider social and environmental costs require deliberate policy intervention.",
    contentPageUrl: "/writing/task2/advantages-disadvantages",
    source: "ieltstrainingcamp.com",
    band: "Band 9",
  },
  {
    id: "problem-solution-brain-drain",
    essayType: "problems-solutions",
    label: "问题解决型 — 人才流失 Brain Drain",
    prompt:
      "An increasing number of professionals, such as doctors and teachers, are leaving their own poorer countries to work in developed countries. What problems does this cause? What can be done to deal with this situation?",
    modelAnswer:
      "More and more professionals from developing or underdeveloped countries are choosing to live and work in richer countries. As a result, poorer countries will struggle to develop but this can be tackled by offering more incentives to stay and better living conditions.\n\n" +
      "The main problem faced by poorer countries due to the brain-drain is that they will struggle to develop and find it difficult to improve their economy as well as living conditions. One of the main ways that a developing country can better themselves is through the skills and dedication of their professionals which is negated when they choose to take their skills to benefit another country. Consequently, less developed countries will not be able to offer their citizens high levels of education or health care, and this in turn will hinder their ability to compete on a global scale.\n\n" +
      "One effective solution is for their government to encourage professionals to stay by offering better work conditions — increasing wages and investing in state-of-the-art equipment and training. Another possible answer is for poorer countries to offer better standards of living, more tolerance and a positive future as a way to entice their professionals back after they have completed their training abroad. However, these solutions are financially demanding which means poorer governments may have to look to developed countries for aid.\n\n" +
      "In conclusion, poorer countries are unable to develop due to the brain-drain which can only be tackled by enticing professionals to remain in their country of origin through better conditions.",
    contentPageUrl: "/writing/task2/problems-solutions",
    source: "IELTS Liz (ieltsliz.com)",
    band: "Band 9",
  },
  {
    id: "two-part-remote-work",
    essayType: "two-part",
    label: "双问题型 — 远程工作趋势",
    prompt:
      "More and more people want to work from home. Why is this happening? Is this a positive or negative trend?",
    modelAnswer:
      "Many people nowadays prefer to work remotely rather than in a traditional office environment. There are several reasons for this, and I believe that the shift towards remote work is more advantageous than harmful.\n\n" +
      "Turning to the causes, one possible explanation is that advances in technology have made remote work much easier and more efficient. High-speed internet and communication tools allow employees to collaborate effectively without being physically present in an office. Additionally, many workers are attracted by the flexibility that working from home offers, as they can manage their time more independently and avoid long commutes. For example, employees who work remotely can save several hours each week that would otherwise be spent travelling. As a result, this trend has become increasingly popular across many industries.\n\n" +
      "When it comes to the effects, working from home does have some drawbacks, although it also brings a number of benefits. On the negative side, it may result in reduced social interaction and weaker communication between colleagues, making some employees feel isolated or less connected to their team. However, remote work can also improve work-life balance and reduce stress levels, as people have more control over their schedules. This often leads to higher job satisfaction and, in some cases, increased productivity. For these reasons, I believe that the overall impact of working from home is positive.\n\n" +
      "In conclusion, the rise in remote work can largely be attributed to technological developments and the desire for greater flexibility. While it may create some challenges, I believe that it is generally a beneficial development for many workers.",
    contentPageUrl: "/writing/task2/two-part",
    source: "British Council",
    band: "Band 9",
  },
  {
    id: "outweigh-ebooks",
    essayType: "outweigh",
    label: "权衡型 — 电子书 vs 纸质书",
    prompt:
      "In recent years, more and more people are choosing to read e-books rather than paper books. Do the advantages outweigh the disadvantages?",
    modelAnswer:
      "An increasing number of people are using e-books as a reading tool, such as a kindle, instead of traditional paper books. I believe there are significant benefits to using e-books over paper books with only a few minor drawbacks.\n\n" +
      "E-books have enormous advantages over the paper book mainly because of the vast number of books that an e-book device can contain. Kindles are able to contain thousands of books which you can categorise and organise on a device that is lighter than a tablet. For people who are travelling or those who want easy access to multiple books, these devices are perfect. Furthermore, e-books can be purchased with the click of a button giving instant access to the book without having to wait for delivery.\n\n" +
      "On the other hand, there is a downside to choosing an e-book over a paper book. The main issue is that it can be hard to find books on specialist subjects in electronic form. Many specialist and old books are only available as a paper book and can only be found in libraries. Another point to consider is that e-books are yet another device which people are glued to and that does have an impact on eye sight and health in general. It has long been known that people spend too much time on their devices and therefore reading a paper book might actually be preferable from time to time.\n\n" +
      "In conclusion, I think e-books have brought numerous gains to people's lives through accessibility and convenience, but there are disadvantages that should not be ignored.",
    contentPageUrl: "/writing/task2/outweigh",
    source: "IELTS Liz (ieltsliz.com)",
    band: "Band 9",
  },
  {
    id: "positive-negative-living-alone",
    essayType: "positive-negative",
    label: "正负面型 — 独居趋势",
    prompt:
      "In some countries, many more people are choosing to live alone nowadays than in the past. Do you think this is a positive or negative development?",
    modelAnswer:
      "In recent years it has become far more normal for people to live alone, particularly in large cities in the developed world. In my opinion, this trend is having both positive and negative consequences in equal measure.\n\n" +
      "The rise in one-person households can be seen as positive for both personal and broader economic reasons. On an individual level, people who choose to live alone may become more independent and self-reliant than those who live with family members. A young adult who lives alone, for example, will need to learn to cook, clean, pay bills and manage his or her budget, all of which are valuable life skills. From an economic perspective, the trend towards living alone will result in greater demand for housing. This is likely to benefit the construction industry, estate agents and a whole host of other companies.\n\n" +
      "However, the personal and economic arguments given above can be considered from the opposite angle. Firstly, rather than the positive feeling of increased independence, people who live alone may experience feelings of loneliness, isolation and worry. They miss out on the emotional support and daily conversation that family or flatmates can provide, and they must bear the weight of all household bills and responsibilities. Secondly, from the financial point of view, a rise in demand for housing is likely to push up property prices and rents. While this may benefit some businesses, the general population, including those who live alone, will be faced with rising living costs.\n\n" +
      "In conclusion, the increase in one-person households will have both beneficial and detrimental effects on individuals and on the economy.",
    contentPageUrl: "/writing/task2/positive-negative",
    source: "Simon (Ex-IELTS Examiner, ielts-simon.com)",
    band: "Band 9",
  },
];

// ─── Helpers ────────────────────────────────────────────────────

export function getRandomPrompt(
  taskType: "task1" | "task2",
): Task1Prompt | Task2Prompt {
  const pool = taskType === "task1" ? TASK1_PROMPTS : TASK2_PROMPTS;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getPromptsByType(
  taskType: "task1" | "task2",
  subType?: string,
): Task1Prompt[] | Task2Prompt[] {
  const pool = taskType === "task1" ? TASK1_PROMPTS : TASK2_PROMPTS;
  if (!subType) return pool;
  if (taskType === "task1") {
    return (pool as Task1Prompt[]).filter((p) => p.chartType === subType);
  }
  return (pool as Task2Prompt[]).filter((p) => p.essayType === subType);
}
