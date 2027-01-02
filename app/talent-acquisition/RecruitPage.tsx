"use client";

import Link from "next/link";
import styles from "../talent.module.css";
import SiteShell from "../../components/site/SiteShell";
import Crowd from "../../components/talent/Crowd";
import { TeamScene } from "../../components/talent/HeroScenes";
import { useSiteLang } from "../useSiteLang";
import { talentCopy } from "../locales/talent";
import type { Lang } from "../i18n";

export default function RecruitPage({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useSiteLang(initialLang);
  const c = talentCopy[lang];
  const r = c.recruit;
  const contact = `/contact?sujet=recrutement${lang === "en" ? "" : `&lang=${lang}`}`;

  return (
    <SiteShell lang={lang} onLangChange={setLang}>
      <section className={`${styles.hero} ${styles.red}`}>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div className={styles.heroText}>
          <h1>{r.title}</h1>
          <p>{r.text}</p>
          <Link href={contact} className={styles.buttonLight}>{r.cta}</Link>
          </div>
          <TeamScene />
        </div>
      </section>

      <section className={styles.blush}>
        <div className={styles.wrap}>
          <Crowd c={c} detailed />
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.block}`}>
        <h2>{r.methodTitle}</h2>
        <ol className={styles.method}>
          {r.method.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.rose}>
        <div className={`${styles.wrap} ${styles.two}`}>
          <h2>{r.callTitle}</h2>
          <ul className={styles.list}>
            {r.call.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.block} ${styles.two}`}>
        <h2>{r.rulesTitle}</h2>
        <dl className={styles.defs}>
          {r.rules.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${styles.red} ${styles.close}`}>
        <div className={styles.wrap}>
          <h2>{r.secretTitle}</h2>
          <p>{r.secretText}</p>
          <Link href={contact} className={styles.buttonLight}>{r.contact}</Link>
        </div>
      </section>
    </SiteShell>
  );
}
