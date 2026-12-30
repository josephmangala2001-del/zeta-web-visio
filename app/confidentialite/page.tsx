import { DEFAULT_LANG, isLang } from "../i18n";
import LegalPage from "../legal/LegalPage";
import { confidentialite } from "../legal/documents";

const metadataEn = {
  title: "Privacy policy — Zeeta",
  description: "Personal data collected by Zeeta, purposes, retention periods and your rights.",
};

const metadataFr = {
  title: "Politique de confidentialité — Zeeta",
  description: "Données personnelles collectées par Zeeta, finalités, durées de conservation et droits.",
};

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <LegalPage doc={confidentialite} kind="privacy" initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
