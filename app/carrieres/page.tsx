import { DEFAULT_LANG, isLang } from "../i18n";
import JobsPage from "./JobsPage";

const metadataEn = {
  title: "Find a job with Zeeta",
  description: "Front office, middle office, back office, developers, business analysts, IT support, sales and consultants: tell us about your next job.",
};

const metadataFr = {
  title: "Trouver un poste avec Zeeta",
  description: "Front office, middle office, back office, développeurs, business analysts, support IT, sales et consultants : parlez-nous de votre prochain poste.",
};

type Props = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: Props) {
  const { lang } = await searchParams;
  return <JobsPage initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
