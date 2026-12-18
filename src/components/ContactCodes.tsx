import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export function ContactCodes({ assistantOnly = false }: { assistantOnly?: boolean }) {
  const { language, t } = useLanguage();
  const labels = [t("register.official"), language === "zh" ? "小红书" : "Xiaohongshu", t("register.assistant")];
  return <div className={assistantOnly ? "flex justify-center" : "mx-auto max-w-2xl grid sm:grid-cols-3 gap-5"}>
    {(assistantOnly ? [2] : [2,0,1]).map(index => (
      <figure key={index} className="text-center flex flex-col items-center">
        <Image src={`/images/manual/12-${index}.svg`} alt={labels[index]} width={assistantOnly ? 240 : 164} height={assistantOnly ? 240 : 164} className="rounded-xl bg-white" />
        <figcaption className="text-sm font-bold mt-3">{labels[index]}</figcaption>
      </figure>
    ))}
  </div>;
}
