/* Vrais coachs de l'app, lus côté serveur dans le catalogue public Supabase
   (mêmes sources que DataContext dans zetaaa : table coaches + RPC public_profiles).
   Les photos sont floutées ici : le navigateur ne reçoit ni l'originale ni son URL. */
import { unstable_cache } from "next/cache";
import sharp from "sharp";
import type { FiliereId } from "./coaches";

export type LiveCoach = {
  id: string;
  name: string;
  /** Vignette floutée, en data URI. */
  photo: string;
  title: string;
  price: number;
  city: string;
  country: string;
  specialties: string[];
  bio: string;
  rating: number;
  reviews: number;
  verified: boolean;
  experiences: { company: string; domain?: string; date?: string }[];
  filieres: FiliereId[];
};

type Row = {
  id: string;
  name: string | null;
  title: string | null;
  category: string | null;
  subcategory: string | null;
  rating: number | null;
  reviews: number | null;
  price: string | null;
  location: string | null;
  avatar_url: string | null;
  specialties: string[] | null;
  identity_verified: boolean | null;
  coach_experiences: { company: string; role: string | null; date: string | null }[] | null;
};

// Liste explicite : la migration 20261228000002 de l'app retirera « * » aux visiteurs.
const COLUMNS =
  "id,name,title,category,subcategory,rating,reviews,price,location,avatar_url,specialties,identity_verified,coach_experiences(company,role,date)";

/* Comptes créés pour tester l'app (« Final Test », « Avatar Fix », « Coach Invité »…). */
const TEST_NAME = /(^|\s)(test|avatar|invité)(\s|$)/i;

const FILIERE_RULES: [FiliereId, RegExp][] = [
  ["ma", /m&a|fusion|investment bank|\b[de]cm\b/i],
  ["trading", /trad(er|ing)|broker|quant|finance de marché/i],
  ["consulting", /consult|conseil/i],
  ["tech", /technolog|\btech\b|software|développeu|developer|product manager|\bdata\b/i],
  ["pe", /private equity|venture|\blbo\b/i],
  ["audit", /audit|transaction services|controller|contrôleu/i],
];

const DOMAINS: Record<string, string> = {
  "amazon": "amazon.com",
  "auchan": "auchan.fr",
  "bnp paribas": "bnpparibas.com",
  "caceis": "caceis.com",
  "goldman sachs": "goldmansachs.com",
  "google": "google.com",
  "kkr": "kkr.com",
  "natixis": "cib.natixis.com",
};

async function blurredPhoto(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const out = await sharp(Buffer.from(await res.arrayBuffer()))
      .rotate()
      .resize(32, 32, { fit: "cover" })
      .blur(1.5)
      .webp({ quality: 70 })
      .toBuffer();
    return `data:image/webp;base64,${out.toString("base64")}`;
  } catch {
    return null;
  }
}

async function loadCoaches(): Promise<LiveCoach[]> {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const call = async (path: string, body?: object) => {
    const res = await fetch(`${base}/rest/v1/${path}`, {
      method: body ? "POST" : "GET",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Supabase ${path.split("?")[0]}: ${res.status}`);
    return res.json();
  };

  const rows: Row[] = await call(`coaches?select=${COLUMNS}&order=rating.desc`);
  const profiles: { id: string; coach_extra: string | null }[] = await call("rpc/public_profiles", { p_ids: rows.map((r) => r.id) });
  const extras = new Map<string, { bio?: string; profilPublic?: boolean }>();
  for (const p of profiles) {
    try {
      extras.set(p.id, JSON.parse(p.coach_extra ?? "{}") ?? {});
    } catch {
      /* fiche sans complément lisible */
    }
  }

  const result = await Promise.all(
    rows.map(async (r): Promise<LiveCoach | null> => {
      const name = (r.name ?? "").trim().replace(/\s+/g, " ").replace(/(^|\s)\p{Ll}/gu, (m) => m.toUpperCase());
      const price = parseInt(r.price ?? "", 10);
      const extra = extras.get(r.id);
      // Fiche incomplète (« Mentor » est le nom par défaut), masquée par le coach, ou compte de test.
      if (!name || name === "Mentor" || TEST_NAME.test(name) || !r.title || !price) return null;
      if (!extra || extra.profilPublic === false) return null;
      // Certaines anciennes fiches pointent vers un fichier resté sur le téléphone.
      if (!r.avatar_url?.startsWith(`${base}/storage/`)) return null;
      const photo = await blurredPhoto(r.avatar_url);
      if (!photo) return null;

      const xp = r.coach_experiences ?? [];
      const haystack = [r.title, r.category, r.subcategory, ...xp.map((x) => x.role)].filter(Boolean).join(" | ");
      const [city, ...rest] = (r.location ?? "").split(",").map((s) => s.trim());
      return {
        id: r.id,
        name,
        photo,
        title: r.title,
        price,
        city,
        country: rest.join(", "),
        specialties: r.specialties ?? [],
        bio: extra.bio?.trim() ?? "",
        rating: r.rating ?? 0,
        reviews: r.reviews ?? 0,
        verified: !!r.identity_verified,
        experiences: xp.map((x) => ({ company: x.company, domain: DOMAINS[x.company.trim().toLowerCase()], date: x.date ?? undefined })),
        filieres: FILIERE_RULES.filter(([, re]) => re.test(haystack)).map(([id]) => id),
      };
    }),
  );
  return result.filter((c) => c !== null);
}

const cachedCoaches = unstable_cache(loadCoaches, ["live-coaches-v2"], { revalidate: 600 });

export async function getLiveCoaches(filiere: FiliereId): Promise<LiveCoach[]> {
  try {
    return (await cachedCoaches()).filter((c) => c.filieres.includes(filiere));
  } catch (e) {
    console.error("Catalogue des mentors indisponible :", e);
    return [];
  }
}
