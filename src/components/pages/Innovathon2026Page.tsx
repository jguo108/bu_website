"use client";

import Link from "next/link";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { Contact, Stories, wrap, heading, eyebrow } from "../Programs";
import { RegisterButton } from "../RegisterButton";
import { useLanguage } from "@/lib/LanguageContext";

export function Innovathon2026Page() {
  const zh = useLanguage().language === "zh";
  return <>
    <Header variant="white" />
    <main>
      <section className={wrap}>
        <p className={eyebrow}>INNOVATHON / SUMMER 2026</p>
        <h1 className={heading}>{zh ? "2026 暑期少年创客松回顾" : "Summer 2026 Innovathon recap"}</h1>
        <p>{zh ? "本期已结束。往期营期为 7 月 5–10 日、8 月 2–7 日。" : "These sessions have ended. Past dates were July 5–10 and August 2–7."}</p>
        <div className="flex gap-6 items-center mt-8 flex-wrap">
          <RegisterButton className="bg-black text-white px-6 py-3 rounded-full cursor-pointer">{zh ? "咨询下一期" : "Ask about the next session"}</RegisterButton>
          <Link href="/programs/camps/timetable">{zh ? "往期课表" : "Past schedule"} ↗</Link>
          <Link href="/programs/camps">{zh ? "少年创客松介绍" : "About Innovathon"} ↗</Link>
        </div>
      </section>
      <Stories camp summerOnly />
    </main>
    <Contact />
    <Footer />
  </>;
}
