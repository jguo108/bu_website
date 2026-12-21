"use client";

import { activities } from "@/lib/activities";

import { ContactCodes } from "./ContactCodes";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { RegisterButton } from "./RegisterButton";

export const wrap = "mx-auto max-w-6xl px-5 md:px-8 py-14 md:py-20";
export const heading = "text-3xl md:text-4xl font-bold tracking-tight mb-8";
export const eyebrow = "text-sm font-bold tracking-widest text-[#e86219] mb-4";

export function Contact({ codes = true }: { codes?: boolean }) {
  const { language, t } = useLanguage();
  return <section className={wrap + " text-center"}>
    <h2 className={heading}>{t("register.title")}</h2>
    <p className="mb-6 leading-7">{t("register.desc")}</p>
    {codes && <div className="my-9"><ContactCodes /></div>}
    <RegisterButton className="cursor-pointer rounded-full bg-[#ff751f] text-black px-8 py-4 font-bold hover:bg-orange-300">
      {language === "zh" ? "查看联系方式" : "Get in touch"} ↗
    </RegisterButton>
  </section>;
}

const stories = [
  ["nova-grin","Nova Grin","Nova Grin","6-4","从饭后忘戴牙套到 MEC/YMEC 中国区冠军","A missed reminder became a winning pitch at MEC/YMEC China."],
  ["p6","FitKids","FitKids","4-2","从运动记录到家庭试用，下一步是规划配套手环。","Families try a fitness app as the team plans a wristband."],
  ["w4","Debate Masters","Debate Masters","4-10","五位学员开发 AI 英语辩论平台，招募内测用户。","Five students recruit testers for their AI debate platform."],
  ["p8","PUDMO","PUDMO","4-0","在跑酷游戏里认识濒危动物。","Meet endangered species through a parkour game."],
  ["p9","SightAid","SightAid","4-4","为视障者设计避障和寻找电梯两种模式。","Switch between avoiding obstacles and finding an elevator."],
  ["p5","安全守护","Safety Guard","4-6","独行时，用模拟来电和一键警报快速求助。","A simulated call and one-tap alarm for solo walks."],
  ["p1","伴通","Ban Tong","4-8","把一句难开口的「我想和好」做成按钮。","A button for saying “I want to make up.”"],
];

export function Stories({ camp = false, summerOnly = false }: { camp?: boolean; summerOnly?: boolean }) {
  const zh = useLanguage().language === "zh";
  return <section className={wrap}>
    <p className={eyebrow}>STUDENT PROJECTS</p>
    <h2 className={heading}>{zh ? camp ? "他们在创客松做了什么？" : "少年们做出了什么？" : "Built by young founders"}</h2>
    <div className="grid md:grid-cols-3 gap-7">
      {(camp ? stories.slice(1).filter(([id]) => !summerOnly || id.startsWith("p")) : stories.slice(0,3)).map(([id,cn,en,photo,desc,summary]) =>
        <Link key={id} href={"/projects/" + id} className="group">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            <Image fill src={"/images/manual/" + photo + ".jpg"} alt="" className="object-cover transition-transform duration-500 group-hover:scale-105"/>
          </div>
          <h3 className="mt-5 mb-2 font-bold text-2xl">{zh ? cn : en} <span className="text-orange-500">↗</span></h3>
          <p className="leading-7 opacity-80">{zh ? desc : summary}</p>
        </Link>)}
    </div>
    <Link className="inline-block mt-8 underline underline-offset-8" href="/projects">{zh ? "所有学员项目" : "All student projects"} →</Link>
  </section>;
}

export function Activities() {
  const { language } = useLanguage();
  const zh = language === "zh";
  return <section id="programs-section" className={wrap + " scroll-mt-16"}>
    <h2 className={heading + " text-center"}>{zh ? "我们的活动" : "Our Activities"}</h2>
    <p className="text-center text-zinc-300 mb-10 leading-7">{zh ? "三个活动都可以作为起点。先听孩子说说最想做什么，再看家庭能安排的时间。" : "Start with any activity. Match your child’s interests to the time you have."}</p>
    <div className="grid lg:grid-cols-3 gap-x-5 gap-y-6 lg:gap-y-0">
      {Object.entries(activities).map(([slug, item]) => {
        const { name, goal, definition, outcome } = item[language];
        return <article key={slug} className="lg:row-span-4 lg:grid lg:grid-rows-subgrid rounded-3xl bg-zinc-950 border border-white/15 px-6 xl:px-8">
          <header className="pt-8 pb-6">
            <p className="font-mono uppercase tracking-wider text-orange-400 text-sm">{zh ? item.en.name : item.zh.name}</p>
            <h3 className="text-3xl font-bold my-4 text-[#ff751f]">{name}</h3>
            <p className="leading-7 text-zinc-300">{goal}</p>
          </header>
          <div className="border-t border-white/20 py-6">
            <h4 className="text-orange-400 font-bold mb-3">{zh ? "是什么" : "What it is"}</h4>
            <p className="leading-7 text-zinc-200">{definition}</p>
          </div>
          <div className="border-t border-white/20 py-6">
            <h4 className="text-orange-400 font-bold mb-3">{zh ? "孩子带走什么 · Outcome" : "Outcome"}</h4>
            <p className="leading-7 text-zinc-200">{outcome}</p>
          </div>
          <Link href={"/programs/"+slug} aria-label={zh ? "了解更多 · "+name : "Learn more about "+name}
            className="flex items-center justify-between bg-[#ff751f] text-black hover:bg-orange-300 font-bold rounded-full mb-8 mt-2 px-6 py-3">
            {zh ? "了解更多" : "Learn more"} <span aria-hidden>→</span>
          </Link>
        </article>;
      })}
    </div>
  </section>;
}

export function Families() {
  const zh = useLanguage().language === "zh";
  const faq = zh ? [
    ["几年级可以参加？","一般建议小学四、五年级及以上。也会看孩子能否独立表达想法、操作电脑，以及能投入多少时间。"],
    ["课堂用中文还是英文？","大部分内容采用中英双语。嘉宾用英文分享时有老师协助翻译，可以用中文提问。"],
    ["会学编程吗？零基础可以吗？","可以零基础开始。开发类项目会练习描述功能、运行代码和检查错误，技术深度因课程而异。"],
    ["没有点子或队友怎么办？","创客松现场组队选题。孵化实验室也可以和导师一起从兴趣和生活中的困扰开始。"],
    ["怎么知道作品是孩子自己做的？","请孩子演示一个功能，说说为什么这样设计、AI 帮了哪一步、自己改过什么。还可以一起看试用记录和不同版本。"],
    ["孩子慢热，能参与团队项目吗？","可以。从记录访谈、画草图或测试开始，先向组员讲清自己的部分，再一起准备路演。"],
    ["参加孵化一定要比赛吗？","可以只完成产品基石。MEC/YMEC 辅导和深度孵化可单选，也可以同时推进。"],
    ["结束后还能继续做吗？","可以根据进度申请深度孵化，继续测试、筛选供应商、规划生产或上架，寻找路演和销售机会。"],
  ] : [
    ["What grade can join?","We generally recommend grades 4–5 and up. We also consider independent communication, computer skills and available time."],
    ["Which languages are used?","Most teaching is bilingual. Teachers help translate English guest talks and students can ask questions in Chinese."],
    ["Do beginners learn coding?","Yes. Development projects introduce AI-assisted coding, from describing features to running and debugging code. Depth varies by program."],
    ["What if I have no idea or team?","Form a team and pick a topic at Innovathon, or explore everyday problems with an incubator mentor."],
    ["How can I tell what my child built?","Ask for a demo. Which decisions did they make? Where did AI help? Compare test notes and earlier versions."],
    ["Can a quieter child participate?","Start by taking interview notes, sketching or testing. Explain your part to the group before pitching together."],
    ["Is competition required?","No. Finish Venture Foundation on its own, or choose MEC/YMEC coaching, incubation or both."],
    ["Can we keep working afterwards?","Apply for incubation to test with users, compare suppliers, plan production or launch, and explore pitching and sales opportunities."],
  ];
  return <>
    <section className={wrap}>
      <p className={eyebrow}>COMMUNITY</p>
      <h2 className={heading}>{zh ? "谁会陪孩子一起做？" : "Who works alongside students?"}</h2>
      <p className="max-w-3xl leading-8">{zh ? "创业者和工程师陪孩子做调研、写代码、算成本。大学生伙伴 Linkers 帮团队协调分工，路演评委听孩子讲述自己的选择。" : "Founders and engineers guide research, coding and pricing. University students called Linkers help teams collaborate. Judges hear students explain their decisions."}</p>
      <Link href="/about" className="inline-block mt-6 text-orange-400">{zh ? "认识我们的社区" : "Meet the community"} →</Link>
    </section>
    <section id="faq" className={wrap}>
      <h2 className={heading}>{zh ? "家长常见问题" : "Questions from families"}</h2>
      <p className="mb-8 text-zinc-300 leading-7">{zh ? "喜欢提问、愿意动手试错、能按约定完成分工的孩子，会更享受这里的学习。若暂时只想旁听，或很难持续参加，建议等时间合适再来。" : "Students should be ready to ask questions, build, test and follow through. If they only want to observe or cannot attend regularly, consider joining later."}</p>
      {faq.map(([q,a]) => <details key={q} className="border-t border-white/20 py-5">
        <summary className="cursor-pointer font-bold text-lg marker:text-orange-400">{q}</summary>
        <p className="mt-4 text-zinc-300 leading-8">{a}</p>
      </details>)}
    </section>
  </>;
}
