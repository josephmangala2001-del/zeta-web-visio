import Person from "./Person";
import styles from "./tableScene.module.css";

/* Someone takes the free seat of a team. */
export function TeamScene() {
  return (
    <svg viewBox="0 0 612 430" aria-hidden="true">
      <Person x={72} y={196} scale={1.5} top="#8f0d1c" skin="#ffd9d2" hair={1} tint="#5d0a16" />
      <rect x={156} y={40} width={176} height={500} rx={88} fill="#fff" />
      <g className={styles.arrives}>
        <Person x={244} y={172} scale={1.75} top="#fb323a" skin="#8e3f38" hair={2} />
      </g>
      <Person x={416} y={196} scale={1.5} top="#fccfcc" skin="#6a2523" hair={3} />
      <Person x={536} y={206} scale={1.5} top="#5d0a16" skin="#d98577" hair={0} />
    </svg>
  );
}

/* From one job up to the next. */
export function CareerScene() {
  return (
    <svg viewBox="0 0 560 430" aria-hidden="true">
      <rect x={20} y={270} width={160} height={400} rx={80} fill="#fdd9d6" />
      <rect x={200} y={160} width={160} height={500} rx={80} fill="#feeceb" />
      <rect x={380} y={20} width={160} height={640} rx={80} fill="#fff" />
      <g className={styles.arrives}>
        <Person x={460} y={160} scale={1.6} top="#3b0710" skin="#f0a79a" hair={5} tint="#5d0a16" />
      </g>
      <path className={styles.arrow} d="M460 56l22 25h-14v20h-16V81h-14z" fill="#c9152a" stroke="#c9152a" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}
