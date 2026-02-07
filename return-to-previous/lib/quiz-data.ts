export interface Option {
  label: string
  text: string
  dimension: "A" | "B" | "C"
  value: "E" | "I" | "T" | "F" | "B" | "G"
}

export interface Question {
  id: number
  text: string
  options: Option[]
}

export const questions: Question[] = [
  // Dimension A: Energy - 外向(E) vs 内敛(I)
  {
    id: 1,
    text: "周末到了，你最理想的度过方式是？",
    options: [
      { label: "A", text: "约上朋友一起聚餐、逛街或参加派对", dimension: "A", value: "E" },
      { label: "B", text: "窝在家里看书、追剧或做自己喜欢的事", dimension: "A", value: "I" },
    ],
  },
  {
    id: 2,
    text: "在一个陌生的社交场合，你通常会？",
    options: [
      { label: "A", text: "主动和别人打招呼，很快融入人群", dimension: "A", value: "E" },
      { label: "B", text: "安静地观察，等待别人来搭话", dimension: "A", value: "I" },
    ],
  },
  {
    id: 3,
    text: "工作时你更喜欢？",
    options: [
      { label: "A", text: "和团队一起头脑风暴，热闹地讨论", dimension: "A", value: "E" },
      { label: "B", text: "一个人安静思考，独立完成任务", dimension: "A", value: "I" },
    ],
  },
  {
    id: 4,
    text: "忙碌了一整天，你会选择什么方式恢复精力？",
    options: [
      { label: "A", text: "找朋友聊天、出去走走，和人互动让我充电", dimension: "A", value: "E" },
      { label: "B", text: "回到自己的小天地，安静独处让我恢复能量", dimension: "A", value: "I" },
    ],
  },
  // Dimension B: Decision - 理性(T) vs 感性(F)
  {
    id: 5,
    text: "朋友向你倾诉烦恼时，你第一反应是？",
    options: [
      { label: "A", text: "帮ta分析问题出在哪里，给出解决方案", dimension: "B", value: "T" },
      { label: "B", text: "先安慰ta的情绪，陪ta一起感受", dimension: "B", value: "F" },
    ],
  },
  {
    id: 6,
    text: "做一个重要决定时，你更依赖？",
    options: [
      { label: "A", text: "列出利弊清单，用数据和逻辑来判断", dimension: "B", value: "T" },
      { label: "B", text: "跟随内心的感觉，相信直觉的引导", dimension: "B", value: "F" },
    ],
  },
  {
    id: 7,
    text: "看完一部电影后，你更容易记住的是？",
    options: [
      { label: "A", text: "剧情的逻辑线索、伏笔和反转设计", dimension: "B", value: "T" },
      { label: "B", text: "某个场景带给你的感动或震撼的情绪", dimension: "B", value: "F" },
    ],
  },
  {
    id: 8,
    text: "当你和别人意见不同时，你会？",
    options: [
      { label: "A", text: "摆事实讲道理，用逻辑说服对方", dimension: "B", value: "T" },
      { label: "B", text: "考虑对方的感受，寻找双方都能接受的方式", dimension: "B", value: "F" },
    ],
  },
  // Dimension C: Style - 冒险(B) vs 稳重(G)
  {
    id: 9,
    text: "如果获得一笔意外之财，你会？",
    options: [
      { label: "A", text: "用来体验新事物：旅行、学新技能、投资", dimension: "C", value: "B" },
      { label: "B", text: "存起来或用在稳妥的地方，以备不时之需", dimension: "C", value: "G" },
    ],
  },
  {
    id: 10,
    text: "面对一个从未尝试过的挑战，你会？",
    options: [
      { label: "A", text: "兴奋地跃跃欲试，觉得很刺激", dimension: "C", value: "B" },
      { label: "B", text: "先做足准备和调研，确保万无一失再行动", dimension: "C", value: "G" },
    ],
  },
  {
    id: 11,
    text: "选择旅行目的地时，你偏好？",
    options: [
      { label: "A", text: "探索没去过的陌生城市或荒野", dimension: "C", value: "B" },
      { label: "B", text: "回到自己喜欢的地方，享受熟悉的舒适感", dimension: "C", value: "G" },
    ],
  },
  {
    id: 12,
    text: "对于生活中的变化，你的态度是？",
    options: [
      { label: "A", text: "变化让生活充满惊喜，我喜欢不确定性", dimension: "C", value: "B" },
      { label: "B", text: "稳定让我安心，我更享受有规律的日子", dimension: "C", value: "G" },
    ],
  },
]

export interface AnimalResult {
  id: string
  name: string
  emoji: string
  image: string
  tagline: string
  personality: string
  traits: string[]
  careers: string[]
  careerDescription: string
  partnerId: string
  partnerName: string
  partnerImage: string
  partnerDescription: string
  color: string
  bgGradientFrom: string
  bgGradientTo: string
}

export const animalResults: Record<string, AnimalResult> = {
  ETB: {
    id: "ETB",
    name: "狐狸",
    emoji: "",
    image: "/animals/fox.jpg",
    tagline: "机智灵活的策略大师",
    personality:
      "你就像一只聪明的狐狸，天生具有出色的社交能力和敏锐的洞察力。你善于在复杂环境中找到最佳路径，能够快速适应变化并化挑战为机遇。你的魅力在于既能保持理性思考，又懂得在社交中游刃有余。你喜欢掌控局面，同时也乐于冒险尝试新事物。",
    traits: ["机智灵敏", "社交高手", "善于谋略", "勇于冒险"],
    careers: ["创业者", "市场总监", "律师", "外交官"],
    careerDescription: "你适合需要策略思维和人际沟通的高挑战性工作，在商业和领导岗位上能大放异彩。",
    partnerId: "IFG",
    partnerName: "小鹿",
    partnerImage: "/animals/deer.jpg",
    partnerDescription: "温柔细腻的小鹿能给你带来内心的平静，而你的果敢和热情则能为小鹿提供安全感和勇气。",
    color: "hsl(25, 75%, 50%)",
    bgGradientFrom: "hsl(30, 80%, 95%)",
    bgGradientTo: "hsl(25, 70%, 90%)",
  },
  ETG: {
    id: "ETG",
    name: "海豚",
    emoji: "",
    image: "/animals/dolphin.jpg",
    tagline: "聪慧温和的智者",
    personality:
      "你像一只睿智的海豚，拥有卓越的智慧和亲和力。你善于团队协作，在群体中既是可靠的伙伴也是理性的声音。你不急于冒险，而是用智慧和稳重赢得他人的信任。你的幽默感和乐观精神让你成为朋友圈中不可或缺的存在。",
    traits: ["聪慧机敏", "团队意识强", "稳重可靠", "乐观幽默"],
    careers: ["产品经理", "心理咨询师", "数据分析师", "大学教授"],
    careerDescription: "你适合需要兼顾团队合作和理性分析的职业，在科技和教育领域尤其能发挥优势。",
    partnerId: "IFB",
    partnerName: "天鹅",
    partnerImage: "/animals/swan.jpg",
    partnerDescription: "天鹅的浪漫与感性能让你的生活更加丰富多彩，而你的稳重和智慧则能成为天鹅最坚实的依靠。",
    color: "hsl(195, 65%, 48%)",
    bgGradientFrom: "hsl(195, 50%, 95%)",
    bgGradientTo: "hsl(200, 45%, 90%)",
  },
  EFB: {
    id: "EFB",
    name: "孔雀",
    emoji: "",
    image: "/animals/peacock.jpg",
    tagline: "光彩照人的舞台之星",
    personality:
      "你像一只璀璨的孔雀，天生自带光芒，喜欢成为焦点。你有着丰富的情感和强烈的表达欲，善于用独特的方式展现自己。你热爱探索和冒险，对生活充满热情。你的创造力和感染力让你走到哪里都能点亮周围的人。",
    traits: ["魅力四射", "富有创造力", "热情洋溢", "敢于表现"],
    careers: ["演员/主持人", "设计师", "品牌策划", "自媒体创作者"],
    careerDescription: "你适合需要创造力和表现力的职业，在艺术、娱乐和创意行业中能如鱼得水。",
    partnerId: "ITG",
    partnerName: "猫咪",
    partnerImage: "/animals/cat.jpg",
    partnerDescription: "优雅冷静的猫咪能给你带来沉稳的力量，而你的热情和活力则能打开猫咪内心深处的柔软世界。",
    color: "hsl(260, 55%, 50%)",
    bgGradientFrom: "hsl(260, 40%, 95%)",
    bgGradientTo: "hsl(265, 35%, 90%)",
  },
  EFG: {
    id: "EFG",
    name: "金毛犬",
    emoji: "",
    image: "/animals/golden-retriever.jpg",
    tagline: "温暖可靠的阳光使者",
    personality:
      "你像一只忠诚的金毛犬，温暖、善良、让人感到安心。你天生就是「暖阳型」人格，总能给周围的人带来快乐和力量。你重视感情和人际关系，善于照顾他人的情绪。你的可靠和忠诚让你成为朋友和家人心中最值得信赖的存在。",
    traits: ["温暖善良", "忠诚可靠", "善解人意", "乐于奉献"],
    careers: ["教师", "护士/医生", "社工", "人力资源"],
    careerDescription: "你适合需要关怀他人和团队协作的职业，在教育、医疗和公益领域能找到使命感。",
    partnerId: "ITB",
    partnerName: "雪豹",
    partnerImage: "/animals/snow-leopard.jpg",
    partnerDescription: "独立强大的雪豹能给你带来全新的视角和冒险精神，而你的温暖和包容则能融化雪豹冷峻外表下的心。",
    color: "hsl(35, 75%, 52%)",
    bgGradientFrom: "hsl(38, 70%, 95%)",
    bgGradientTo: "hsl(35, 65%, 90%)",
  },
  ITB: {
    id: "ITB",
    name: "雪豹",
    emoji: "",
    image: "/animals/snow-leopard.jpg",
    tagline: "高冷神秘的王者",
    personality:
      "你像一只高山上的雪豹，独立、强大、充满神秘感。你习惯独来独往，拥有超强的专注力和执行力。你不轻易表露感情，但一旦认定目标就会全力以赴。你的冷静和理性让你在关键时刻总能做出最正确的判断。",
    traits: ["独立强大", "冷静果断", "专注执着", "勇于挑战"],
    careers: ["CEO/高管", "科学家", "建筑师", "投资人"],
    careerDescription: "你适合需要独立决策和战略眼光的高端职位，在科技、金融和管理领域能登顶成功。",
    partnerId: "EFG",
    partnerName: "金毛犬",
    partnerImage: "/animals/golden-retriever.jpg",
    partnerDescription: "温暖开朗的金毛犬能为你的世界注入温度和色彩，而你的坚定和力量则是金毛犬最安心的港湾。",
    color: "hsl(210, 30%, 55%)",
    bgGradientFrom: "hsl(210, 25%, 95%)",
    bgGradientTo: "hsl(215, 20%, 90%)",
  },
  ITG: {
    id: "ITG",
    name: "猫咪",
    emoji: "",
    image: "/animals/cat.jpg",
    tagline: "优雅从容的独行侠",
    personality:
      "你像一只优雅的猫咪，独立、聪慧、有着自己的节奏。你不喜欢被束缚，享受按自己方式生活的自由。你观察力敏锐，能洞察别人注意不到的细节。虽然外表冷静从容，但你的内心世界丰富而深邃。",
    traits: ["独立优雅", "观察敏锐", "冷静从容", "品味不凡"],
    careers: ["程序员", "研究员", "编辑", "财务分析师"],
    careerDescription: "你适合需要独立思考和精细分析的工作，在技术、研究和文化领域能展现独特价值。",
    partnerId: "EFB",
    partnerName: "孔雀",
    partnerImage: "/animals/peacock.jpg",
    partnerDescription: "热情奔放的孔雀能为你的生活带来意想不到的精彩，而你的冷静和智慧则是孔雀最欣赏的品质。",
    color: "hsl(220, 35%, 48%)",
    bgGradientFrom: "hsl(220, 25%, 95%)",
    bgGradientTo: "hsl(225, 20%, 90%)",
  },
  IFB: {
    id: "IFB",
    name: "天鹅",
    emoji: "",
    image: "/animals/swan.jpg",
    tagline: "浪漫优雅的追梦人",
    personality:
      "你像一只优雅的天鹅，外表从容内心丰富。你拥有深沉的情感和独特的审美，对美好事物有着天然的感知力。你不满足于平淡，内心渴望探索更广阔的天地。你的浪漫气质和冒险精神让你的人生注定不平凡。",
    traits: ["浪漫优雅", "感知力强", "内心丰富", "追求理想"],
    careers: ["艺术家", "作家", "旅行摄影师", "心理治疗师"],
    careerDescription: "你适合需要深度思考和艺术感知的职业，在文化、艺术和心灵成长领域能找到真正的归属。",
    partnerId: "ETG",
    partnerName: "海豚",
    partnerImage: "/animals/dolphin.jpg",
    partnerDescription: "聪慧开朗的海豚能带给你轻松的快乐和安全感，而你的深情和理想主义则能让海豚看到生活更深层的美。",
    color: "hsl(340, 45%, 55%)",
    bgGradientFrom: "hsl(340, 35%, 95%)",
    bgGradientTo: "hsl(345, 30%, 90%)",
  },
  IFG: {
    id: "IFG",
    name: "小鹿",
    emoji: "",
    image: "/animals/deer.jpg",
    tagline: "温柔细腻的梦想家",
    personality:
      "你像一只林间的小鹿，温柔、敏感、纯真。你拥有细腻的情感和丰富的想象力，能感受到别人容易忽略的美好。你喜欢安静稳定的生活，在自己的小世界里创造属于自己的童话。你的善良和真诚让你成为最珍贵的存在。",
    traits: ["温柔细腻", "想象力丰富", "善良纯真", "安静内敛"],
    careers: ["插画师", "花艺师", "图书管理员", "手工艺人"],
    careerDescription: "你适合需要细腻感受力和创造力的安静职业，在艺术、手工和文化传承领域能绽放光彩。",
    partnerId: "ETB",
    partnerName: "狐狸",
    partnerImage: "/animals/fox.jpg",
    partnerDescription: "聪明勇敢的狐狸能带你走出舒适区看更大的世界，而你的温柔和纯真则是狐狸疲惫时最温暖的避风港。",
    color: "hsl(140, 35%, 48%)",
    bgGradientFrom: "hsl(140, 30%, 95%)",
    bgGradientTo: "hsl(145, 25%, 90%)",
  },
}

export function calculateAnimalResult(
  answers: Record<number, { dimension: string; value: string }>,
): AnimalResult {
  const counts: Record<string, number> = { E: 0, I: 0, T: 0, F: 0, B: 0, G: 0 }

  for (const questionId in answers) {
    const { value } = answers[Number(questionId)]
    if (value in counts) {
      counts[value]++
    }
  }

  const energy = counts.E >= counts.I ? "E" : "I"
  const decision = counts.T >= counts.F ? "T" : "F"
  const style = counts.B >= counts.G ? "B" : "G"

  const animalType = `${energy}${decision}${style}`
  return animalResults[animalType] || animalResults.IFG
}
