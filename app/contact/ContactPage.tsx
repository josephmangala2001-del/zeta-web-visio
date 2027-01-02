"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./contact.module.css";
import SiteShell from "../../components/site/SiteShell";
import { useSiteLang } from "../useSiteLang";
import { pagesCopy } from "../locales";
import { talentCopy } from "../locales/talent";
import { langQuery, type Lang } from "../i18n";

const EMAIL = "contact@zeeta.fr";
const COMPANY = 3;
const JOB = 4;

const topicIcons = [
  // candidate: graduation cap
  "M3 9l9-4.5L21 9l-9 4.5L3 9zm4 2.2V15c0 1.4 2.2 3 5 3s5-1.6 5-3v-3.8M21 9v5",
  // mentor: briefcase
  "M4 8h16v11H4zM9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16",
  // press: megaphone
  "M4 10v4h3l6 4V6L7 10H4zm13-1a4 4 0 0 1 0 6",
  // company hiring: a person and a plus
  "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.5 2.500-6 6-6s6 2.500 6 6M18 8v6M15 11h6",
  // application: a page
  "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
];

export default function ContactPage({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useSiteLang(initialLang);
  const [topic, setTopic] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const c = pagesCopy[lang].contact;
  const extra = talentCopy[lang].contact;
  const topics = [...c.topics, { title: extra.company, desc: extra.companyDesc }, { title: extra.job, desc: extra.jobDesc }];

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const wanted = { recrutement: COMPANY, candidature: JOB }[new URLSearchParams(window.location.search).get("sujet") ?? ""];
      if (wanted !== undefined) setTopic(wanted);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // No server behind the form: it writes the email in the visitor's own mail app.
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[Zeeta] ${topics[topic].title} - ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <SiteShell lang={lang} onLangChange={setLang}>
      <section className={styles.hero}>
        <h1 className={styles.h1}>{c.title}</h1>
        <p className={styles.lead}>{c.lead}</p>
        <a href={`mailto:${EMAIL}`} className={styles.email}>
          <span>{c.emailLabel}</span>
          <strong>{EMAIL}</strong>
        </a>
      </section>

      <section className={styles.body}>
        <div className={styles.topics} role="radiogroup" aria-label={c.topic}>
          {topics.map((t, i) => (
            <button
              key={t.title}
              type="button"
              role="radio"
              aria-checked={topic === i}
              className={`${styles.topic} ${topic === i ? styles.topicActive : ""}`}
              onClick={() => setTopic(i)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={topicIcons[i]} />
              </svg>
              <strong>{t.title}</strong>
              <span>{t.desc}</span>
            </button>
          ))}
          <p className={styles.faq}>
            {c.faqPrompt} <Link href={`/application${langQuery(lang)}#faq`}>{c.faqLink}</Link>.
          </p>
        </div>

        <form className={styles.form} onSubmit={send}>
          <h2>{c.formTitle}</h2>
          <div className={styles.row}>
            <label>
              <span>{c.name}</span>
              <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
            </label>
            <label>
              <span>{c.email}</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </label>
          </div>
          <label>
            <span>{c.topic}</span>
            <select value={topic} onChange={(e) => setTopic(Number(e.target.value))}>
              {topics.map((t, i) => (
                <option key={t.title} value={i}>
                  {t.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{c.message}</span>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} required rows={6} />
          </label>
          <button type="submit" className={styles.submit}>
            {c.send}
          </button>
          <p className={styles.note}>{c.sendNote}
            {topic === JOB && ` ${extra.cvNote}`}</p>
        </form>
      </section>
    </SiteShell>
  );
}
