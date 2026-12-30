import { DEFAULT_LANG, isLang } from "../i18n";
import { getShowcase } from "../mentors/liveCoaches";
import BecomeMentorPage from "./BecomeMentorPage";

const metadataEn = {
  title: "Become a mentor — Zeeta",
  description: "Run video mock interviews for candidates aiming for your job. You set your rate and your hours.",
};

const metadataFr = {
  title: "Devenir mentor — Zeeta",
  description: "Faites passer des simulations d'entretien en visio aux candidats qui visent votre poste. Vous fixez votre tarif et vos horaires.",
};

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <BecomeMentorPage showcase={await getShowcase()} initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
