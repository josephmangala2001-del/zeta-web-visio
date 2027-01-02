"use client";

import { useState } from "react";
import Person, { type Look } from "./Person";
import styles from "./crowd.module.css";
import { poleIds, profileIds, type PoleId, type ProfileId, type TalentCopy } from "../../app/locales/talent";

const looks: Record<ProfileId, Look> = {
  front: { top: "#fb323a", skin: "#f0a79a", hair: 5 },
  sales: { top: "#8f0d1c", skin: "#8e3f38", hair: 1 },
  middle: { top: "#c9152a", skin: "#ffd9d2", hair: 0, tint: "#8f2a1c" },
  back: { top: "#3b0710", skin: "#d98577", hair: 2 },
  ba: { top: "#fb323a", skin: "#6a2523", hair: 3 },
  dev: { top: "#fdd9d6", skin: "#ffc4ba", hair: 4 },
  support: { top: "#5d0a16", skin: "#ffd9d2", hair: 1, tint: "#8f2a1c" },
  conseil: { top: "#fccfcc", skin: "#8e3f38", hair: 0 },
};

/* Every figure is a kind of profile. Picking an area makes the people it hires step forward. */
export default function Crowd({ c, detailed = false }: { c: TalentCopy; detailed?: boolean }) {
  const [pole, setPole] = useState<PoleId | null>(detailed ? "markets" : null);
  const current = pole ? c.poles[pole] : null;
  const jobs = current?.profiles as Partial<Record<ProfileId, string>> | undefined;
  const isIn = (id: ProfileId) => !jobs || id in jobs;

  return (
    <div>
      <div className={styles.filters} role="group" aria-label={c.crowd.filter}>
        {!detailed && (
          <button type="button" aria-pressed={!pole} onClick={() => setPole(null)}>
            {c.crowd.all}
          </button>
        )}
        {poleIds.map((id) => (
          <button key={id} type="button" aria-pressed={pole === id} onClick={() => setPole(id)}>
            {c.poles[id].name}
          </button>
        ))}
      </div>

      <ul className={styles.crowd}>
        {profileIds.map((id) => (
          <li key={id} className={isIn(id) ? styles.in : styles.out}>
            <svg viewBox="-50 -42 100 190" aria-hidden="true">
              <g className={styles.figure}>
                <Person {...looks[id]} />
              </g>
            </svg>
            <span>{c.profiles[id][0]}</span>
          </li>
        ))}
      </ul>

      <div className={styles.detail} aria-live="polite">
        {current && (
          <p className={styles.hook}>
            <strong>{current.summary}</strong>
            {detailed ? current.intro : current.hook}
          </p>
        )}
        {detailed && current && jobs && (
          <div className={styles.columns}>
            <div>
              <h3>{c.crowd.whoFor}</h3>
              <dl>
                {current.clients.map(([name, text]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3>{c.crowd.title}</h3>
              <dl>
                {profileIds.filter((id) => id in jobs).map((id) => (
                  <div key={id}>
                    <dt>{c.profiles[id][0]}</dt>
                    <dd>{jobs[id]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
