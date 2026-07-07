// A quiet line-drawing of a yucca in bloom — New Mexico's state flower.
export default function Yucca() {
  return (
    <svg
      className="hero-flora"
      viewBox="0 0 220 320"
      fill="none"
      stroke="var(--accent-ink)"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* leaf rosette */}
      <path d="M110 300 C 70 265, 34 240, 12 232" />
      <path d="M110 300 C 78 258, 52 222, 40 196" />
      <path d="M110 300 C 92 252, 78 210, 74 178" />
      <path d="M110 300 C 106 250, 104 206, 106 172" />
      <path d="M110 300 C 122 252, 134 212, 142 182" />
      <path d="M110 300 C 140 260, 166 228, 184 210" />
      <path d="M110 300 C 150 268, 186 246, 208 238" />
      {/* flower stalk */}
      <path d="M110 300 C 110 240, 108 160, 108 96" />
      {/* bell blooms */}
      <path d="M108 96 C 100 88, 98 76, 104 68 C 112 74, 116 84, 108 96 Z" />
      <path d="M100 122 C 90 116, 86 104, 92 96 C 100 102, 104 112, 100 122 Z" />
      <path d="M118 118 C 128 112, 132 100, 126 92 C 118 98, 114 108, 118 118 Z" />
      <path d="M96 152 C 86 146, 82 134, 88 126 C 96 132, 100 142, 96 152 Z" />
      <path d="M122 148 C 132 142, 136 130, 130 122 C 122 128, 118 138, 122 148 Z" />
      <path d="M104 60 C 98 52, 98 42, 106 36 C 112 44, 112 54, 104 60 Z" />
    </svg>
  );
}
