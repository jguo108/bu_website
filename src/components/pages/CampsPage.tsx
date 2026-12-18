"use client";

import { activities } from "@/lib/activities";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Stories, Contact, wrap } from "../Programs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MaterialIcon } from "@/components/MaterialIcon";
import { useLanguage } from "@/lib/LanguageContext";

const objectivesEn = [
  {
    icon: "auto_awesome",
    title: "Cross-disciplinary Creativity",
    body: "Real creation happens at the boundaries between disciplines. Kids blend business, technology, and creativity—using AI to turn cross-disciplinary ideas into things no one has seen before.",
  },
  {
    icon: "smart_toy",
    title: "AI Fluency",
    body: "It's not about being replaced by AI, but getting things done with it. From knowing how to use it to knowing how to direct it, kids—like founders leading a team—make AI reliably produce the results they want.",
  },
  {
    icon: "diversity_3",
    title: "Empathy & Collaboration",
    body: "Good products begin with understanding others. Kids first read real people and real needs, then collaborate with peers and with AI to build, together, the things they care about.",
  },
  {
    icon: "bolt",
    title: "Resilience",
    body: "When the first version fails, students watch a peer try it, find a sticking point and build another version.",
  },
];

const objectivesZh = [
  {
    icon: "auto_awesome",
    title: "跨界创造力 · Cross-disciplinary Creativity",
    body: "真正的创造发生在学科的边界上。孩子把商业、技术与创意揉到一起，用 AI 把跨界的想法，做成别人没见过的东西。",
  },
  {
    icon: "smart_toy",
    title: "技术驾驭力 · AI Fluency",
    body: "不是被AI取代，而是用AI创造。从会用，到会指挥，孩子像创始人带团队一样，让 AI 稳定产出自己想要的结果。",
  },
  {
    icon: "diversity_3",
    title: "共情协作力 · Empathy & Collaboration",
    body: "好产品始于对他人的理解。孩子先读懂真实的人、真实的需求，再与同伴、与 AI 协作，把在意的事一起做出来。",
  },
  {
    icon: "bolt",
    title: "抗挫行动力 · Resilience",
    body: "邀请同伴试用，找到一个卡住的地方。即使第一版不成功，团队也能根据反馈再做一版。",
  },
];

const days = {
  zh: [
    ["破冰组队","找到彼此的长处","从一场破冰挑战开始。有人喜欢画图，有人擅长提问，有人急着试一试代码。大家按兴趣组队，约好遇到分歧怎么讨论、每天怎么交接进度。","写下团队分工和协作约定"],
    ["探索选题","选一个大家都在意的问题","试用 AI 工具，听创业者讲行业难题，也可以从自己的生活里找麻烦。队员轮流说服伙伴，再一起选出最想解决的那一个。","说清楚谁在什么场景下遇到了什么困难"],
    ["调研分析","带着问题去见用户","分头访谈，记录用户的原话。回到小组，把大家正在用的办法、竞品功能和价格放在一起比较。使用的人和付钱的人，可能是两拨人。","用访谈证据确定最值得做的功能"],
    ["搭建原型","让第一版跑起来","一起画操作流程，再分工设计界面、用 AI 写代码、逐步联调。把原型交给队友试用，先忍住不解释，看看对方在哪一步停下来。","做出能从头到尾试用的第一版"],
    ["打磨路演","把产品讲给别人听","根据试用记录改产品，算成本、定价格，把真实的用户故事写进商业方案。队友轮流扮演评委，追问为什么有人愿意买，再一起排练演示。","准备商业方案、现场演示和答辩分工"],
    ["公开答辩","一起站上路演台","向投资人或商业评委演示产品，引用访谈原话，解释团队做过的关键取舍。路演后一起整理反馈，每个人写下自己的贡献和下次想改的地方。","带走团队原型、商业方案、评委反馈和个人复盘"],
  ],
  en: [
    ["Team up","Discover each other’s strengths","Start with an icebreaker. Find teammates who enjoy sketching, asking questions or coding. Decide how to resolve disagreements and share progress each day.","Team roles and working agreements"],
    ["Choose a problem","Find a shared interest","Try AI tools, hear an industry challenge from a founder or bring an everyday frustration. Pitch ideas to one another and choose one together.","A specific user, situation and problem"],
    ["Research","Meet potential users","Interview people in pairs and capture their words. Compare alternatives, features and prices. Who uses the product, and who would pay?","Evidence for one core feature"],
    ["Prototype","Make the first version work","Sketch a workflow, split interface and coding tasks, then bring the pieces together with AI. Watch a teammate try it without instructions.","A working prototype"],
    ["Rehearse","Tell the story","Revise the prototype, estimate costs and set a price. Turn interview notes into a business proposal and take turns playing the judges.","Business proposal, live demo and Q&A roles"],
    ["Pitch","Take the stage together","Show the product to investors or business judges. Quote users and explain key trade-offs. Compare feedback and reflect on your own contribution.","Team prototype, proposal, judges’ feedback and personal reflection"],
  ],
};

const faqsEn = [
  {
    q: "What are the age requirements for participants?",
    a: "We generally recommend grades 4–5 and up. Ask us about the age range for your session.",
  },
  {
    q: "Do I need prior coding experience?",
    a: "While prior experience is helpful, it is not mandatory. We provide pre-program digital modules and Vibe Coding tools to bring all participants up to a baseline level.",
  },
  {
    q: "What should I bring to the program?",
    a: "Participants should bring a laptop capable of running standard development tools. All other specialized hardware, prototyping materials, and daily sustenance will be provided.",
  },
];

const faqsZh = [
  {
    q: "参与学员有年龄限制吗？",
    a: "一般建议小学四、五年级及以上。具体营期的年龄范围请咨询小助手。",
  },
  {
    q: "我需要有编程基础吗？",
    a: "虽然有一些编程基础会有所帮助，但这不是必需的。我们在开营前提供自学导学模块，并教授 Vibe Coding（提示词编程）工具，帮助所有学员迅速达到基准开发水平。",
  },
  {
    q: "我需要携带什么装备？",
    a: "学员需要自带一台能够运行标准开发工具的笔记本电脑。其他所有专业硬件模块、原型制作材料以及每日的餐饮都由营地统一提供。",
  },
];

const content = {
  en: {
    viewDetails: "View Details",
    foundersTitle: "Developing Future Founders",
    foundersDesc: "Our curriculum is designed to build the habits of system architects and tech founders. Through hands-on challenges, we cultivate skills that last a lifetime.",
    systemsMindset: "Systems Mindset",
    quote: "The best way to predict the future is to build it. We give kids the tools and agency to become architects, not just consumers, of technology.",
    coreObjectives: "Core Learning Objectives",
    objectiveLabel: "Objective 0",
    viewTimetable: "View a past schedule",
    faqTitle: "Frequently Asked Questions",
  },
  zh: {
    viewDetails: "查看详情",
    foundersTitle: "培养未来的创始人",
    foundersDesc: "我们的课程旨在培养系统架构师和技术创始人的习惯。通过亲自动手的挑战，我们培养伴随一生的能力。",
    systemsMindset: "系统化思维",
    quote: "预测未来的最好方法是亲手去创造它。我们赋予孩子们工具和自主权，让他们成为技术的架构师，而不仅仅是消费者。",
    coreObjectives: "核心学习目标",
    objectiveLabel: "核心目标 0",
    viewTimetable: "查看往期课表样例",
    faqTitle: "常见问题",
  }
};

export function CampsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { language } = useLanguage();
  const objectives = language === "zh" ? objectivesZh : objectivesEn;
  const zh = language === "zh";
  const faqs = language === "zh" ? faqsZh : faqsEn;
  const t = content[language];

  return (
    <>
      <Header variant="white" />
      <main className="mt-4">
        <section className="max-w-screen-xl mx-auto px-4 md:px-gutter py-xxl flex flex-col items-center text-center">
          <h1 className="text-[40px] md:text-[64px] font-semibold leading-tight text-inverse-surface max-w-4xl mb-md">
            {activities.camps[language].name}
          </h1>
          <p className="text-body-lg text-secondary max-w-2xl">
            {activities.camps[language].definition}
          </p>
        </section>
        <section className="bg-white text-stone-950">
          <div className={wrap}>
            <h2 className="text-3xl md:text-5xl font-bold mb-10">{zh ? "和队友一起创业的六天" : "Six days with your team"}</h2>
            <nav className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-8">
              {days[language].map(([name],i) => <a href={`#day-${i+1}`} key={name} className="border-t border-stone-300 hover:border-orange-400 pt-3">
                <span className="block font-mono text-orange-700 text-sm">DAY 0{i+1}</span>{name}
              </a>)}
            </nav>
            {days[language].map(([name,title,body,result],i) =>
              <article key={name} id={`day-${i+1}`} className="scroll-mt-16 grid md:grid-cols-2 items-center gap-7 md:gap-14 py-10 border-t border-stone-200">
                <Image width={720} height={480} src={`/images/camp/${i+1}.webp`} alt={name}
                  className={`w-full rounded-2xl aspect-[3/2] object-cover ${i%2 ? "md:order-last" : ""}`} />
                <div>
                  <p className="text-orange-700 font-mono tracking-wider">DAY 0{i+1} / {name}</p>
                  <h3 className="text-2xl lg:text-3xl font-bold my-5">{title}</h3>
                  <p className="leading-8 text-stone-700">{body}</p>
                  <p className="mt-6 border-l-2 border-orange-500 pl-4 leading-7">{result}</p>
                </div>
              </article>)}
            <Link className="inline-block mt-5 text-orange-700 underline underline-offset-8" href="/programs/camps/timetable">{t.viewTimetable} ↗</Link>
          </div>
        </section>
        <Stories camp />

        <section className="max-w-screen-xl mx-auto px-4 md:px-gutter py-xxl border-t border-outline-variant/30">
          <div className="mb-xl flex flex-col items-center text-center">
            <h2 className="text-display-md text-inverse-surface">
              {t.coreObjectives}
            </h2>
            <div className="h-1 w-24 bg-primary mt-sm" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-sm justify-center">
              {objectives.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`text-left p-md rounded-2xl border transition-all duration-300 flex items-center gap-md cursor-pointer ${
                    activeIndex === i
                      ? "bg-stone-900 border-primary text-white shadow-md scale-[1.02]"
                      : "bg-white border-outline-variant/30 text-stone-700 hover:bg-stone-50 hover:border-outline-variant hover:scale-[1.01]"
                  }`}
                >
                  <span className={`font-mono text-label-md shrink-0 ${activeIndex === i ? "text-primary" : "text-stone-400"}`}>
                    0{i + 1}
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${activeIndex === i ? "bg-primary/20 text-primary border border-primary/30" : "bg-stone-100 text-stone-600"}`}>
                    <MaterialIcon name={item.icon} className="text-xl font-semibold" />
                  </div>
                  <span className="font-semibold text-base tracking-tight leading-tight">{item.title}</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-white text-stone-950 p-xl rounded-[32px] relative overflow-hidden flex flex-col justify-center min-h-[400px] border border-stone-200">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full pointer-events-none animate-pulse-glow" />
              
              <div key={activeIndex} className="animate-fade-in-up flex flex-col items-center text-center gap-md relative z-10 px-md">
                <div className="w-20 h-20 bg-primary/20 border border-primary/40 rounded-full flex items-center justify-center mb-sm shadow-[0_0_40px_rgba(208,106,76,0.25)]">
                  <MaterialIcon name={objectives[activeIndex].icon} className="text-primary text-4xl" />
                </div>
                <span className="text-label-md text-primary font-mono tracking-widest">
                  {t.objectiveLabel}{activeIndex + 1}
                </span>
                <h3 className="text-display-md text-stone-950 font-bold leading-tight max-w-lg">
                  {objectives[activeIndex].title}
                </h3>
                <p className="text-body-lg text-stone-700 leading-relaxed max-w-xl mt-sm">
                  {objectives[activeIndex].body}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-screen-xl mx-auto px-4 md:px-gutter py-xxl border-t border-outline-variant/30">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-xl">
            <div className="md:col-span-4">
              <h2 className="text-display-md">{t.faqTitle}</h2>
              <div className="h-1 w-24 bg-primary mt-sm" />
            </div>
            <div className="md:col-span-8 space-y-0 divide-y divide-border">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-md">
                  <summary className="flex justify-between items-center cursor-pointer list-none text-headline-md text-stone-900 font-semibold select-none">
                    {faq.q}
                    <MaterialIcon
                      name="expand_more"
                      className="group-open:rotate-180 transition-transform"
                    />
                  </summary>
                  <div className="mt-4 text-body-md text-secondary leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}

