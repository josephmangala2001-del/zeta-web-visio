"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import styles from "./mentors.module.css";
import SiteNav from "../../components/site/SiteNav";
import SiteFooter from "../../components/site/SiteFooter";
import { translations } from "../translations";
import { formatPrice, langQuery as toLangQuery, type Lang } from "../i18n";
import { mentorsCopy } from "../locales";
import { useSiteLang } from "../useSiteLang";
import { filiereOrder, type FiliereId } from "./coaches";
import type { LiveCoach } from "./liveCoaches";

type Sort = "relevance" | "priceAsc" | "priceDesc" | "rating";
type PriceRange = "all" | "low" | "mid" | "high";

/* The arrow from the "a" of the Zeeta wordmark, same as the landing page. */
function ZArrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12.5h12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M12.5 5.5 22 12.5l-9.5 7z" fill="currentColor" />
    </svg>
  );
}

function VerifiedBadge({ label }: { label: string }) {
  return (
    <svg className={styles.verified} viewBox="0 0 24 24" role="img" aria-label={label}>
      <path
        fill="currentColor"
        d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12zm-12.91 4.72l-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z"
      />
    </svg>
  );
}

/* Same muted palette and monogram rule as the app's CompanyLogo. */
const MONOGRAM_COLORS = ["#B45309", "#B91C1C", "#7C3AED", "#1D4ED8", "#0F766E", "#4D7C0F", "#A21CAF", "#0E7490"];

function CompanyLogo({ xp }: { xp: LiveCoach["experiences"][number] }) {
  if (xp.domain) {
    return (
      <span className={styles.logo}>
        <img src={`https://www.google.com/s2/favicons?domain=${xp.domain}&sz=128`} alt="" loading="lazy" />
      </span>
    );
  }
  let hash = 0;
  for (let i = 0; i < xp.company.length; i++) hash = (hash * 31 + xp.company.charCodeAt(i)) | 0;
  const words = xp.company.replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean);
  const initials = words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? "?").slice(0, 2);
  return (
    <span className={styles.logo} style={{ background: MONOGRAM_COLORS[Math.abs(hash) % MONOGRAM_COLORS.length] }}>
      <span className={styles.monogram}>{initials.toUpperCase()}</span>
    </span>
  );
}

type Pending = { coach: LiveCoach; kind: "book" | "message" } | { coach?: undefined; kind: "download" } | null;

function CoachCard({
  coach,
  lang,
  favorite,
  onFavorite,
  onAction,
}: {
  coach: LiveCoach;
  lang: Lang;
  favorite: boolean;
  onFavorite: () => void;
  onAction: (kind: "book" | "message") => void;
}) {
  const u = mentorsCopy[lang];

  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        <img src={coach.photo} alt={coach.name} loading="lazy" />
      </div>

      <div className={styles.main}>
        <h2 className={styles.name}>
          {coach.name}
          {coach.verified && <VerifiedBadge label={u.verified} />}
        </h2>
        <p className={styles.role}>{coach.title}</p>
        <ul className={styles.tags}>
          {coach.specialties.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {coach.bio && <p className={styles.bio}>{coach.bio}</p>}
        <ul className={styles.xp}>
          {coach.experiences.map((x) => (
            <li key={x.company}>
              <CompanyLogo xp={x} />
              <span className={styles.xpCompany}>{x.company}</span>
              <span className={styles.xpDate}>
                {x.date}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <aside className={styles.side}>
        <button
          type="button"
          className={`${styles.heart} ${favorite ? styles.heartOn : ""}`}
          aria-pressed={favorite}
          aria-label={u.favorite}
          onClick={onFavorite}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" />
          </svg>
        </button>
        <p className={styles.price}>
          {formatPrice(coach.price, lang)}
          <span>{u.perHour}</span>
        </p>
        <p className={styles.session}>{u.session}</p>
        <dl className={styles.stats}>
          {coach.reviews > 0 && (
            <div>
              <dt>
                {coach.rating.toFixed(1)}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                </svg>
              </dt>
              <dd>{u.reviews(coach.reviews)}</dd>
            </div>
          )}
          <div>
            <dt>
              <svg className={styles.pin} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
              </svg>
              {coach.city}
            </dt>
            <dd>{coach.country}</dd>
          </div>
        </dl>
        <button type="button" className={styles.btnPrimary} onClick={() => onAction("book")}>
          {u.book}
        </button>
        <button type="button" className={styles.btnGhost} onClick={() => onAction("message")}>
          {u.message}
        </button>
      </aside>
    </article>
  );
}

export default function MentorsPage({ filiere, coaches, initialLang }: { filiere: FiliereId; coaches: LiveCoach[]; initialLang: Lang }) {
  const [lang, setLang] = useSiteLang(initialLang);
  const [query, setQuery] = useState("");
  const [price, setPrice] = useState<PriceRange>("all");
  const [country, setCountry] = useState("all");
  const [sort, setSort] = useState<Sort>("relevance");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [pending, setPending] = useState<Pending>(null);

  const u = mentorsCopy[lang];
  const t = translations[lang];
  const item = t.catalog.items.find((i) => i.id === filiere)!;
  const langQuery = toLangQuery(lang);

  useEffect(() => {
    if (!pending) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPending(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pending]);

  const countries = useMemo(() => [...new Set(coaches.map((c) => c.country).filter(Boolean))].sort(), [coaches]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = coaches.filter((c) => {
      if (q) {
        const haystack = [c.name, c.title, c.city, ...c.specialties, ...c.experiences.map((x) => x.company)].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (price === "low" && c.price >= 60) return false;
      if (price === "mid" && (c.price < 60 || c.price > 80)) return false;
      if (price === "high" && c.price <= 80) return false;
      if (country !== "all" && c.country !== country) return false;
      return true;
    });
    const sorters: Record<Sort, (a: LiveCoach, b: LiveCoach) => number> = {
      relevance: (a, b) => b.rating * Math.log(b.reviews + 1) - a.rating * Math.log(a.reviews + 1),
      priceAsc: (a, b) => a.price - b.price,
      priceDesc: (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    };
    return [...filtered].sort(sorters[sort]);
  }, [coaches, query, price, country, sort]);

  const resetFilters = () => {
    setQuery("");
    setPrice("all");
    setCountry("all");
  };

  const toggleFavorite = (n: string) =>
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });

  const firstName = pending?.coach?.name.split(" ")[0] ?? "";

  return (
    <div className={styles.page}>
      {/* ─── NAVBAR ─── */}
      <SiteNav lang={lang} onLangChange={setLang} active="find" onDownload={() => setPending({ kind: "download" })} />

      <main className={styles.content}>
        {/* ─── TITLE ─── */}
        <section className={styles.hero}>
          <Link href={`/${langQuery}#filieres`} className={styles.back}>
            <ZArrow className={styles.backArrow} />
            {u.back}
          </Link>
          <h1 className={styles.h1}>
            {u.titlePrefix} <span>{item.title}</span>
          </h1>
          <p className={styles.lead}>{item.desc}</p>
          <ul className={styles.filieres} aria-label={t.footer.tracks}>
            {filiereOrder.map((id) => {
              const f = t.catalog.items.find((i) => i.id === id)!;
              return (
                <li key={id}>
                  <Link
                    href={`/mentors/${id}${langQuery}`}
                    className={`${styles.filierePill} ${id === filiere ? styles.filierePillActive : ""}`}
                    aria-current={id === filiere ? "page" : undefined}
                  >
                    {f.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ─── FILTERS ─── */}
        <div className={styles.filters}>
          <label className={styles.searchField}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4.5 4.5" />
            </svg>
            <span className={styles.srOnly}>{u.search}</span>
            <input type="search" placeholder={u.search} value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <select className={styles.select} value={price} onChange={(e) => setPrice(e.target.value as PriceRange)} aria-label={u.price.all}>
            {(Object.keys(u.price) as PriceRange[]).map((k) => (
              <option key={k} value={k}>{u.price[k]}</option>
            ))}
          </select>
          <select className={styles.select} value={country} onChange={(e) => setCountry(e.target.value)} aria-label={u.allCountries}>
            <option value="all">{u.allCountries}</option>
            {countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className={styles.listHead}>
          <p className={styles.count}>{u.count(list.length)}</p>
          <select className={styles.sort} value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label={u.sortLabel}>
            {(Object.keys(u.sort) as Sort[]).map((k) => (
              <option key={k} value={k}>{u.sort[k]}</option>
            ))}
          </select>
        </div>

        {/* ─── LIST ─── */}
        {list.length > 0 ? (
          <ul className={styles.list}>
            {list.map((c) => (
              <li key={c.id}>
                <CoachCard
                  coach={c}
                  lang={lang}
                  favorite={favorites.has(c.id)}
                  onFavorite={() => toggleFavorite(c.id)}
                  onAction={(kind) => setPending({ coach: c, kind })}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <p>{coaches.length > 0 ? u.empty : u.emptyTrack}</p>
            {coaches.length > 0 && (
              <button type="button" className={styles.btnGhost} onClick={resetFilters}>
                {u.reset}
              </button>
            )}
          </div>
        )}
      </main>

      <SiteFooter lang={lang} />

      {/* ─── CONTINUE IN THE APP ─── */}
      {pending && (
        <div className={styles.overlay} onClick={() => setPending(null)}>
          <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="continue-title" onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.modalClose} onClick={() => setPending(null)} aria-label={u.close} autoFocus>
              ✕
            </button>
            {pending.coach && <span className={styles.modalAvatar}><img src={pending.coach.photo} alt="" /></span>}
            <h2 className={styles.modalTitle} id="continue-title">
              {pending.kind === "download" ? u.download : pending.kind === "book" ? u.modalBook(firstName) : u.modalMessage(firstName)}
            </h2>
            <p className={styles.modalSub}>{pending.kind === "download" ? u.downloadSub : u.modalSub}</p>
            <div className={styles.qrGrid}>
              {[
                { badge: "/app-store-badge.svg", alt: "App Store", url: "https://apps.apple.com" },
                { badge: "/google-play-badge.svg", alt: "Google Play", url: "https://play.google.com" },
              ].map((s) => (
                <div key={s.alt} className={styles.qrItem}>
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(s.url)}&color=160f0f&bgcolor=ffffff&qzone=1`}
                    alt={`QR code ${s.alt}`}
                    width={150}
                    height={150}
                  />
                  <img src={s.badge} alt={s.alt} className={styles.qrBadge} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
