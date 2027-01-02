"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./appTour.module.css";
import { screenSrc } from "../../app/screens";
import { translations } from "../../app/translations";
import { langQuery, type Lang } from "../../app/i18n";

const screens = ["connexion", "recherche-mentors", "profil-mentor", "gerer-seance"];

/* The app in one phone: each step of the list shows its own screen. */
export default function AppTour({ lang, title, text, cta }: { lang: Lang; title: string; text: string; cta: string }) {
  const [step, setStep] = useState(1);
  const items = translations[lang].app.screens;
  return (
    <div className={styles.tour}>
      <div>
        <h2>{title}</h2>
        <p className={styles.lead}>{text}</p>
        <div className={styles.steps}>
          {items.map((s, i) => (
            <button key={s.title} type="button" aria-pressed={step === i} onClick={() => setStep(i)}>
              <strong>{s.title}</strong>
              <span>{s.desc}</span>
            </button>
          ))}
        </div>
        <Link href={`/application${langQuery(lang)}`} className={styles.cta}>
          {cta}
        </Link>
      </div>
      <div className={styles.phone}>
        {screens.map((name, i) => (
          <img key={name} src={screenSrc(name, lang)} alt={i === step ? items[i].title : ""} aria-hidden={i !== step} className={i === step ? styles.on : undefined} width={828} height={1792} />
        ))}
      </div>
    </div>
  );
}
