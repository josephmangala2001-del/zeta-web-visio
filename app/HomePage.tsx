"use client";

import Link from "next/link";
import styles from "./home.module.css";
import SiteShell from "../components/site/SiteShell";
import TableScene from "../components/talent/TableScene";
import Crowd from "../components/talent/Crowd";
import AppTour from "../components/talent/AppTour";
import { useSiteLang } from "./useSiteLang";
import { translations } from "./translations";
import { pagesCopy } from "./locales";
import { talentCopy } from "./locales/talent";
import { langQuery, type Lang } from "./i18n";

export default function HomePage({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useSiteLang(initialLang);
  const c = talentCopy[lang];
  const h = c.home;
  const t = translations[lang];
  const about = pagesCopy[lang].about;
  const q = langQuery(lang);

  const seats = [
    { href: `/application${q}#filieres`, title: h.seats.prep, text: about.candidates.desc },
    { href: `/devenir-mentor${q}`, title: h.seats.mentor, text: about.mentors.desc },
    { href: `/carrieres${q}`, title: h.seats.job, text: c.jobs.text },
    { href: `/talent-acquisition${q}`, title: h.seats.recruit, text: c.recruit.text },
  ];

  return (
    <SiteShell lang={lang} onLangChange={setLang}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1>
            {h.title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <p>{h.lead}</p>
        </div>

        {/* Left to right in every language: the drawing and the two halves of the table must match. */}
        <div className={styles.room} dir="ltr">
          <TableScene alt={h.sceneAlt} lang={lang} />
          <div className={styles.table}>
            {[
              { side: h.left, href: `/application${q}` },
              { side: h.right, href: `/talent-acquisition${q}` },
            ].map(({ side, href }) => (
              <div key={href} className={styles.place} dir="auto">
                <h2>{side.title}</h2>
                <p>{side.text}</p>
                <Link href={href} className={styles.button}>
                  {side.cta}
                </Link>
              </div>
            ))}
          </div>
          <div className={styles.legs} aria-hidden="true" />
        </div>
      </section>

      <section className={styles.app}>
        <div className={styles.wrap}>
          <AppTour lang={lang} title={t.hero.title.join(" ")} text={t.hero.subtitle} cta={h.left.cta} />
        </div>
      </section>

      <section className={styles.cabinet}>
        <div className={styles.wrap}>
          <div className={styles.cabinetHead}>
            <h2>
              {h.crowdTitle.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </h2>
            <p>{h.crowdText}</p>
          </div>
          <Crowd c={c} />
          <Link href={`/talent-acquisition${q}`} className={styles.buttonLight}>
            {h.crowdCta}
          </Link>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.where}`}>
        <h2>{h.where}</h2>
        <ul>
          {seats.map((s) => (
            <li key={s.href}>
              <Link href={s.href}>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
