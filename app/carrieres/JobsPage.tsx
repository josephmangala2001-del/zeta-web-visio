"use client";

import Link from "next/link";
import styles from "../talent.module.css";
import SiteShell from "../../components/site/SiteShell";
import { CareerScene } from "../../components/talent/HeroScenes";
import { useSiteLang } from "../useSiteLang";
import { talentCopy } from "../locales/talent";
import { langQuery, type Lang } from "../i18n";

export default function JobsPage({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useSiteLang(initialLang);
  const c = talentCopy[lang];
  const j = c.jobs;
  const contact = `/contact?sujet=candidature${lang === "en" ? "" : `&lang=${lang}`}`;

  return (
    <SiteShell lang={lang} onLangChange={setLang}>
      <section className={`${styles.hero} ${styles.rose}`}>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div className={styles.heroText}>
          <h1>{j.title}</h1>
          <p>{j.text}</p>
          <Link href={contact} className={styles.button}>{j.cta}</Link>
          </div>
          <CareerScene />
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.block} ${styles.two}`}>
        <h2>{j.expectTitle}</h2>
        <dl className={styles.defs}>
          {j.expect.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.wine}>
        <div className={`${styles.wrap} ${styles.two}`}>
          <h2>{j.offersTitle}</h2>
          <div>
            <p className={styles.big}>{j.offersEmpty}</p>
            <Link href={contact} className={styles.buttonLight}>{j.cta}</Link>
          </div>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.block} ${styles.two}`}>
        <h2>{j.faqTitle}</h2>
        <div className={styles.faq}>
          {j.faq.map(([question, answer], i) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>
                {answer}
                {i === j.faq.length - 1 && (
                  <>
                    {" "}
                    <Link href={`/confidentialite${langQuery(lang)}#recrutement`}>{j.privacyLink}</Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className={`${styles.rose} ${styles.close}`}>
        <div className={styles.wrap}>
          <h2>{j.talkTitle}</h2>
          <p>{j.talkText}</p>
          <Link href={contact} className={styles.button}>{c.recruit.contact}</Link>
        </div>
      </section>
    </SiteShell>
  );
}
