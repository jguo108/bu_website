import type { Metadata } from "next";
import { cookies } from "next/headers";
import { RegisterProvider } from "@/components/RegisterProvider";
import { LanguageProvider } from "@/lib/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "未知边界 Boundary Unknown | 少年创业社区",
  description:
    "未知边界少年创业社区，陪孩子用 AI 制作原型、研究市场、寻找第一批用户。Explore Innovathon, Youth Incubator and Founders’ Academy.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const initialLang = cookieStore.get("language")?.value === "en" ? "en" : "zh";

  return (
    <html lang={initialLang} className="light">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&family=Lora:ital,wght@0,400..700;1,400..700&family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&family=JetBrains+Mono:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen">
        <LanguageProvider initialLanguage={initialLang}>
          <RegisterProvider>{children}</RegisterProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

