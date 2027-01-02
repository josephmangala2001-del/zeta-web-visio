import { DEFAULT_LANG, isLang } from "../i18n";
import RecruitPage from "./RecruitPage";

const metadataEn = {
  title: "Talent acquisition by Zeeta",
  description: "Headhunting in capital markets, corporate finance, tech and consulting.",
};

const metadataFr = {
  title: "Talent acquisition par Zeeta",
  description: "Chasseurs de têtes en finance de marché, corporate finance, tech et conseil.",
};

type Props = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: Props) {
  const { lang } = await searchParams;
  return <RecruitPage initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
