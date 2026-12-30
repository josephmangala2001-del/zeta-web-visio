import { DEFAULT_LANG, isLang } from "../i18n";
import LegalPage from "../legal/LegalPage";
import { cgu } from "../legal/documents";

const metadataEn = {
  title: "Terms of use — Zeeta",
  description: "Rules for using the Zeeta website and app.",
};

const metadataFr = {
  title: "Conditions générales d'utilisation — Zeeta",
  description: "Règles d'utilisation du site et de l'application Zeeta.",
};

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <LegalPage doc={cgu} kind="terms" initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
