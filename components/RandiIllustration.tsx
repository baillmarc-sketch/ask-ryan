// Randi mode mascot: a cow in a red choir robe, mid-story. Deliberately not a
// portrait of anyone. Same disc format as Ryan so the two pages line up, and
// the head uses the same .ryan-head hook so it wobbles while she talks.

export default function RandiIllustration({ thinking }: { thinking: boolean }) {
  return (
    <svg
      viewBox="0 0 320 320"
      role="img"
      aria-label="Illustration of a cheerful cow in a red choir robe, mouth open mid-story"
      className={thinking ? "ryan ryan--thinking" : "ryan"}
    >
      <defs>
        <clipPath id="randi-disc">
          <circle cx="160" cy="160" r="152" />
        </clipPath>
      </defs>

      <g clipPath="url(#randi-disc)">
        <rect width="320" height="320" fill="#E51636" />
        {/* music notes drifting off */}
        <g fill="#FFFFFF" opacity="0.9">
          <path d="M52 96 v-44 l26 -8 v44 a10 8 0 1 1 -6 -7 v-24 l-14 4 v39 a10 8 0 1 1 -6 -7 Z" />
          <path d="M262 70 v-34 l6 0 c2 10 12 12 14 22 c-6 -6 -10 -6 -14 -6 v24 a9 7 0 1 1 -6 -6 Z" />
        </g>

        {/* robe */}
        <path
          d="M40 330 C44 262 92 232 160 232 C228 232 276 262 280 330 Z"
          fill="#B8102A"
          stroke="#17140F"
          strokeWidth="7"
        />
        {/* stole */}
        <path
          d="M118 236 L160 300 L202 236 L186 232 L160 270 L134 232 Z"
          fill="#FFFFFF"
          stroke="#17140F"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        <g className="ryan-head">
          {/* ears */}
          <path d="M84 120 C50 104 34 122 44 142 C56 156 78 150 92 138 Z" fill="#FFFFFF" stroke="#17140F" strokeWidth="7" strokeLinejoin="round" />
          <path d="M236 120 C270 104 286 122 276 142 C264 156 242 150 228 138 Z" fill="#17140F" stroke="#17140F" strokeWidth="7" strokeLinejoin="round" />
          <path d="M60 128 C54 128 52 136 58 140 C66 142 74 138 80 132 Z" fill="#F4A7B5" />
          {/* little horns */}
          <path d="M112 84 C104 70 106 56 116 48 C118 62 124 70 134 76 Z" fill="#F3E2C0" stroke="#17140F" strokeWidth="6" strokeLinejoin="round" />
          <path d="M208 84 C216 70 214 56 204 48 C202 62 196 70 186 76 Z" fill="#F3E2C0" stroke="#17140F" strokeWidth="6" strokeLinejoin="round" />
          {/* head */}
          <path
            d="M160 70 C214 70 240 104 236 150 C234 178 224 196 214 210 C204 240 116 240 106 210 C96 196 86 178 84 150 C80 104 106 70 160 70 Z"
            fill="#FFFFFF"
            stroke="#17140F"
            strokeWidth="7"
          />
          {/* patches */}
          <path d="M196 76 C226 86 240 116 234 150 C218 150 200 138 196 118 C192 102 186 88 196 76 Z" fill="#17140F" />
          <path d="M98 150 C92 168 100 186 110 196 C118 184 116 162 98 150 Z" fill="#17140F" />
          {/* tuft */}
          <path d="M140 74 C146 56 174 56 180 74 C168 82 152 82 140 74 Z" fill="#17140F" />
          {/* eyes */}
          <ellipse cx="130" cy="136" rx="11" ry="14" fill="#17140F" />
          <ellipse cx="190" cy="136" rx="12" ry="15" fill="#FFFFFF" stroke="#17140F" strokeWidth="5" />
          <ellipse cx="190" cy="138" rx="7" ry="9" fill="#17140F" />
          <circle cx="134" cy="131" r="4" fill="#FFFFFF" />
          <circle cx="193" cy="133" r="3" fill="#FFFFFF" />
          {/* lashes */}
          <path d="M116 124 L108 116 M124 119 L120 109 M204 124 L212 116 M196 119 L200 109" stroke="#17140F" strokeWidth="5" strokeLinecap="round" />
          {/* muzzle */}
          <ellipse cx="160" cy="196" rx="58" ry="40" fill="#F4A7B5" stroke="#17140F" strokeWidth="7" />
          <ellipse cx="138" cy="180" rx="6" ry="8" fill="#17140F" />
          <ellipse cx="182" cy="180" rx="6" ry="8" fill="#17140F" />
          {/* mouth, open: she is mid-sentence */}
          <path d="M136 202 C144 226 176 226 184 202 Z" fill="#7A1020" stroke="#17140F" strokeWidth="6" strokeLinejoin="round" />
          <path d="M148 216 C154 210 166 210 172 216 C166 222 154 222 148 216 Z" fill="#F4687E" />
        </g>
      </g>

      <circle cx="160" cy="160" r="152" fill="none" stroke="#17140F" strokeWidth="8" />
    </svg>
  );
}
