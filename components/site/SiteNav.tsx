"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./siteNav.module.css";
import LangSelect from "./LangSelect";
import { langQuery, type Lang } from "../../app/i18n";
import { translations } from "../../app/translations";
import { talentCopy } from "../../app/locales/talent";

/* Laid out like the table of the home page: candidates on one side of the logo, companies and
   jobs on the other. Below 1280px both sides fold into a menu opened from the toggle. */
export default function SiteNav({ lang, onLangChange, onDownload }: { lang: Lang; onLangChange: (lang: Lang) => void; onDownload: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const path = usePathname();
  const t = translations[lang];
  const c = talentCopy[lang].nav;
  const q = langQuery(lang);
  const close = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const sides = [
    {
      title: c.candidate,
      links: [
        { href: `/application${q}`, label: c.app, on: path === "/application" },
        { href: `/application${q}#filieres`, label: t.nav.findMentor, on: path.startsWith("/mentors") },
        { href: `/devenir-mentor${q}`, label: t.nav.becomeMentor, on: path === "/devenir-mentor" },
      ],
    },
    {
      title: c.cabinet,
      links: [
        { href: `/talent-acquisition${q}`, label: c.cabinet, short: c.recruit, on: path === "/talent-acquisition" },
        { href: `/carrieres${q}`, label: c.jobs, on: path === "/carrieres" },
        { href: `/contact${q}`, label: t.footer.contact, on: path === "/contact" },
      ],
    },
  ];

  return (
    <header style={{ viewTransitionName: "site-nav" }} className={styles.header}>
      <nav className={styles.nav} aria-label={t.nav.menu}>
        <Link href={`/${q}`} aria-label="Zeeta" className={styles.logo} onClick={close} />
        <div id="site-menu" className={`${styles.sides} ${menuOpen ? styles.open : ""}`}>
          {sides.map((side, i) => (
            <div key={i} className={styles.side}>
              <p>{side.title}</p>
              {side.links.map((l) => (
                <Link key={l.href} href={l.href} onClick={close} aria-current={l.on ? "page" : undefined}>
                  {menuOpen && "short" in l ? l.short : l.label}
                </Link>
              ))}
            </div>
          ))}
          <button
            type="button"
            className={styles.download}
            onClick={() => {
              close();
              onDownload();
            }}
          >
            {t.nav.download}
          </button>
        </div>
        <div className={styles.actions}>
          <LangSelect lang={lang} onChange={onLangChange} label={t.nav.language} />
          <button type="button" className={styles.toggle} aria-expanded={menuOpen} aria-controls="site-menu" aria-label={t.nav.menu} onClick={() => setMenuOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
