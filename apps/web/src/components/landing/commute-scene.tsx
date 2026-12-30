import styles from './landing.module.css';

const towers = Array.from({ length: 13 }, (_, i) => ({
  x: i * 118 - 40,
  h: 210 + ((i * 53) % 90),
  tone: i % 2 ? '#d9c6a3' : '#aab5bb',
}));

const bushes = Array.from({ length: 30 }, (_, i) => i * 51);

function Rider({ x, skin, top, hair }: { x: number; skin: string; top: string; hair: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-17 92c0-17 7-26 17-26s17 9 17 26z" fill={top} />
      <circle cx="0" cy="52" r="13" fill={skin} />
      <path d="M-14 52c-2-14 5-19 14-19 8 0 15 5 13 15-6-5-14-6-20-5-2 2-4 5-7 9z" fill={hair} />
    </g>
  );
}

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 150)`}>
      <circle r="31" fill="#151a19" />
      <g data-wheel>
        <circle r="19" fill="#cfd8d6" />
        {[0, 72, 144, 216, 288].map((a) => (
          <rect
            key={a}
            x="-2.5"
            y="-18"
            width="5"
            height="16"
            rx="2"
            fill="#5f6b6a"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="5" fill="#5f6b6a" />
      </g>
    </g>
  );
}

/** The society towers, the road, and one full car pulling out for work. */
export function CommuteScene() {
  return (
    <div className={styles.scene} aria-hidden>
      <svg
        className={styles.towers}
        viewBox="0 0 1440 320"
        preserveAspectRatio="xMidYMax slice"
        role="presentation"
      >
        <defs>
          <pattern id="flats" width="26" height="20" patternUnits="userSpaceOnUse">
            <rect x="4" y="4" width="18" height="9" fill="#5d6f79" opacity=".55" />
            <rect x="2" y="13" width="22" height="3" fill="#fff" opacity=".65" />
          </pattern>
        </defs>
        {towers.map((t) => (
          <g key={t.x} transform={`translate(${t.x} ${320 - t.h})`}>
            <rect width="104" height={t.h} fill={t.tone} />
            <rect width="104" height={t.h} fill="url(#flats)" />
            <rect x="38" y="-14" width="28" height="14" fill={t.tone} />
          </g>
        ))}
        {bushes.map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={322}
            r={24 + ((i * 7) % 12)}
            fill={i % 3 ? '#3f8a57' : '#2f7549'}
          />
        ))}
      </svg>
      <div className={styles.road} />
      <svg className={styles.car} viewBox="0 0 440 186" role="presentation">
        <ellipse cx="220" cy="180" rx="205" ry="6" fill="#000" opacity=".3" />
        <path d="M92 92 132 34c4-6 10-9 18-9h122c9 0 16 3 22 10l48 57z" fill="#20333a" />
        <Rider x={152} skin="#b77b53" hair="#1d1512" top="#e8573f" />
        <Rider x={188} skin="#c98d63" hair="#2b1c16" top="#f3efe4" />
        <Rider x={242} skin="#9c6340" hair="#17110f" top="#4d8fd6" />
        <Rider x={277} skin="#c48a60" hair="#3a3230" top="#ffc62e" />
        <path
          d="M92 92 132 34c4-6 10-9 18-9h122c9 0 16 3 22 10l48 57h-14l-42-48c-4-5-8-7-14-7H154c-5 0-9 2-12 6l-34 49z"
          fill="#1670b8"
        />
        <path d="M212 30h13v66h-13z" fill="#1670b8" />
        <path
          d="M24 146c-6 0-9-4-9-10l3-28c1-10 8-15 18-16l62-6h244l58 14c15 4 23 13 24 27l1 11c0 6-3 8-9 8z"
          fill="#2589d8"
        />
        <path d="M24 146c-6 0-9-4-9-10l1-10h407l2 12c0 6-3 8-9 8z" fill="#1670b8" />
        <path d="M106 96v40M218 96v44M330 96l8 40" stroke="#1262a3" strokeWidth="2.5" fill="none" />
        <rect x="190" y="104" width="20" height="5" rx="2.5" fill="#0e4f85" />
        <rect x="302" y="104" width="20" height="5" rx="2.5" fill="#0e4f85" />
        <path d="M392 104c14 2 24 7 27 17h-22c-5 0-8-6-5-17z" fill="#fff3c4" />
        <path d="M18 104h14v18H16z" fill="#e23b2e" />
        <path d="m332 82 18 2c4 1 6 4 6 8h-20z" fill="#1670b8" />
        <circle cx="98" cy="148" r="38" fill="#11221f" />
        <circle cx="342" cy="148" r="38" fill="#11221f" />
        <Wheel x={98} />
        <Wheel x={342} />
      </svg>
    </div>
  );
}
