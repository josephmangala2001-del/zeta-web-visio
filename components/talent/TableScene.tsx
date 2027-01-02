import Person from "./Person";
import styles from "./tableScene.module.css";
import { screenSrc } from "../../app/screens";
import type { Lang } from "../../app/i18n";

function Phone({ x, tilt, height, name, lang }: { x: number; tilt: number; height: number; name: string; lang: Lang }) {
  const w = (height * 828) / 1792;
  return (
    <g transform={`translate(${x} ${432 - height}) rotate(${tilt} ${w / 2} ${height})`}>
      <rect x={-6} y={-6} width={w + 12} height={height + 12} rx={w * 0.17} fill="#2a040a" />
      <clipPath id={`screen-${name}`}>
        <rect width={w} height={height} rx={w * 0.13} />
      </clipPath>
      <image href={screenSrc(name, lang)} width={w} height={height} clipPath={`url(#screen-${name})`} />
      <rect x={w * 0.35} y={height * 0.014} width={w * 0.3} height={height * 0.034} rx={height * 0.017} fill="#000" />
    </g>
  );
}

/* One candidate and the app on the left, the team and its free seat on the right.
   The table itself is the white slab the page draws right under the drawing. */
export default function TableScene({ alt, lang }: { alt: string; lang: Lang }) {
  return (
    <svg className={styles.scene} viewBox="0 84 1440 356" preserveAspectRatio="xMidYMax slice" role="img" aria-label={alt}>
      <Phone x={150} tilt={-5} height={232} name="connexion" lang={lang} />
      <Person x={430} y={204} scale={2} top="#3b0710" skin="#8e3f38" hair={3} />
      <Phone x={560} tilt={4} height={262} name="recherche-mentors" lang={lang} />

      <Person x={812} y={236} scale={1.8} top="#8f0d1c" skin="#ffd9d2" hair={1} tint="#5d0a16" />
      <rect x={897} y={96} width={196} height={500} rx={98} fill="#fff" />
      <g className={styles.arrives}>
        <Person x={995} y={212} scale={1.9} top="#fb323a" skin="#f0a79a" hair={5} tint="#3b0710" />
      </g>
      <path className={styles.arrow} d="M995 112l20 23h-13v18h-14v-18h-13z" fill="#c9152a" stroke="#c9152a" strokeWidth="4" strokeLinejoin="round" />
      <Person x={1180} y={236} scale={1.8} top="#fccfcc" skin="#6a2523" hair={2} />
      <Person x={1348} y={246} scale={1.8} top="#5d0a16" skin="#d98577" hair={0} />
    </svg>
  );
}
