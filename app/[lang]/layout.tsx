import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ChatWidget } from "@/app/components/chat-widget";
import type { Locale } from "@/app/lib/site-data";

const locales: Locale[] = ["ar", "en"];

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "ar" && lang !== "en") notFound();

  return (
    <div className="locale-root" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      {children}
      <ChatWidget lang={lang} />
    </div>
  );
}
