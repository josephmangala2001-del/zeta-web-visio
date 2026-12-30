import { DEFAULT_LANG, isLang } from "../i18n";
import ContactPage from "./ContactPage";

const metadataEn = {
  title: "Contact — Zeeta",
  description: "A question about a session, your mentor profile or a partnership? Write to the Zeeta team.",
};

const metadataFr = {
  title: "Contact — Zeeta",
  description: "Une question sur une séance, votre profil mentor ou un partenariat ? Écrivez à l'équipe Zeeta.",
};

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return (await searchParams).lang === "fr" ? metadataFr : metadataEn;
}

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <ContactPage initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
