export default function TopoBg() {
  return (
    <svg
      className="topo-bg"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="var(--accent)" strokeWidth="1">
        <path d="M-20,720 C180,680 260,730 460,690 C660,650 740,710 940,670 C1090,640 1160,680 1240,660" />
        <path d="M-20,640 C160,590 300,650 480,600 C660,550 760,620 960,570 C1100,535 1170,580 1240,560" />
        <path d="M-20,550 C140,500 320,560 500,505 C660,455 800,520 980,470 C1110,435 1180,480 1240,460" />
        <path d="M-20,455 C150,405 340,460 520,410 C680,365 820,425 1000,375 C1120,342 1190,385 1240,365" />
        <path d="M-20,360 C170,315 360,365 540,320 C700,280 840,335 1020,288 C1130,260 1200,298 1240,280" />
        <path d="M60,270 C260,225 420,270 580,230 C720,195 860,245 1040,200" />
        <path d="M180,190 C360,155 500,195 640,160 C760,131 880,175 1020,137" />
        <path d="M300,115 C460,88 580,122 700,95 C800,73 900,108 1000,80" />
      </g>
      <g className="stars" fill="var(--ink)">
        <circle cx="120" cy="90" r="1.3"/><circle cx="310" cy="50" r="1"/>
        <circle cx="470" cy="130" r="1.5"/><circle cx="640" cy="60" r="1"/>
        <circle cx="760" cy="150" r="1.2"/><circle cx="900" cy="40" r="1.4"/>
        <circle cx="1030" cy="110" r="1"/><circle cx="1150" cy="70" r="1.3"/>
        <circle cx="200" cy="200" r="1"/><circle cx="560" cy="220" r="1.2"/>
        <circle cx="840" cy="240" r="1"/><circle cx="1100" cy="210" r="1.1"/>
        <circle cx="60" cy="320" r="1.2"/><circle cx="390" cy="300" r="1"/>
        <circle cx="700" cy="330" r="1.3"/><circle cx="980" cy="310" r="1"/>
      </g>
      <path
        d="M40,780 C240,660 300,540 480,490 C660,440 760,330 900,270 C1000,228 1090,150 1160,70"
        fill="none"
        stroke="var(--chile)"
        strokeWidth="1.2"
        strokeDasharray="6 8"
        opacity="0.7"
      />
    </svg>
  );
}
