import { DEFAULT_LANG, isLang } from "../i18n";
import ApplicationPage from "./ApplicationPage";

const metadataEn = {
  title: "The Zeeta app",
  description: "Practice over video with professionals from banking, consulting and tech. A written report after every session.",
};

const metadataFr = {
  title: "L’application Zeeta",
  description: "Simulations d’entretien en visio avec des professionnels de la banque, du conseil et de la tech. Un compte-rendu écrit après chaque séance.",
};

type Props = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: Props) {
  const { lang } = await searchParams;
  return <ApplicationPage initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
