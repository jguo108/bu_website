"use client";

import { activities } from "@/lib/activities";

import Image from "next/image";
import { Contact, wrap, eyebrow } from "../Programs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { useLanguage } from "@/lib/LanguageContext";

const progression = {
  zh: [
    ["会用 AI 创作", "读懂用户、成本与利润", "作品集与个人提案"],
    ["指挥 AI 开发应用", "用市场证据选择产品方向", "应用原型与商业模式画布"],
    ["独立交付 AI 产品", "验证盈利能力与商业风险", "完整产品与参赛级商业计划书"],
  ],
  en: [
    ["Create with AI", "Understand customers, costs and profit", "Portfolio and proposal"],
    ["Direct AI development", "Choose a market using evidence", "App prototype and Business Model Canvas"],
    ["Ship an AI product", "Test profitability and risk", "Product and competition-ready business plan"],
  ],
};

const courses = {
  zh: [
    {
      role: "使用者",
      focus: "能描述想法，做出第一件作品。",
      fit: "喜欢故事、绘画或游戏，刚开始接触 AI。",
      ai: "尝试用 AI 画漫画、剪短片、搭建学习智能体或开发小游戏。练习用提示词讲清要求，检查结果，把自己的想法做成作品。",
      study: "从日常生活中发现需求，通过蜜雪冰城等案例，看看一家企业怎样找到顾客、提供产品、获得收入。算一算成本和利润，再用 4P 营销框架为自己的想法设计一份商业提案。",
      outcome: "一组 AI 小作品和一份自己的商业提案。",
    },
    {
      role: "指挥者",
      focus: "让 AI 按自己的设计开发产品。",
      fit: "已有 AI 创作经验，想做能交给别人试用的应用。",
      ai: "把需求写成开发任务，借助 AI 编程，用 React 和 Next.js 搭建网页应用，通过 API 接入地图或语音，根据试用反馈改版。",
      study: "拆解泡泡玛特等案例时，孩子从行业报告、企业财报和用户访谈中寻找真实数据，核对来源和统计口径，比较不同时间、不同人群的变化。哪些变化反映了行业趋势？哪些需求还没有得到满足？孩子借助 SWOT 分析和商业模式画布，用证据说明为谁设计产品、怎样定价、如何触达用户。",
      outcome: "可试用的应用、迭代记录、商业模式画布与商业方案。",
    },
    {
      role: "独立开发者",
      focus: "让产品稳定运行，判断运营成本。",
      fit: "能独立完成原型，愿意反复测试和调试。",
      ai: "用 Git 管理版本，练习测试与重构，搭建检索增强生成（RAG）流程，让 AI 先查资料再回答，比较不同模型的效果和运行成本。",
      study: "从 SpaceX 等案例中学习用 PEST 分析行业环境。回到自己的商业提案，孩子要独立验证项目是否可行。先找出方案成立的关键假设，再通过用户访谈和原型测试验证需求与付费意愿，测算盈亏平衡点，判断销量或成本变化对利润的影响。最后，孩子将研究方法、数据依据、风险和结论写成正式的商业可行性报告，说明项目是否值得继续、还需要验证什么。",
      outcome: "完整开发项目、商业提案、可行性报告与路演材料。商业计划书以可直接提交目标商赛为标准。",
    },
  ],
  en: [
    {
      role: "User",
      focus: "Describe an idea and create a first project.",
      fit: "Beginners who enjoy stories, drawing or games.",
      ai: "Try making comics, editing short films, building a study assistant or creating games with AI. Practice giving clear prompts and checking the results.",
      study: "Spot everyday needs. Explore how businesses such as MIXUE attract customers, offer products and earn revenue. Calculate costs and profit, then use the 4Ps of marketing to develop a proposal.",
      outcome: "A collection of small AI projects and an original business proposal.",
    },
    {
      role: "Director",
      focus: "Guide AI to build a product from your own design.",
      fit: "Students who have created with AI and want to build an app others can try.",
      ai: "Turn requirements into tasks. Use AI to build a web app with React and Next.js, connect maps or voice through APIs, and revise the app after user testing.",
      study: "In cases such as POP MART, find data in industry reports, company filings and interviews. Check sources and definitions before comparing groups and time periods. Which changes signal a trend? Which needs remain unmet? Use SWOT analysis and a Business Model Canvas to explain whom to serve, what to charge and how to reach customers.",
      outcome: "A working app, iteration notes, a Business Model Canvas and a business proposal.",
    },
    {
      role: "Independent developer",
      focus: "Keep a product running reliably and assess its operating costs.",
      fit: "Students who can prototype independently and enjoy testing and debugging.",
      ai: "Manage versions with Git, test and refactor code, and build a retrieval-augmented generation (RAG) workflow so AI can consult sources before answering. Compare model performance and costs.",
      study: "Apply PEST analysis to cases such as SpaceX. Identify and test the key assumptions in your own business proposal. Interview users and test prototypes to assess demand and willingness to pay. Calculate break-even and explore how sales or costs affect profit. Write a feasibility report explaining the evidence, risks, whether to proceed and what to test next.",
      outcome: "A complete project, business proposal, feasibility report and pitch deck. The business plan is prepared for direct submission to the target competition.",
    },
  ],
};

const report = {
  zh: [
    ["执行摘要","用一页讲清目标用户、核心问题、解决方案、验证结果和下一步决策。"],
    ["用户与市场","用访谈和问卷界定痛点，估算目标市场规模，注明计算方法与来源。"],
    ["方案与竞争","对比现有替代方案，展示原型和试用结果，解释关键功能的取舍。"],
    ["商业模式与获客","说明谁付费、定价依据、首批用户从哪里来，以及如何验证渠道。"],
    ["财务预测","列出销量、单价、固定与变动成本，测算盈亏平衡点，并比较不同销量下的利润。"],
    ["执行计划与风险","明确分工和里程碑，找出最不确定的假设，写出下一轮测试计划。"],
    ["证据附录","附上调研方法、匿名统计、竞品资料和成本表，让评委可以复核关键结论。"],
  ],
  en: [
    ["Executive summary","Summarize the customer, problem, solution, validation results and next decision on one page."],
    ["Users and market","Define the problem with interviews and survey data. Size the market and cite the method and sources."],
    ["Solution and competition","Compare alternatives, demonstrate the prototype and explain feature choices with test results."],
    ["Business model","Explain buyers, pricing, initial acquisition channels and how to test them."],
    ["Financial projections","Model volume, price, fixed and variable costs. Calculate break-even and compare profit scenarios."],
    ["Execution and risks","Assign milestones, identify the most uncertain assumption and design the next test."],
    ["Evidence appendix","Include survey methods, anonymized results, competitor sources and cost tables so judges can check claims."],
  ],
};

export function AcademyPage() {
  const { language } = useLanguage();
  const zh = language === "zh";
  const branches = zh ? [
    ["AI × Business","线上系列课","三级进阶 · AI 与商业基础"],
    ["OPC Workshop","独立项目实战","线下连续 3 周，每周 3 小时"],
    ["AI for Real","行业体验","线下一个下午，4 小时"],
  ] : [
    ["AI × Business","Online foundations","3 levels · AI and business"],
    ["OPC Workshop","Independent project","In person · 3 weeks × 3 hours"],
    ["AI for Real","Industry experience","In person · One 4-hour afternoon"],
  ];
  const experiences = zh ? [
    ["商业空间设计","在彼屯观察客流和相邻品牌，比较两处铺位的租金与目标顾客。","店铺选址提案"],
    ["AI 电影制作","设计角色、绘制分镜，用 AI 生成镜头，配音、剪辑后首映。","原创短片"],
    ["圣诞商品设计","用 200 元首批预算比较报价与起订量，设计海报，估算卖多少件才能回本。","商品上架计划"],
  ] : [
    ["Retail design","Compare foot traffic, neighboring brands, rent and shoppers at two locations.","Store location proposal"],
    ["AI filmmaking","Design characters, storyboard scenes, generate shots, record dialogue and edit a premiere.","Original short film"],
    ["Holiday merchandise","Compare supplier quotes and minimum orders on a ¥200 budget, then calculate break-even sales.","Product listing plan"],
  ];
  const ids = ["series-online", "series-opc", "series-field"];
  return <div className="bg-white text-stone-900 font-sans">
    <Header variant="white" />
    <main>
      <section className={wrap + " text-center"}>
        <p className={eyebrow}>FOUNDERS’ ACADEMY</p>
        <h1 className="font-bold text-4xl md:text-6xl">{activities.academy[language].name}</h1>
        <p className="max-w-2xl mx-auto text-stone-700 mt-5 leading-8">{activities.academy[language].definition}</p>
        <h2 className="mt-9 inline-block rounded-full border border-orange-500 font-bold px-6 py-2">
          {zh ? "创始人学院的三种课程" : "Three ways to learn at Founders’ Academy"}
        </h2>
        <div className="w-px h-7 mx-auto bg-orange-500 hidden md:block"/>
        <nav className="relative grid md:grid-cols-3 text-left mt-5 md:mt-0 border-l md:border-l-0 border-orange-500">
          <span aria-hidden className="hidden md:block absolute left-1/6 right-1/6 h-px bg-orange-500"/>
          {branches.map(([name,kind,time],i) =>
            <a key={name} href={"#"+ids[i]} className="group flex md:flex-col items-center md:px-2 py-2 md:py-0">
              <span className="bg-orange-500 h-px w-5 md:w-px md:h-7"/>
              <div className="w-full flex-1 border-2 border-orange-500 rounded-2xl p-5 transition-colors group-hover:bg-orange-50">
                <span className="text-orange-700 font-semibold">0{i+1} / {kind}</span>
                <strong className="block my-3 text-xl lg:text-2xl">{name} ↓</strong>
                <span className="block text-sm text-stone-700">{time}</span>
              </div>
            </a>)}
        </nav>
      </section>
      {branches.map(([name,kind,time],i) =>
        <section key={name} id={ids[i]} className={wrap + " scroll-mt-16 !pt-0"}>
          <header className="border-t-4 border-orange-500 flex gap-5 items-center py-8 mb-5">
            <span className="text-5xl md:text-7xl font-bold tracking-tighter text-[#ff751f]">0{i+1}</span>
            <div>
              <p className="text-stone-700 mb-2 font-medium">{kind} · {time}</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{name}</h2>
            </div>
          </header>
          {i === 0 && <p className="mb-8 max-w-3xl text-stone-700 leading-8">
            {zh ? "课程分三级，孩子可以根据已有的作品和经验选择起点。每升一级，孩子都要承担更多独立决策，从做出第一件作品，到让别人用得顺手，再到判断产品能否长期运行。" : "Choose a starting level based on previous projects and experience. Students take on more decisions at each level, from creating a first project to making it easy for others to use and assessing whether it can run sustainably."}
          </p>}
          {i === 0 && <nav aria-label={zh ? "三级进阶一览" : "Level overview"} className="mb-10 border-y border-stone-300">
            <div className="hidden md:grid grid-cols-[7rem_1fr_1.25fr_1.3fr] gap-4 py-4 font-bold text-orange-800">
              {(zh ? ["级别","AI 进阶","创业思维","阶段成果"] : ["Level","AI skills","Entrepreneurial thinking","Outcome"]).map(label => <span key={label}>{label}</span>)}
            </div>
            {progression[language].map((row, index) =>
              <a key={index} href={"#level-"+(index+1)} className="grid md:grid-cols-[7rem_1fr_1.25fr_1.3fr] gap-1 md:gap-4 border-t border-stone-200 py-4 hover:bg-orange-50">
                <strong className="text-orange-700">Level {index+1} ↓</strong>
                {row.map((text,j) => <span key={text} className="leading-6">
                  <span className="md:hidden text-sm text-stone-500 mr-3">{(zh ? ["AI 进阶","创业思维","阶段成果"] : ["AI","Business","Outcome"])[j]}</span>{text}
                </span>)}
              </a>)}
          </nav>}
          {i === 0 && courses[language].map(({role,focus,fit,ai,study,outcome},level) =>
            <article key={role} id={"level-"+(level+1)} className="scroll-mt-24 mb-8 rounded-2xl border border-stone-300 p-6 md:p-9">
              <h3 className="font-bold text-xl">
                <span className="text-orange-700 mr-4">LEVEL 0{level+1}</span>{role}
              </h3>
              <dl className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
                {[
                  [zh ? "目标" : "Goal", focus],
                  [zh ? "适合" : "Best for", fit],
                  [zh ? "AI 实践" : "AI practice", ai],
                  [zh ? "创业思维" : "Entrepreneurial thinking", study],
                  [zh ? "成果" : "Outcome", outcome],
                ].map(([label, text]) => (
                  <div key={label} className="grid gap-1 py-4 md:grid-cols-[9rem_1fr] md:gap-6 leading-7">
                    <dt className="font-bold text-orange-800">{label}</dt>
                    <dd className="text-stone-800 max-w-3xl">{text}</dd>
                  </div>
                ))}
              </dl>
              {level === 2 && <details className="mt-5">
                <summary className="cursor-pointer font-bold text-orange-800">{zh ? "查看参赛商业计划书的内容与提交标准" : "Explore the business plan and submission criteria"}</summary>
                <ol className="grid md:grid-cols-2 gap-5 mt-6">
                  {report[language].map(([title,copy],j) => <li key={title} className="leading-7">
                    <b className="block mb-1">0{j+1} / {title}</b>{copy}
                  </li>)}
                </ol>
                <p className="mt-6 text-stone-700 leading-7">{zh
                  ? "提交前，按目标赛事的评分标准逐项核对。关键数据可追溯，实测结果与预测假设分开标注，财务测算可复核，语言、篇幅和格式符合赛事要求。"
                  : "Before submission, check the target competition’s rubric. Cite key data, separate observations from forecasts, show calculations and meet the required language, length and format."}</p>
              </details>}
            </article>)}
          {i === 1 && <>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {(zh ? ["选定需求，画出一个核心功能的操作流程。","用 AI 开发原型，观察同伴试用时在哪里卡住。","根据反馈改版，独立演示并解释一次关键取舍。"] : ["Choose a user need and sketch one core workflow.","Build with AI and watch a peer test it without help.","Revise, demo independently and explain a key decision."]).map((step,i) =>
                <div key={step} className="border-t border-stone-300 pt-5 leading-8"><b className="block text-orange-700">WEEK 0{i+1}</b>{step}</div>)}
            </div>
            <strong>{zh ? "带走一件可演示的原型、一份试用记录和一次独立项目展示。" : "Finish with a working prototype, test notes and a solo presentation."}</strong>
          </>}
          {i === 2 && <p className="mb-8 text-stone-700 leading-8">
            {zh ? "每个月都会有一个不同的行业、不同的主题，我们会带小朋友们去探索更多的行业，敬请期待。" : "Each month, we’ll explore a different industry through a new theme. Stay tuned for our next adventure!"}
          </p>}
          {i === 2 && <div className="grid md:grid-cols-3 gap-7">
            {experiences.map(([name,desc,result],i) => <article key={name}>
              <Image src={"/images/manual/8-"+2*i+".jpg"} alt={name} width={500} height={340} className="rounded-xl object-cover aspect-[3/2] w-full"/>
              <h3 className="text-xl font-bold mt-5 mb-3">{name}</h3>
              <p className="leading-7">{desc}</p>
              <p className="mt-4 text-[#a34511] font-bold">↳ {result}</p>
            </article>)}
          </div>}
        </section>)}
      <Contact />
    </main>
    <Footer />
  </div>;
}
