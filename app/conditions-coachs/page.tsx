import { DEFAULT_LANG, isLang } from "../i18n";
import LegalPage from "../legal/LegalPage";
import { conditionsCoachs } from "../legal/documents";

const metadataEn = {
  title: "Mentor terms — Zeeta",
  description: "Terms that apply to mentors on Zeeta: status, sessions, pay and payouts.",
};

const metadataFr = {
  title: "Conditions coachs — Zeeta",
  description: "Conditions applicables aux coachs sur Zeeta : statut, séances, rémunération et virements.",
};

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <LegalPage doc={conditionsCoachs} kind="coachTerms" initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
