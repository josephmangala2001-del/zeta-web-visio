import { DEFAULT_LANG, isLang } from "../i18n";
import LegalPage from "../legal/LegalPage";
import { mentionsLegales } from "../legal/documents";

const metadataEn = {
  title: "Legal notice — Zeeta",
  description: "Publisher, host and intellectual property of the Zeeta website.",
};

const metadataFr = {
  title: "Mentions légales — Zeeta",
  description: "Éditeur, hébergeur et propriété intellectuelle du site Zeeta.",
};

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <LegalPage doc={mentionsLegales} kind="mentions" initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
