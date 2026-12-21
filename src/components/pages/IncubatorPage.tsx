"use client";

import { activities } from "@/lib/activities";

import Image from "next/image";
import Link from "next/link";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { Contact, wrap, heading, eyebrow } from "../Programs";
import { useLanguage } from "@/lib/LanguageContext";

export function IncubatorPage() {
  const { language } = useLanguage();
  const zh = language === "zh";
  const paths = zh ? [
    {
      title:"产品基石", time:"12 次 × 1.5 小时，共 18 小时",
      audience:"希望围绕一个具体问题，深入学习产品开发与商业研究的孩子。可以带作品加入，也可以和导师选题。",
      work:[
        ["AI 产品开发","从需求分析、功能定义和界面设计入手，借助 AI 编程完成交互原型，邀请用户试用。"],
        ["商业研究","通过访谈、问卷与竞品分析确定定位，设计商业模式，推算价格、收入和推广费用。"],
        ["课时安排","根据选题、技术难度和学员基础，灵活分配开发与商业研究的时间。"],
      ],
      results:["可交互、可演示的产品原型","符合商赛要求的商业计划书"],
    },
    {
      title:"竞赛链接", time:"初赛 2 小时，入围后集训 8 小时",
      audience:"已有创业项目，想通过 MEC/YMEC 检验商业方案、提升英文路演和现场答辩能力的团队。",
      work:[
        ["初赛辅导","对照评审标准检查创新点、市场依据、商业模式与财务逻辑，完善并提交计划书。"],
        ["复赛集训","打磨英文路演材料，安排团队分工，反复演练，并通过模拟评审练习现场问答。"],
        ["全程支持","从报名到比赛结束，导师协助跟进关键日期、审核材料、协调团队并持续答疑。"],
      ],
      results:["完整的 MEC/YMEC 参赛作品与竞赛经验","入围后完成英文路演材料与专项答辩训练"],
    },
    {
      title:"深度孵化", time:"3 个月，12 次项目共创与复盘",
      audience:"已有原型，希望找到第一批用户、验证付费意愿并尝试商业化的团队。",
      work:[
        ["产品落地","软件项目完善功能、测试系统并准备上架。硬件项目开展选型、联调与打样。"],
        ["市场验证","招募种子用户，跟踪使用和留存情况，了解他们愿意为什么付费，再调整产品。"],
        ["供应链与销售","比较供应商报价、质量和起订量，评估小批量试产，选择渠道并尝试第一笔交易。"],
      ],
      results:["具备上架条件的 App 或可交付的实体产品","用户测试与市场验证报告","供应商筛选、成本核算与生产方案","市场进入与渠道拓展方案"],
    },
  ] : [
    {
      title:"Venture Foundation", time:"12 × 90 minutes · 18 hours",
      audience:"Students ready to study one problem in depth. Bring a project or choose a topic with a mentor.",
      work:[
        ["AI development","Define needs, sketch interfaces, code with AI and invite users to test the prototype."],
        ["Business research","Use interviews, surveys and competitor analysis to plan positioning, pricing, forecasts and promotion."],
        ["Flexible hours","Split time between development and research based on project complexity and experience."],
      ],
      results:["Interactive prototype","Competition-ready business plan"],
    },
    {
      title:"MEC/YMEC Competition Mentorship", time:"2 hours + 8 hours if shortlisted",
      audience:"Teams with a venture who want to test their plan and practice pitching and answering questions in English.",
      work:[
        ["Entry review","Check innovation, market evidence, business model and finances against judging criteria before submission."],
        ["If shortlisted","Refine the English deck, assign speaking roles, rehearse and take questions from mock judges."],
        ["Ongoing support","Mentors track deadlines, review materials and help the team coordinate throughout the event."],
      ],
      results:["MEC/YMEC submission and competition experience","English deck and Q&A training for qualifiers"],
    },
    {
      title:"Incubation", time:"3 months · 12 working sessions and reviews",
      audience:"Teams with prototypes ready to reach first users and test willingness to pay.",
      work:[
        ["Development","Prepare an app for release or select, integrate and test hardware components."],
        ["Market testing","Observe early users, measure retention and refine features based on willingness to pay."],
        ["Supply and sales","Compare quotes, quality and minimum orders. Plan a pilot run and try making a first sale."],
      ],
      results:["Launch-ready app or physical product","Market validation report","Supplier and production plan with costs","Go-to-market strategy"],
    },
  ];
  return <>
    <Header variant="white" />
    <main>
      <section className={wrap + " grid lg:grid-cols-2 items-center gap-10"}>
        <div>
          <p className={eyebrow}>YOUTH INCUBATOR</p>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6">{activities.incubator[language].name}</h1>
          <p className="text-xl leading-9">{activities.incubator[language].definition}</p>
          <a className="inline-block mt-8 border-b border-orange-500 pb-1" href="#paths">{zh ? "了解三种参与方式" : "Explore the options"} ↓</a>
        </div>
        <Image src="/images/manual/2-2.jpg" width={720} height={480} alt="Nova Plane · MEC/YMEC" className="rounded-3xl aspect-[3/2] w-full object-cover"/>
      </section>
      <section id="paths" className={wrap + " scroll-mt-14"}>
        <h2 className={heading}>{zh ? "从项目现在的进度出发" : "Start at your current stage"}</h2>
        <p className="leading-8 max-w-3xl mb-10">{zh ? "可以只完成产品基石。有了原型和商业计划书后，团队可以选择参加 MEC/YMEC、继续深度孵化，或同时推进。" : "You can finish with Venture Foundation. With a prototype and plan, choose MEC/YMEC, incubation or both."}</p>
        <div className="grid lg:grid-cols-3 gap-x-5 gap-y-6 lg:gap-y-0 mb-10">
          {paths.map(({title,time,audience,work,results},i) =>
            <article key={title} className="lg:grid lg:row-span-6 lg:grid-rows-subgrid rounded-2xl border border-stone-200 bg-white overflow-hidden">
              <header className="bg-white text-stone-950 border-t-4 border-orange-500 px-6 py-7 flex flex-col">
                <p className="text-orange-700 text-sm font-semibold mb-5">0{i+1} / {zh ? ["Venture Foundation","MEC/YMEC Competition Mentorship","Incubation"][i] : ["BUILD","PITCH","LAUNCH"][i]}</p>
                <h3 className="text-2xl font-bold mb-6">{title}</h3>
                <p className="text-sm mt-auto">{time}</p>
              </header>
              <div className="mx-6 border-t border-stone-200 py-5 leading-7">
                <h4 className="font-bold text-orange-800">{zh ? "适合谁" : "Who it’s for"}</h4>
                <p className="mt-2">{audience}</p>
              </div>
                {work.map(([label,text]) => <div key={label} className="mx-6 border-t border-stone-200 py-5 leading-7">
                  <h4 className="font-bold mb-1">{label}</h4><p className="text-stone-700">{text}</p>
                </div>)}
              <div className="border-t border-orange-300 mx-6 py-6">
                <h4 className="font-bold text-orange-800 mb-3">{zh ? "项目成果" : "Outcomes"}</h4>
                <ul className="list-disc pl-4 space-y-2 marker:text-orange-600">{results.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            </article>)}
        </div>
        <details className="border-y border-black/20 py-5 mb-7">
          <summary className="cursor-pointer font-semibold">{zh ? "MEC/YMEC 是什么？" : "What is MEC/YMEC?"}</summary>
          <p className="mt-3 leading-7">{zh ? "MEC/YMEC 指 MEC 创业竞赛体系及其青少年赛事。该体系由哥伦比亚大学商学院 Venture For All® 与 IEG 共同创立。团队从一个产品或服务的创意出发，研究用户与市场，完成商业计划并进行路演。" : "MEC/YMEC refers to the MEC entrepreneurship series and its youth competition. Columbia Business School’s Venture For All® and IEG founded the series. Teams research a market, write a business plan and pitch their idea."}</p>
        </details>
        <p className="leading-7 text-secondary">{zh ? "未知边界连接创业者、技术专家、供应商与商业伙伴，为团队提供开发、打样、小批量生产和公开路演支持。" : "Our founders, engineers, suppliers and business partners support development, sampling, small production runs and public pitches."}</p>
      </section>
      <div className="bg-white text-stone-950">
        <section className={wrap + " grid md:grid-cols-2 gap-10 items-center"}>
          <Image width={700} height={500} src="/images/manual/6-4.jpg" alt="Nova Plane · MEC/YMEC" className="w-full h-auto rounded-2xl"/>
          <div>
            <p className={eyebrow}>NOVA GRIN / MEC/YMEC</p>
            <h2 className={heading}>{zh ? "从饭后忘戴牙套，到 MEC/YMEC 中国区冠军" : "A retainer case wins first place at MEC/YMEC China"}</h2>
            <p className="leading-8">{zh ? "141 份问卷里，89% 的受访学生在校不能自由使用手机。四位女孩因此决定把提醒功能放进牙套盒里。" : "Across 141 survey responses, 89% of student respondents faced phone restrictions at school. Four girls decided to put the reminder inside the case."}</p>
            <Link href="/projects/nova-grin" className="inline-block mt-8 text-orange-700">{zh ? "读完她们的 12 周项目故事" : "Read their 12-week story"} ↗</Link>
          </div>
        </section>
      </div>
      <Contact />
    </main>
    <Footer />
  </>;
}
