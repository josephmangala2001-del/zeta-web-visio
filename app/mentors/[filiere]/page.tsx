import { DEFAULT_LANG, isLang } from "../../i18n";
import { notFound } from "next/navigation";
import { filiereOrder, type FiliereId } from "../coaches";
import { getLiveCoaches } from "../liveCoaches";
import MentorsPage from "../MentorsPage";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ filiere: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { filiere } = await params;
  const { lang } = await searchParams;
  if (!filiereOrder.includes(filiere as FiliereId)) notFound();
  return <MentorsPage coaches={await getLiveCoaches(filiere as FiliereId)} filiere={filiere as FiliereId} initialLang={isLang(lang) ? lang : DEFAULT_LANG} />;
}
