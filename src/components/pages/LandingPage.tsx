"use client";

import { useEffect, useRef, useState } from "react";
import { mentorCTA } from "@/lib/activities";
import { Wordmark } from "../Wordmark";
import { RegisterModal } from "../RegisterModal";
import { Stories, Contact, Families, Activities } from "../Programs";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MaterialIcon } from "@/components/MaterialIcon";
import { InteractiveCanvas } from "@/components/InteractiveCanvas";
import { ImageMarquee } from "@/components/ImageMarquee";

import { useLanguage } from "@/lib/LanguageContext";

// Custom scroll reveal hook
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px", // triggers slightly before entering viewport fully
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, []);

  return {
    ref,
    className: `transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) transform ${
      isRevealed ? "opacity-100 translate-y-0 filter blur-0" : "opacity-0 translate-y-12 filter blur-sm"
    }`,
  };
}

const content = {
  en: {
    heroSub: (
      <>
        <strong className="block text-white text-2xl md:text-4xl mb-5">Now is the time to create.</strong>
        <span className="block max-w-2xl mx-auto text-balance">A community for young founders. Discover a problem, build with AI and find your first users.</span>
      </>
    ),
    cta: "EXPLORE ACTIVITIES",
    formula: (
      <>
        <span className="italic">Creation</span><sup className="text-[0.5em] align-super font-bold text-[#FF751F] [-webkit-text-fill-color:#FF751F]">4P</sup> × (Business + Tech) ={" "}
        <span className="inline-block text-[1.3em] align-middle px-1">∞</span> Vitality
      </>
    ),
    philosophyTitle: (
      <>
        Boundary Unknown
        <span className="bg-gradient-to-r from-[#FF751F] via-[#ff934f] to-[#fef9f0] bg-clip-text text-transparent">
          {" "}3H Mindset Theory
        </span>
      </>
    ),
    f1Title: "Heart · Empathy",
    f1Desc: "Start from empathy. Step into others' situations, feel the real pain points, and make sure we're solving the problems that truly matter to people.",
    f2Title: "Head · Judgment",
    f2Desc: "Think with a systematic methodology. Build clear analytical frameworks and sound judgment so that every decision follows a method.",
    f3Title: "Hand · Action",
    f3Desc: "Build a first version. Watch someone use it, listen to their feedback and decide what to change.",

  },
  zh: {
    heroSub: (
      <>
        <strong className="block text-white text-2xl md:text-4xl mb-5">现在，是创造最好的时代。</strong>
        <span className="block max-w-2xl mx-auto text-balance">一个陪伴少年创业的社区。从发现真实问题，到用 AI 做出产品，再到找到第一批用户。</span>
      </>
    ),
    cta: "探索我们的活动",
    formula: (
      <>
        <span className="italic">创造</span><sup className="text-[0.5em] align-super font-bold text-[#FF751F] [-webkit-text-fill-color:#FF751F]">4P</sup> ×（商业 ＋ 科技）={" "}
        <span className="inline-block text-[1.3em] align-middle px-1">∞</span> 生命力
      </>
    ),
    philosophyTitle: (
      <>
        未知边界
        <span className="bg-gradient-to-r from-[#FF751F] via-[#ff934f] to-[#fef9f0] bg-clip-text text-transparent">
          「3H创业思维理论」
        </span>
      </>
    ),
    f1Title: "Heart · 共情",
    f1Desc: "以同理心出发，真正走进他人的处境，感受真实的痛点，确保我们解决的是对人真正重要的问题。",
    f2Title: "Head · 判断",
    f2Desc: "用系统的方法论思考问题，建立清晰的分析框架与判断逻辑，让每一个决策都有章可循。",
    f3Title: "Hand · 行动",
    f3Desc: "动手做出第一版，看看用户在哪里卡住。再听一次反馈，决定下一版改什么。",

  }
};

export function LandingPage() {

  const { language } = useLanguage();
  const t = content[language];
  const [chat, setChat] = useState(false);

  const {ref: heroRef, className: heroClass} = useScrollReveal();
  const {ref: featuresRef, className: featuresClass} = useScrollReveal();

  const {ref: ctaRef, className: ctaClass} = useScrollReveal();

  const handleScrollToPrograms = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("programs-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-[#fef9f0] antialiased selection:bg-[#FF751F] selection:text-white relative overflow-x-clip font-sans">

      {/* Glow Effects in Background */}
      <div className="absolute top-[15%] left-[50%] -translate-x-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#FF751F]/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[50%] left-[5%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] bg-[#D06A4C]/3 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[75%] right-[5%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-[#FF751F]/4 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Interactive Background Canvas */}
      <InteractiveCanvas />

      {/* Header */}
      <Header variant="dark" />

      <main className="relative z-10 max-w-screen-2xl mx-auto px-4 md:px-8 py-12">

        {/* HERO SECTION */}
        <section className="min-h-[75vh] flex flex-col justify-center items-center text-center py-12 md:py-24">
          <div ref={heroRef} className={`${heroClass} max-w-4xl flex flex-col items-center`}>

            {/* Main Headline */}
            <h1 className={language === "zh" ? "w-[min(76vw,490px)] mb-9" : "w-[min(85vw,680px)] mb-9"}>
              <Wordmark hero={language} />
            </h1>

            {/* Subtext */}
            <p className="text-body-lg text-zinc-400 w-full leading-relaxed mb-12 text-center">
              {t.heroSub}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 items-center w-full sm:w-auto">
              <button
                type="button"
                onClick={handleScrollToPrograms}
                className="w-full sm:w-auto bg-[#FF751F] text-white font-semibold tracking-tight px-10 py-4 hover:bg-[#e05f10] transition-all hover:scale-105 duration-300 shadow-lg shadow-[#FF751F]/15 cursor-pointer uppercase text-xs"
              >
                {t.cta}
              </button>
              <Link href="/projects" className="w-full sm:w-auto border border-white/30 text-xs uppercase font-semibold px-10 py-4 hover:border-orange-400">
                {language === "zh" ? "查看少年作品" : "Student projects"} ↗
              </Link>
            </div>
          </div>
        </section>

        {/* IMAGE MARQUEE SECTION */}
        <section className="w-[100vw] relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] mb-24">
          <ImageMarquee
            images={[
              ...[0,1,2,3,7,8,10].flatMap((id,i) => [
                `/images/manual/2-${id}.jpg`, `/images/camp/${i+1}.webp`, `/images/camp/${i+8}.webp`,
              ]),
              "/images/camp/15.webp",
            ]}
          />
        </section>

        <Stories />
        <Activities />

        {/* CREATION FORMULA */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes formula-shimmer {
            0%, 100% { background-position: 0% center; opacity: 0.8; }
            50% { background-position: 200% center; opacity: 1; }
          }
          .formula-shimmer {
            background: linear-gradient(90deg, #ffffff 0%, #FF751F 25%, #ffffff 50%, #FF751F 75%, #ffffff 100%);
            background-size: 200% auto;
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            color: transparent;
            animation: formula-shimmer 3.5s ease-in-out infinite;
          }
        `}} />
        <section className="flex justify-center py-12 md:py-20 mb-12">
          <div className="formula-shimmer text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-center leading-tight">
            {t.formula}
          </div>
        </section>

        {/* CORE METHODOLOGY HIGHLIGHTS */}
        <section className="py-12 md:py-20 border-t border-zinc-900 bg-zinc-950/20 backdrop-blur-sm rounded-[32px] px-6 md:px-12 mb-24">
          <div ref={featuresRef} className={featuresClass}>
            <div className="mb-16 text-center">
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
                {t.philosophyTitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">

              {/* Card 1: Heart */}
              <div className="flex flex-col gap-6 p-8 rounded-[24px] bg-zinc-950/40 border border-zinc-900/80 hover:border-[#D06A4C]/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group">
                {/* Glow Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#D06A4C]/5 blur-[48px] rounded-full group-hover:bg-[#D06A4C]/10 transition-colors duration-500" />

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#D06A4C]/10 flex items-center justify-center border border-[#D06A4C]/20 group-hover:border-[#D06A4C]/40 transition-colors">
                      <MaterialIcon name="favorite" className="text-[#D06A4C] text-2xl transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <h3 className="text-xl font-bold uppercase text-white tracking-tight transition-colors duration-300 group-hover:text-[#D06A4C]">
                      {t.f1Title}
                    </h3>
                  </div>
                  <span className="text-4xl font-mono font-black text-zinc-800/60 group-hover:text-[#D06A4C] transition-colors duration-500">
                    01
                  </span>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed">
                  {t.f1Desc}
                </p>
              </div>

              {/* Card 2: Head */}
              <div className="flex flex-col gap-6 p-8 rounded-[24px] bg-zinc-950/40 border border-zinc-900/80 hover:border-[#2E8268]/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group">
                {/* Glow Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#2E8268]/5 blur-[48px] rounded-full group-hover:bg-[#2E8268]/10 transition-colors duration-500" />

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#2E8268]/10 flex items-center justify-center border border-[#2E8268]/20 group-hover:border-[#2E8268]/40 transition-colors">
                      <MaterialIcon name="psychology" className="text-[#2E8268] text-2xl transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <h3 className="text-xl font-bold uppercase text-white tracking-tight transition-colors duration-300 group-hover:text-[#2E8268]">
                      {t.f2Title}
                    </h3>
                  </div>
                  <span className="text-4xl font-mono font-black text-zinc-800/60 group-hover:text-[#2E8268] transition-colors duration-500">
                    02
                  </span>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed">
                  {t.f2Desc}
                </p>
              </div>

              {/* Card 3: Hand */}
              <div className="flex flex-col gap-6 p-8 rounded-[24px] bg-zinc-950/40 border border-zinc-900/80 hover:border-[#3D7CB5]/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group">
                {/* Glow Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#3D7CB5]/5 blur-[48px] rounded-full group-hover:bg-[#3D7CB5]/10 transition-colors duration-500" />

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#3D7CB5]/10 flex items-center justify-center border border-[#3D7CB5]/20 group-hover:border-[#3D7CB5]/40 transition-colors">
                      <MaterialIcon name="front_hand" className="text-[#3D7CB5] text-2xl transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <h3 className="text-xl font-bold uppercase text-white tracking-tight transition-colors duration-300 group-hover:text-[#3D7CB5]">
                      {t.f3Title}
                    </h3>
                  </div>
                  <span className="text-4xl font-mono font-black text-zinc-800/60 group-hover:text-[#3D7CB5] transition-colors duration-500">
                    03
                  </span>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed">
                  {t.f3Desc}
                </p>
              </div>

            </div>
          </div>
        </section>

        <Families />
        <div ref={ctaRef} className={ctaClass}><Contact codes={false} /></div>
      </main>

      {/* Footer */}
      <Footer variant="dark" />
      <button type="button" aria-haspopup="dialog" onClick={() => setChat(true)}
        className="fixed z-40 right-3 md:right-7 bottom-[max(1rem,env(safe-area-inset-bottom))] md:bottom-7 rounded-full bg-[#ff751f] text-black px-4 md:px-6 py-3 md:py-4 text-sm font-bold shadow-lg border border-black/10 hover:bg-orange-300 cursor-pointer">
        {mentorCTA[language]}
      </button>
      <RegisterModal open={chat} assistantOnly onClose={() => setChat(false)} />

    </div>
  );
}

