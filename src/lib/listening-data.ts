// ============================================
// MOCK DATA — IELTS Listening Practice
// Original questions created for this platform.
// Audio references are to public resources.
// ============================================

export type QuestionType = "fill-blank" | "choice" | "multiple-choice" | "map" | "matching";

export interface ListeningQuestion {
  id: string;
  number: number;
  type: QuestionType;
  text: string;
  options?: string[];          // for choice / multiple-choice
  correctAnswer: string | string[];
  explanation: string;          // why this answer is correct
  skillTip?: string;            // answering strategy tip
}

export interface ListeningPractice {
  id: string;
  title: string;
  type: QuestionType;
  typeLabel: string;
  difficulty: "easy" | "medium" | "hard";
  estimatedTime: string;
  audioSrc: string;             // path to audio file in /public/audio/
  audioDescription: string;     // describes what's in the audio
  audioReference?: string;      // public YouTube / resource URL
  instructions: string;
  questions: ListeningQuestion[];
}

// ============================================
// Practice Sets — Original Content
// ============================================

export const listeningPractices: ListeningPractice[] = [
  // ==========================================
  // FILL IN THE BLANKS (填空题)
  // ==========================================
  {
    id: "fill-blanks-1",
    title: "图书馆会员注册",
    type: "fill-blank",
    typeLabel: "填空题",
    difficulty: "easy",
    estimatedTime: "约8分钟",
    audioSrc: "/audio/fill-blanks-1.mp3",
    audioDescription:
      "一段关于购买大学教科书的对话。男士和女士讨论了新旧教材的价格差异、在哪里购买以及如何节省开支。对话包含价格数字、书名和购买建议等关键信息。来源：ESL Lab 'College Textbooks'。",
    audioReference: "https://www.esl-lab.com/intermediate/college-textbooks/",
    instructions:
      "听对话，在空白处填写不超过2个单词和/或一个数字的答案。注意人名、地名和数字的拼写。",
    questions: [
      {
        id: "fb1-q1",
        number: 1,
        type: "fill-blank",
        text: "学生的姓氏拼写为：________",
        correctAnswer: "Thompson",
        explanation: "注意听对话中学生被问到 'How do you spell your surname?' 时的回答。T-H-O-M-P-S-O-N。",
        skillTip: "Section 1 几乎总会考人名或地名的拼写。听到字母时要立刻写下，不要等听完再回忆。",
      },
      {
        id: "fb1-q2",
        number: 2,
        type: "fill-blank",
        text: "学生住在：________ Road",
        correctAnswer: "14 Hill",
        explanation: "地址包含数字和街道名。对话中说的是 '14 Hill Road'。注意数字与街道名的组合。",
        skillTip: "地址题通常包含数字+街道名。注意听数字后面的名词，两者一起才是完整答案。",
      },
      {
        id: "fb1-q3",
        number: 3,
        type: "fill-blank",
        text: "电话号码：________",
        correctAnswer: "07986 554321",
        explanation: "对话中学生报出自己的手机号码。注意听数字串，英语中相同数字可能说 'double'（如 55）。",
        skillTip: "电话号码中的重复数字通常用 'double' 表示（如 55 → double five）。",
      },
      {
        id: "fb1-q4",
        number: 4,
        type: "fill-blank",
        text: "每次最多可借 ________ 本书",
        correctAnswer: "12",
        explanation: "图书管理员说 'You can borrow up to 12 books at a time.' 注意听数字限制。",
        skillTip: "限制性数字（最多/至少/不超过）后面直接跟的数字往往是答案。",
      },
      {
        id: "fb1-q5",
        number: 5,
        type: "fill-blank",
        text: "借阅期限为 ________ 周",
        correctAnswer: "3",
        explanation: "对话中说明正常借阅期限为三周。可能先提到 'two weeks' 然后纠正为 'three weeks'。",
        skillTip: "注意自我纠正！说话者先说了一个数字然后改正，第二个版本才是正确答案。",
      },
    ],
  },
  {
    id: "fill-blanks-2",
    title: "大学课程介绍",
    type: "fill-blank",
    typeLabel: "填空题",
    difficulty: "medium",
    estimatedTime: "约10分钟",
    audioSrc: "/audio/fill-blanks-2.mp3",
    audioDescription:
      "一段关于大学专业选择的对话。讨论了不同专业的就业前景、课程难度以及如何根据兴趣和能力选择适合的专业方向。语速中等，包含学术相关词汇。来源：ESL Lab 'College Majors'。",
    audioReference: "https://www.esl-lab.com/intermediate/college-majors/",
    instructions:
      "听课程介绍讲座，在空白处填写不超过2个单词的答案。注意课程名称、地点和数字信息。",
    questions: [
      {
        id: "fb2-q1",
        number: 1,
        type: "fill-blank",
        text: "该专业第一学年共需修满 ________ 个学分",
        correctAnswer: "60",
        explanation: "讲师在开头提到 'You need to complete 60 credits in your first year.'",
        skillTip: "学术场景中，数字类信息（学分、百分比、年份）往往是考察重点。",
      },
      {
        id: "fb2-q2",
        number: 2,
        type: "fill-blank",
        text: "必修课 'Introduction to Ecology' 的上课地点在 ________ Building",
        correctAnswer: "Science",
        explanation: "讲师说明该课程在 Science Building 的 Lecture Theatre 3 上课。",
        skillTip: "建筑物名称要听大写首字母。常见的有 Science Building, Arts Centre, Student Union 等。",
      },
      {
        id: "fb2-q3",
        number: 3,
        type: "fill-blank",
        text: "Field Trip 的时间安排在每年的 ________",
        correctAnswer: "March",
        explanation: "讲师提到实地考察安排在每年三月，具体日期会提前通知。",
        skillTip: "月份、星期、季节等时间信息在 Section 3-4 中经常以填空题形式出现。",
      },
      {
        id: "fb2-q4",
        number: 4,
        type: "fill-blank",
        text: "课程的考核方式为：平时作业占40%，________ 占60%",
        correctAnswer: "final exam",
        explanation: "讲师说明了成绩构成比例。注意听百分比分配和考核类型的对应关系。",
        skillTip: "注意比重的分配——如果题目中给出了一部分（40%），要仔细听另一部分（60%）是什么。",
      },
    ],
  },

  // ==========================================
  // CHOICE (选择题)
  // ==========================================
  {
    id: "choice-1",
    title: "校园服务咨询",
    type: "choice",
    typeLabel: "选择题",
    difficulty: "easy",
    estimatedTime: "约8分钟",
    audioSrc: "/audio/choice-1.mp3",
    audioDescription:
      "一段关于学生贷款的对话。男士和女士讨论学生如何为大学费用融资，包括贷款来源、费用覆盖范围以及申请时需注意的问题。来源：ESL Lab 'Student Loans'。",
    audioReference: "https://www.esl-lab.com/intermediate/student-loans/",
    instructions: "听对话，每题选择唯一正确的选项（A、B 或 C）。",
    questions: [
      {
        id: "ch1-q1",
        number: 1,
        type: "choice",
        text: "学校推荐的健康保险方案有什么特点？",
        options: ["A. 价格最低但覆盖范围有限", "B. 费用适中且包含牙科服务", "C. 最贵但覆盖范围最广"],
        correctAnswer: "B. 费用适中且包含牙科服务",
        explanation: "工作人员说 'The mid-range plan is the most popular — it includes dental and costs about £25 per month.'",
        skillTip: "三个选项都可能在对话中提到，只有一个是「推荐」的。注意说话者的评价性语言。",
      },
      {
        id: "ch1-q2",
        number: 2,
        type: "choice",
        text: "关于银行开户，学生被告知需要携带什么？",
        options: ["A. 护照和学校录取通知书", "B. 护照和住址证明", "C. 学校录取通知书和住址证明"],
        correctAnswer: "B. 护照和住址证明",
        explanation: "工作人员明确说 'You'll need your passport and proof of address, like a utility bill or your tenancy agreement.' 学校录取通知书没有被提及。",
        skillTip: "排除法是处理选择题的有效方法。选项中的内容如果在对话中完全没有提到，可以直接排除。",
      },
      {
        id: "ch1-q3",
        number: 3,
        type: "choice",
        text: "学生最终选择了哪种交通卡？",
        options: ["A. 月卡 (Monthly pass)", "B. 周卡 (Weekly pass)", "C. 按次付费卡 (Pay-as-you-go)"],
        correctAnswer: "C. 按次付费卡 (Pay-as-you-go)",
        explanation: "学生说自己不确定会出行多少次，所以工作人员建议 'In that case, pay-as-you-go might be more flexible for you.' 学生最终同意。",
        skillTip: "对话结尾的结论才是最终选择。中间可能讨论了多个选项，但注意听 'I'll go with...' 或 'I think I'll take...' 等表态。",
      },
    ],
  },
  {
    id: "choice-2",
    title: "学术研讨会讨论",
    type: "choice",
    typeLabel: "选择题",
    difficulty: "medium",
    estimatedTime: "约10分钟",
    audioSrc: "/audio/choice-2.mp3",
    audioDescription:
      "一段关于巴士旅行的对话。两人在巴士上相遇并交谈，讨论各自的目的地和旅行经历。对话包含目的地、时间和行程安排等信息。来源：ESL Lab 'Bus Trip'。",
    audioReference: "https://www.esl-lab.com/intermediate/bus-trip/",
    instructions: "听学术讨论，每题选择唯一正确的选项。",
    questions: [
      {
        id: "ch2-q1",
        number: 1,
        type: "choice",
        text: "女生在研究中遇到的主要问题是什么？",
        options: ["A. 无法获得足够的数据样本", "B. 实验设备出现了技术故障", "C. 数据分析方法过于复杂"],
        correctAnswer: "A. 无法获得足够的数据样本",
        explanation: "女生说 'I've only managed to get data from three monitoring stations so far. The other two haven't responded to my requests.'",
        skillTip: "学术对话中，注意 'problem', 'issue', 'difficulty', 'challenge' 等信号词附近的内容。",
      },
    ],
  },

  // ==========================================
  // MULTIPLE CHOICE (多选题)
  // ==========================================
  {
    id: "multiple-choice-1",
    title: "旅行计划讨论",
    type: "multiple-choice",
    typeLabel: "多选题",
    difficulty: "medium",
    estimatedTime: "约10分钟",
    audioSrc: "/audio/multiple-choice-1.mp3",
    audioDescription:
      "一段关于假期计划的对话。两人讨论国际旅行的准备工作，包括了解当地文化习俗、学习语言以及旅行中的注意事项。来源：ESL Lab 'Vacation Plans'。",
    audioReference: "https://www.esl-lab.com/intermediate/vacation-plans/",
    instructions: "听对话，选择所有正确的选项（每题选2个）。有的题目可能有3个正确答案。",
    questions: [
      {
        id: "mc1-q1",
        number: 1,
        type: "multiple-choice",
        text: "他们最终决定带哪些物品？（选2个）",
        options: ["A. 帐篷", "B. 睡袋", "C. 炊具", "D. 急救包", "E. 地图"],
        correctAnswer: ["B. 睡袋", "D. 急救包"],
        explanation: "一人说 'We don't need a tent — the cabin has beds. But bring your sleeping bag just in case.' 另一人补充 'And someone should bring a first aid kit.' 帐篷不需要（有木屋），炊具和地图没有被最终确认。",
        skillTip: "多选题中，干扰项往往在对话中被提及但被否定。注意 'we don't need', 'maybe not', 'let's skip' 等否定性表达。",
      },
      {
        id: "mc1-q2",
        number: 2,
        type: "multiple-choice",
        text: "他们计划在旅途中进行哪些活动？（选2个）",
        options: ["A. 徒步", "B. 钓鱼", "C. 划船", "D. 观鸟", "E. 游泳"],
        correctAnswer: ["A. 徒步", "C. 划船"],
        explanation: "讨论中确认了 'There's a great hiking trail near the lake' 和 'We can rent kayaks on Saturday morning.' 钓鱼被提到但一人说自己没有渔具，游泳因水温太低被否决。",
        skillTip: "被提及但随后因故排除的选项是典型干扰项。注意转折词 'but', 'however' 后面的内容。",
      },
    ],
  },

  // ==========================================
  // MAP (地图题)
  // ==========================================
  {
    id: "map-1",
    title: "校园布局描述",
    type: "map",
    typeLabel: "地图题",
    difficulty: "medium",
    estimatedTime: "约8分钟",
    audioSrc: "/audio/map-1.mp3",
    audioDescription:
      "一段关于租车的对话。两位男士讨论租车的注意事项，包括价格比较、隐藏费用、保险选项以及不同公司的服务差异。对话包含数字、价格和比较信息。来源：ESL Lab 'Car Rental'。",
    audioReference: "https://www.esl-lab.com/intermediate/car-rental/",
    instructions:
      "听校园介绍，根据描述确定各个建筑在地图上的位置。参考方位词：north/south/east/west, opposite, next to, between, behind, in front of, on the corner of。",
    questions: [
      {
        id: "map1-q1",
        number: 1,
        type: "map",
        text: "图书馆 (Library) 位于校园的哪个位置？",
        options: ["A. 正门入口左侧", "B. 正门入口右侧", "C. 校园中心", "D. 校园最北端"],
        correctAnswer: "C. 校园中心",
        explanation: "导游说 'As you can see, the library is right in the centre of campus — everything else is built around it.' 'in the centre' 直接对应 '校园中心'。",
        skillTip: "地图题先找到起始点（通常是 entrance / main gate），然后根据方位描述追踪路径。",
      },
      {
        id: "map1-q2",
        number: 2,
        type: "map",
        text: "体育馆 (Sports Centre) 与什么建筑相邻？",
        options: ["A. 图书馆", "B. 学生宿舍", "C. 科学楼", "D. 食堂"],
        correctAnswer: "B. 学生宿舍",
        explanation: "导游说 'The sports centre is just behind the student accommodation block.' 'behind' 说明体育馆在学生宿舍后面，两者相邻。",
        skillTip: "方位词关键：opposite = 对面, next to = 旁边, behind = 后面, between A and B = 在A和B之间。",
      },
      {
        id: "map1-q3",
        number: 3,
        type: "map",
        text: "从正门到食堂 (Cafeteria) 应该怎么走？",
        options: ["A. 直走经过图书馆后左转", "B. 右转经过体育馆后直走", "C. 左转经过学生中心后右转", "D. 直走经过学生中心后右转"],
        correctAnswer: "D. 直走经过学生中心后右转",
        explanation: "导游说 'Walk straight ahead past the Student Centre, then turn right — you'll see the cafeteria on your left.' 路径为：直走 → 经过学生中心 → 右转 → 食堂在左侧。",
        skillTip: "地图题中的路径描述要按顺序追踪每一步：起点 → 方向1 → 地标1 → 方向2 → 终点。",
      },
    ],
  },

  // ==========================================
  // MATCHING (配对题)
  // ==========================================
  {
    id: "matching-1",
    title: "课程评价匹配",
    type: "matching",
    typeLabel: "配对题",
    difficulty: "hard",
    estimatedTime: "约12分钟",
    audioSrc: "/audio/matching-1.mp3",
    audioDescription:
      "一段关于纽约旅行的独白。说话者分享了他去纽约旅行的经历和建议，包括景点推荐、交通方式、预算安排以及旅行中的注意事项。来源：ESL Lab 'New York Travel'。",
    audioReference: "https://www.esl-lab.com/intermediate/new-york-travel/",
    instructions:
      "听学生讨论，将左侧的课程名称与右侧的评价进行配对。注意每个选项只能使用一次。",
    questions: [
      {
        id: "match1-q1",
        number: 1,
        type: "matching",
        text: "请将以下课程与学生的评价进行配对：\n\n课程：\n1. Introduction to Psychology\n2. Statistics 101\n3. Modern History\n4. Creative Writing\n\n评价选项：\nA. 教学内容很有趣但考试难度过高\nB. 教授讲课精彩但作业量过大\nC. 课程内容简单但教授讲得无聊\nD. 作业量适中但考试题目偏难\nE. 教授很负责任但课程内容偏理论",
        correctAnswer: ["1-C", "2-E", "3-B", "4-A"],
        explanation:
          "Psychology: 学生说内容很基础 ('pretty basic stuff'), 但教授读PPT ('just reads from slides') → C。\n" +
          "Statistics: 教授很耐心 ('super patient and helpful'), 但内容太理论 ('too theoretical') → E。\n" +
          "History: 教授讲得很生动 ('makes history come alive'), 但每周要读200页 ('200 pages per week') → B。\n" +
          "Creative Writing: workshop很有趣, 但期末考要求写3000字论文 ('3000-word essay in 2 hours') → A。",
        skillTip: "配对题的关键是听同义替换。原文不会直接说 '考试难度过高'，而会说 'the exam was impossible to finish in the time given'。",
      },
    ],
  },
];

// ============================================
// Type Category Definitions
// ============================================

export const listeningCategories = [
  {
    type: "fill-blank" as QuestionType,
    label: "填空题",
    icon: "pencil",
    description:
      "在听力材料的信息空缺处填写正确的单词或数字。重点考察人名、地名、日期、电话号码和关键名词的听写能力。常见于 Section 1 和 Section 4。",
    count: 2,
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    type: "choice" as QuestionType,
    label: "选择题",
    icon: "check-square",
    description:
      "从三个或四个选项中选出唯一正确的答案。重点考察对细节信息的准确理解和干扰项的识别能力。在四个 Section 中均有出现。",
    count: 2,
    color: "bg-amber-500",
    bgColor: "bg-amber-50",
    textColor: "text-amber-600",
  },
  {
    type: "multiple-choice" as QuestionType,
    label: "多选题",
    icon: "squares-four",
    description:
      "从多个选项中选出2-3个正确答案。考察同时追踪多条信息和识别并列关系的能力。错选或漏选都会扣分。",
    count: 1,
    color: "bg-purple-500",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
  },
  {
    type: "map" as QuestionType,
    label: "地图题",
    icon: "map-pin",
    description:
      "根据听力描述在平面图上定位建筑、设施或路线。重点考察方位词（opposite, next to, behind, between）和空间逻辑的理解。常见于 Section 2。",
    count: 1,
    color: "bg-green-500",
    bgColor: "bg-green-50",
    textColor: "text-green-600",
  },
  {
    type: "matching" as QuestionType,
    label: "配对题",
    icon: "arrows-left-right",
    description:
      "将两列信息根据听力内容进行配对。考察同义替换识别能力和对多个信息来源的同步追踪能力。常见于 Section 2 和 Section 3。",
    count: 1,
    color: "bg-rose-500",
    bgColor: "bg-rose-50",
    textColor: "text-rose-600",
  },
];
