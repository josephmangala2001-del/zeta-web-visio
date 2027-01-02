/* The faceless figures of the Zeeta illustrations. Origin (0,0) is the centre of the head. */
const hair: ((c: string) => React.ReactNode)[] = [
  (c) => <path d="M-19-2a19 19 0 0 1 38 0c-6-9-14-11-22-10-7 1-12 4-16 10z" fill={c} />,
  (c) => <path d="M-21 20c-4-16-3-43 21-43s25 27 21 43c-6 2-8-2-8-9 1-9-3-15-13-15s-14 6-13 15c0 7-2 11-8 9z" fill={c} />,
  (c) => (
    <>
      <circle cy="-25" r="9" fill={c} />
      <path d="M-19-2a19 19 0 0 1 38 0c-9-8-29-8-38 0z" fill={c} />
    </>
  ),
  (c) => (
    <g fill={c}>
      <circle cx="-14" cy="-11" r="9" />
      <circle cx="-4" cy="-18" r="10" />
      <circle cx="8" cy="-17" r="10" />
      <circle cx="16" cy="-8" r="8" />
    </g>
  ),
  () => null,
  (c) => <path d="M-19 0c-2-24 34-28 38-6 0 3 0 5-1 7-4-10-22-6-27-12-2 5-6 8-10 11z" fill={c} />,
];

export type Look = { top: string; skin: string; hair: number; tint?: string };

export default function Person({ x = 0, y = 0, scale = 1, top, skin, hair: style, tint = "#2a040a" }: Look & { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-46 420V74c0-24 16-36 34-38h24c18 2 34 14 34 38v346z" fill={top} />
      <path d="M-9 12h18v24a9 9 0 0 1-18 0z" fill={skin} />
      <circle r="19" fill={skin} />
      {hair[style](tint)}
    </g>
  );
}
