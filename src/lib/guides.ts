import { Headphones } from "@phosphor-icons/react/dist/ssr/Headphones";
import { BookOpen } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { Pencil } from "@phosphor-icons/react/dist/ssr/Pencil";
import { Microphone } from "@phosphor-icons/react/dist/ssr/Microphone";
import { Lightbulb } from "@phosphor-icons/react/dist/ssr/Lightbulb";
import { Warning } from "@phosphor-icons/react/dist/ssr/Warning";
import { Target } from "@phosphor-icons/react/dist/ssr/Target";
import { Globe } from "@phosphor-icons/react/dist/ssr/Globe";
import { Brain } from "@phosphor-icons/react/dist/ssr/Brain";
import { ChatCircleText } from "@phosphor-icons/react/dist/ssr/ChatCircleText";
export const scoringData = [
  {
    skill: "写作 (Writing)",
    dimensions: [
      {
        name: "Task Response (任务回应)",
        description:
          "评估你是否完整回应了题目要求。高分作文需要明确表达立场、充分展开论点，并用具体的例子和解释来支撑。低分作文往往出现偏题、论证不充分或观点重复的问题。",
        bands: [
          { band: 5, text: "回应题目但可能部分偏题；论点有限且重复；例子不充分或不相关" },
          { band: 6, text: "回应题目要求；有相关论点但展开不够充分；例子和解释不够深入" },
          { band: 7, text: "清晰回应全部题目要求；论点展开充分且有逻辑；例子和解释支撑有力" },
          { band: 8, text: "全面回应题目；论点充分展开且有深度；论证逻辑严密，例子精准有效" },
        ],
      },
      {
        name: "Coherence & Cohesion (连贯与衔接)",
        description:
          "评估你的文章结构是否清晰、段落之间是否流畅衔接、论证是否层层递进。高分文章有清晰的段落结构，使用多样化的衔接手段，而不是简单堆砌 'firstly, secondly, finally'。",
        bands: [
          { band: 5, text: "结构有一定组织但可能不够清晰；衔接手段有限或使用不当" },
          { band: 6, text: "有基本的段落结构；衔接手段较为机械但基本有效" },
          { band: 7, text: "段落结构清晰，每个段落有明确的中心句；衔接手段多样且自然" },
          { band: 8, text: "论证层层递进，段落之间过渡流畅；衔接手段精准且不露痕迹" },
        ],
      },
      {
        name: "Lexical Resource (词汇资源)",
        description:
          "评估你的词汇量、用词的准确性和搭配的自然度。高分不是靠堆砌生僻词，而是使用恰当的词汇、自然的搭配和有效的同义替换。",
        bands: [
          { band: 5, text: "词汇量有限；有明显用词错误；同义替换能力不足" },
          { band: 6, text: "词汇量足够应对题目；有一些不自然的用词；能进行基本的同义替换" },
          { band: 7, text: "词汇使用灵活准确；恰当的搭配和习语；有效的同义替换避免重复" },
          { band: 8, text: "词汇丰富且精准；搭配自然，能用不太常见的词汇表达精确含义" },
        ],
      },
      {
        name: "Grammatical Range & Accuracy (语法范围与准确性)",
        description:
          "评估你的语法结构的多样性和准确度。高分作文需要展示简单句和复杂句的灵活运用，且错误很少。频繁的语法错误会直接拉低分数。",
        bands: [
          { band: 5, text: "以简单句为主；复杂句尝试但不准确；语法错误较多影响理解" },
          { band: 6, text: "能使用一些复杂句；语法错误存在但不严重影响理解" },
          { band: 7, text: "能灵活运用多种句式；多数句子无语法错误；复杂句使用得当" },
          { band: 8, text: "句式结构丰富多变；语法错误极少；复杂句使用精准且自然" },
        ],
      },
    ],
  },
  {
    skill: "口语 (Speaking)",
    dimensions: [
      {
        name: "Fluency & Coherence (流利度与连贯性)",
        description:
          "评估你说话的流畅程度和逻辑连贯性。你的回答是否自然流畅、语速是否适中、是否有过多的犹豫和重复。高分回答能持续展开话题，自我纠正自然。",
        bands: [
          { band: 5, text: "能持续说话但常有明显停顿和重复；连接词使用有限" },
          { band: 6, text: "能较流畅地表达但偶有停顿；能使用基本连接词维持连贯" },
          { band: 7, text: "表达流畅，语速自然；能灵活使用多种连接手段；自我纠正很少" },
          { band: 8, text: "表达非常流畅，语速自然；话题展开充分，逻辑清晰，几乎无停顿" },
        ],
      },
      {
        name: "Lexical Resource (词汇资源)",
        description:
          "评估你的词汇使用范围和准确性。你是否能用恰当的词汇表达复杂概念，是否能使用习语和搭配，是否有能力进行释义。",
        bands: [
          { band: 5, text: "词汇量有限；对不熟悉话题表达困难；常用词汇反复使用" },
          { band: 6, text: "词汇量足够讨论大多数话题；能进行基本释义；有一些用词不当" },
          { band: 7, text: "词汇使用灵活；能使用一些习语和惯用搭配；释义能力强" },
          { band: 8, text: "词汇丰富且精准；习语和搭配使用自然；能精确表达细微含义差别" },
        ],
      },
      {
        name: "Grammatical Range & Accuracy (语法范围与准确性)",
        description:
          "评估你口语中的语法复杂度和准确性。高分回答需要展示多种语法结构的灵活使用，且错误不影响交流。",
        bands: [
          { band: 5, text: "以简单句为主；语法错误较多；复杂句尝试常出错" },
          { band: 6, text: "能使用一些复杂句；语法错误存在但不严重影响交流" },
          { band: 7, text: "能灵活运用多种语法结构；多数句子语法正确；复杂结构使用得当" },
          { band: 8, text: "语法结构多样且准确；复杂结构使用自如；错误极少且不影响交流" },
        ],
      },
      {
        name: "Pronunciation (发音)",
        description:
          "评估你的发音清晰度和语音特征。包括单词发音、重音、语调、节奏和连读。口音不是扣分项——只要能清晰传达意思即可。",
        bands: [
          { band: 5, text: "发音基本可理解；但部分发音错误影响清晰度；语调较为单一" },
          { band: 6, text: "发音较清晰；偶尔的发音错误不影响理解；能使用基本语调变化" },
          { band: 7, text: "发音清晰自然；语调变化丰富；重音和节奏使用得当" },
          { band: 8, text: "发音非常清晰，接近母语者的语音特征；语调、重音和节奏自然准确" },
        ],
      },
    ],
  },
  {
    skill: "听力 (Listening)",
    dimensions: [
      {
        name: "评分方式",
        description:
          "听力考试共40道题，答对题数直接转换为1-9分的分数。没有单独的评分维度，但不同Section的题目类型和难度不同。Section 1-2为日常对话场景，Section 3-4为学术场景。",
        bands: [
          { band: 5, text: "约答对16-17题。能听懂日常对话的主要内容，但学术场景理解有限" },
          { band: 6, text: "约答对23-25题。能听懂较复杂的日常对话和基本学术讨论" },
          { band: 7, text: "约答对30-31题。能听懂学术讲座和复杂讨论，把握细节和态度" },
          { band: 8, text: "约答对35-36题。能完全听懂各类场景，准确理解隐含信息和观点" },
        ],
      },
    ],
  },
  {
    skill: "阅读 (Reading)",
    dimensions: [
      {
        name: "评分方式",
        description:
          "阅读考试共40道题，答对题数直接转换为1-9分。学术类（Academic）和培训类（General Training）的换算略有不同。阅读考察略读、扫读、细节理解和推理判断能力。",
        bands: [
          { band: 5, text: "A类约答对15题。能理解基本文章大意，但细节和推理题正确率低" },
          { band: 6, text: "A类约答对23题。能理解较复杂的文章，把握主要观点和部分细节" },
          { band: 7, text: "A类约答对30题。能深入理解复杂文章，准确识别作者态度和隐含含义" },
          { band: 8, text: "A类约答对35题。能完全理解学术文章，精准把握论证结构和细节信息" },
        ],
      },
    ],
  },
];

export const strategies = [
  {
    skill: "听力 (Listening)",
    icon: Headphones,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    sections: [
      {
        title: "考前准备",
        icon: Target,
        tips: [
          "熟悉所有题型：填空、选择、配对、地图/流程图标注等",
          "练习听写数字、日期、人名、地名和拼写 — 这些是Section 1最常见的考点",
          "听英文播客和新闻，习惯不同口音（英音、澳音、美音、新西兰音）",
        ],
      },
      {
        title: "考场策略",
        icon: Lightbulb,
        tips: [
          "利用每个Section开始前的读题时间，圈出关键词并预测答案类型（数字/名词/动词/形容词）",
          "听的过程中注意信号词：but, however, actually, in fact 后通常是正确答案",
          "如果错过一题，立刻放弃并跟上录音节奏 — 不要因为一题错过整个Section",
          "Section 4 的题目通常按原文顺序排列，可按顺序定位",
        ],
      },
      {
        title: "常见陷阱",
        icon: Warning,
        tips: [
          "说话者先提到一个信息，然后自我纠正 — 第二个版本是答案",
          "多个选项中的关键词都出现在录音中，但只有一个完全符合题目要求",
          "拼写错误直接扣分 — 简单词拼错和不认识复杂词丢同样的分",
        ],
      },
    ],
  },
  {
    skill: "阅读 (Reading)",
    icon: BookOpen,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    sections: [
      {
        title: "时间管理",
        icon: Target,
        tips: [
          "每篇文章分配20分钟，严格计时。不要在某一题上停留超过2分钟",
          "用5-8分钟粗略通读文章（略读），了解大意和结构",
          "用12-15分钟做题并精读定位句",
          "留2-3分钟检查拼写和转移答案",
        ],
      },
      {
        title: "题型策略",
        icon: Lightbulb,
        tips: [
          "Heading匹配题：先读所有heading选项，再读段落首尾句，找同义替换",
          "判断题（T/F/NG）：False = 文章中有明确相反信息；Not Given = 文章中没有相关信息",
          "填空/简答题：注意字数限制，答案必须与原文一致（包括单复数），不需要改写",
          "段落信息匹配题：看题目找段落，用关键词定位，注意同义替换",
        ],
      },
      {
        title: "常见陷阱",
        icon: Warning,
        tips: [
          "同义替换是关键 — 正确选项中几乎不会出现和原文完全相同的词语",
          "绝对词汇要警惕：文章说'may', 选项说'must'→ 通常是错的",
          "NG题最容易错：不要因为觉得'合理'就判True，必须有明确的原文依据",
          "段落信息匹配题，一个段落可能对应多个问题（通常题目会标明）",
        ],
      },
    ],
  },
  {
    skill: "写作 (Writing)",
    icon: Pencil,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    sections: [
      {
        title: "Task 1 (图表作文)",
        icon: Target,
        tips: [
          "用3-5分钟审题：确定图表类型、时间范围、关键特征和比较对象",
          "开头段改写题目（不要照抄），概述段总结2-3个最重要的趋势或特征",
          "主体段选择最有代表性的数据进行描述和比较，不要罗列全部数据",
          "使用多样的趋势描述词汇：increase, rise, grow, surge / decrease, fall, drop, decline",
        ],
      },
      {
        title: "Task 2 (议论文)",
        icon: Lightbulb,
        tips: [
          "前5分钟列提纲：确定观点、2-3个分论点、每个分论点的例证",
          "开头段：改写题目 + 明确表述自己的立场",
          "每个主体段遵循PEEL结构：Point (观点) → Explain (解释) → Example (例证) → Link (回应观点)",
          "结尾段总结观点，不要引入新论点",
        ],
      },
      {
        title: "两篇作文时间分配",
        icon: Warning,
        tips: [
          "Task 2 占比更重（2/3），建议先写 — 分配约40分钟",
          "Task 1 占比1/3，分配约20分钟",
          "Task 2 建议250词以上，Task 1 建议150词以上 — 低于字数要求会扣分",
          "留3-5分钟检查语法和拼写错误",
        ],
      },
    ],
  },
  {
    skill: "口语 (Speaking)",
    icon: Microphone,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    sections: [
      {
        title: "Part 1 (日常对话, 4-5分钟)",
        icon: Target,
        tips: [
          "回答2-3句话即可，不需要长篇大论",
          "用自然的语气，不要背诵预制的答案（考官能听出来）",
          "给出具体信息：不要说「I like music」，要说「I enjoy indie folk, especially artists like Bon Iver」",
        ],
      },
      {
        title: "Part 2 (个人陈述, 3-4分钟)",
        icon: Lightbulb,
        tips: [
          "1分钟准备时间：写5-8个关键词，不要写完整句子",
          "按话题卡上的提示点组织内容，确保覆盖所有问题",
          "说到考官打断你为止是正常的 — 说明你展开了足够的内容",
          "结束时用一句总结性的句子自然收尾",
        ],
      },
      {
        title: "Part 3 (深入讨论, 4-5分钟)",
        icon: Warning,
        tips: [
          "展示批判性思维：给出观点 + 解释原因 + 举例说明 + 讨论反方观点",
          "不要害怕说'I'm not sure, but I think…' — 自然的犹豫比编造的答案好",
          "使用抽象的和假设性的语言来展示语言能力：'If the government were to…, it might…'",
          "可以说'The way I see it…', 'From my perspective…' 来自然地引导观点",
        ],
      },
    ],
  },
];

export const bandRequirements = [
  {
    band: "Band 5.0-5.5",
    tagline: "基础运用者",
    description: "能够在熟悉场景中进行基本交流，但表达有限且常有错误。",
    color: "amber" as const,
    skills: [
      { name: "Listening", score: 5.0 },
      { name: "Reading", score: 5.0 },
      { name: "Writing", score: 5.5 },
      { name: "Speaking", score: 5.0 },
    ],
    requirements: [
      {
        area: "词汇",
        icon: Globe,
        detail: "掌握2000-3000常用词汇；能应对日常生活话题；学术词汇量有限",
      },
      {
        area: "语法",
        icon: Pencil,
        detail: "以简单句为主；尝试使用复合句但错误较多；时态使用不稳定",
      },
      {
        area: "逻辑与结构",
        icon: Brain,
        detail: "能表达基本观点但缺乏展开；段落结构不清晰；衔接手段有限",
      },
      {
        area: "表达与交流",
        icon: ChatCircleText,
        detail: "能进行基本日常对话；对不熟悉话题表达困难；流利度受词汇和语法限制",
      },
    ],
    focus: "重点提升基础词汇量，练习基本句型的准确使用，建立段落写作的基本概念。",
  },
  {
    band: "Band 6.0-6.5",
    tagline: "合格运用者",
    description: "能够有效使用英语进行交流，虽然在某些复杂场景中存在不准确和不恰当的用法。",
    color: "blue" as const,
    skills: [
      { name: "Listening", score: 6.0 },
      { name: "Reading", score: 6.0 },
      { name: "Writing", score: 6.0 },
      { name: "Speaking", score: 6.0 },
    ],
    requirements: [
      {
        area: "词汇",
        icon: Globe,
        detail: "掌握4000-5000词汇；能讨论大多数常见话题；有一定的同义替换能力",
      },
      {
        area: "语法",
        icon: Pencil,
        detail: "能正确使用多种基本句型；尝试使用复杂句但偶有错误；时态使用基本正确",
      },
      {
        area: "逻辑与结构",
        icon: Brain,
        detail: "能组织基本清晰的段落结构；使用基础衔接词（firstly, however, for example）；论证展开不够深入",
      },
      {
        area: "表达与交流",
        icon: ChatCircleText,
        detail: "能较流畅地讨论熟悉话题；对不熟悉话题能进行基本交流但表达不够精准；能进行基本释义",
      },
    ],
    focus: "提升复杂句使用准确率，丰富衔接手段，加强观点展开和例证能力。",
  },
  {
    band: "Band 7.0-7.5",
    tagline: "良好运用者",
    description: "能够流利、准确、灵活地使用英语，理解复杂语境并有逻辑地展开论证。",
    color: "green" as const,
    skills: [
      { name: "Listening", score: 7.0 },
      { name: "Reading", score: 7.0 },
      { name: "Writing", score: 7.0 },
      { name: "Speaking", score: 7.0 },
    ],
    requirements: [
      {
        area: "词汇",
        icon: Globe,
        detail: "掌握6000-8000词汇；能使用不太常见的词汇和习语；搭配使用自然；同义替换灵活",
      },
      {
        area: "语法",
        icon: Pencil,
        detail: "能灵活使用多种复杂句式；语法错误较少且不影响交流；能根据语境选择合适的语法结构",
      },
      {
        area: "逻辑与结构",
        icon: Brain,
        detail: "段落结构清晰，每段有明确的中心句；衔接手段多样且自然；论证逻辑严密，例证精准有效",
      },
      {
        area: "表达与交流",
        icon: ChatCircleText,
        detail: "能流畅深入地讨论各类话题；能精准表达细微含义和抽象概念；语速自然，几乎没有不自然的停顿",
      },
    ],
    focus: "提升用词精准度和搭配自然度，练习复杂论证结构，减少高频语法微错误。",
  },
  {
    band: "Band 8.0+",
    tagline: "非常良好/专家运用者",
    description: "能够自如、精准地使用英语，几乎在所有场景中都能进行有效且有深度的交流。",
    color: "blue" as const,
    skills: [
      { name: "Listening", score: 8.0 },
      { name: "Reading", score: 8.0 },
      { name: "Writing", score: 8.0 },
      { name: "Speaking", score: 8.0 },
    ],
    requirements: [
      {
        area: "词汇",
        icon: Globe,
        detail: "掌握8000+词汇；能精准使用学术和抽象词汇；搭配和习语使用自如；几乎无限的释义能力",
      },
      {
        area: "语法",
        icon: Pencil,
        detail: "语法使用精准，错误极少；能根据需要灵活选用各种句式结构；复杂语法使用恰到好处",
      },
      {
        area: "逻辑与结构",
        icon: Brain,
        detail: "论证层层递进，段落之间过渡流畅；衔接手段精准且不露痕迹；能处理复杂的多层论证",
      },
      {
        area: "表达与交流",
        icon: ChatCircleText,
        detail: "表达流畅自然，接近母语水平；能精准传达细微的语义差别和隐含含义；在各种话题上都能自如展开深入讨论",
      },
    ],
    focus: "减少所有类型的微错误，提升论述的深度和精确度，在考试环境下保持稳定输出。",
  },
];

