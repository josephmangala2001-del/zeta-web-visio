import type { Lang } from "../../i18n";
import fr from "./fr.json";
import en from "./en.json";
import zh from "./zh.json";
import hi from "./hi.json";
import es from "./es.json";
import ar from "./ar.json";
import pt from "./pt.json";
import ru from "./ru.json";

/* Copy of the two-sided home page and of the talent acquisition pages. French is the source. */
export type TalentCopy = typeof fr;

export const talentCopy: Record<Lang, TalentCopy> = { fr, en, zh, hi, es, ar, pt, ru };

export const poleIds = ["markets", "corporate", "tech", "consulting"] as const;
export type PoleId = (typeof poleIds)[number];

export const profileIds = ["front", "sales", "middle", "back", "ba", "dev", "support", "conseil"] as const;
export type ProfileId = (typeof profileIds)[number];
