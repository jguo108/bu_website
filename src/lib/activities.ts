import type { Language } from "./LanguageContext";

export const activities = {
  camps: {
    zh: {
      name: "少年创客松",
      goal: "我想和伙伴一起，体验第一次创业。",
      definition: "6 天 5 晚的黑客松式创业集训。孩子现场组队，一起选题、访谈用户、用 AI 制作原型，最后带着商业方案登台路演。",
      outcome: "一件可演示的团队作品、一份商业方案、评委反馈和个人复盘。",
    },
    en: {
      name: "Innovathon",
      goal: "I want to start my first venture with a team.",
      definition: "A six-day, five-night hackathon. Students form teams, choose a problem, interview users, build a prototype with AI and pitch their business proposal.",
      outcome: "A working team demo, business proposal, judges’ feedback and individual reflection.",
    },
  },
  incubator: {
    zh: {
      name: "孵化实验室",
      goal: "我想让别人用上自己的产品。",
      definition: "围绕一个问题深入研究。孩子可以和导师一起选题，也可以带着作品加入。从市场调研到原型测试，再根据项目进度选择参加 MEC/YMEC、深度孵化或同时推进。",
      outcome: "产品基石阶段完成可交互的原型与商业计划书。后续可按需准备参赛材料或完成市场验证。",
    },
    en: {
      name: "Youth Incubator",
      goal: "I want people to use my product.",
      definition: "Study one problem in depth. Choose a topic with a mentor or bring an existing project. Research the market, test a prototype and decide whether to pursue MEC/YMEC, incubation or both.",
      outcome: "An interactive prototype and business plan from Venture Foundation, with optional competition materials or market validation.",
    },
  },
  academy: {
    zh: {
      name: "创始人学院",
      goal: "我想学会用 AI 独立完成项目。",
      definition: "系统打好 AI 与商业基础。线上分三级练习 AI 创作、产品开发与商业分析。线下可以用三周独立做出原型，或用一个下午体验真实的行业任务。",
      outcome: "线上逐步积累作品集和商业提案。线下完成独立原型与试用记录，或带走一份行业任务成果。",
    },
    en: {
      name: "Founders’ Academy",
      goal: "I want to build projects independently with AI.",
      definition: "Build a foundation in AI and business. Three online levels develop creative, technical and business skills. In person, build a prototype in three weeks or try an industry task in an afternoon.",
      outcome: "An online portfolio and business proposals. In person, an independent prototype with test notes or a completed industry assignment.",
    },
  },
} satisfies Record<string, Record<Language, { name: string; goal: string; definition: string; outcome: string }>>;

export const mentorCTA = {
  zh: "预约和导师15分钟1v1咨询(免费)",
  en: "Book a free 15-minute 1:1 with a mentor",
};
