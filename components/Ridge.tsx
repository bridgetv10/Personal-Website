// Layered Sangre de Cristo-style ridgeline — sits above the footer on every page.
export default function Ridge() {
  return (
    <svg
      className="ridge"
      viewBox="0 0 1200 130"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0,130 L0,96 L90,70 L170,88 L260,52 L340,78 L430,40 L520,72 L610,34 L700,66 L790,46 L880,80 L960,58 L1050,86 L1130,64 L1200,84 L1200,130 Z"
        fill="var(--accent)"
        opacity="0.12"
      />
      <path
        d="M0,130 L0,108 L110,88 L200,102 L300,72 L390,96 L490,62 L580,92 L680,58 L770,88 L870,70 L950,98 L1060,80 L1140,100 L1200,90 L1200,130 Z"
        fill="var(--accent)"
        opacity="0.18"
      />
      <path
        d="M0,130 L0,118 L130,104 L230,114 L330,94 L430,112 L540,88 L640,108 L750,86 L850,106 L950,94 L1060,112 L1200,100 L1200,130 Z"
        fill="var(--accent)"
        opacity="0.3"
      />
    </svg>
  );
}
