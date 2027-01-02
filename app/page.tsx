import { DEFAULT_LANG, isLang } from "./i18n";
import HomePage from "./HomePage";

const metadataEn = {
  title: "Zeeta, the interview from both sides of the table",
  description: "An app to prepare your interviews with professionals, and a headhunting firm in finance, tech and consulting.",
};

const metadataFr = {
  title: "Zeeta, l’entretien des deux côtés de la table",
  description: "Une application pour préparer vos entretiens avec des professionnels, et un cabinet de chasseurs de têtes en finance, tech et conseil.",
};

type Props = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: Props) {
  const { lang } = await searchParams;
  return <HomePage initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
