import { DEFAULT_LANG, isLang } from "../i18n";
import { getShowcase } from "../mentors/liveCoaches";
import AboutPage from "./AboutPage";

const metadataEn = {
  title: "About — Zeeta",
  description: "Zeeta connects candidates with banking, consulting and tech professionals for video mock interviews.",
};

const metadataFr = {
  title: "À propos — Zeeta",
  description: "Zeeta met en relation les candidats avec des professionnels de la banque, du conseil et de la tech pour des simulations d'entretien en visio.",
};

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <AboutPage showcase={await getShowcase()} initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
