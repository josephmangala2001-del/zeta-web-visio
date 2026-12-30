import { isLang } from "../i18n";
import { getShowcase } from "../mentors/liveCoaches";
import BecomeMentorPage from "./BecomeMentorPage";

export const metadata = {
  title: "Devenir mentor — Zeeta",
  description: "Faites passer des simulations d'entretien en visio aux candidats qui visent votre poste. Vous fixez votre tarif et vos horaires.",
};

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <BecomeMentorPage showcase={await getShowcase()} initialLang={isLang(lang) ? lang : "fr"} />;
}
