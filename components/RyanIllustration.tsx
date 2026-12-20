// Ryan, illustrated. Bald, bearded, newsie cap, tinted shades, pink stripes,
// and a pair of horns the cap can't quite hide.
// Pure SVG so it stays sharp and can be animated from CSS (.ryan-head wobbles
// while he "thinks").

export default function RyanIllustration({ thinking }: { thinking: boolean }) {
  return (
    <svg
      viewBox="0 0 320 320"
      role="img"
      aria-label="Illustration of Ryan: bald, bearded, wearing a newsie cap and tinted sunglasses, with small devil horns"
      className={thinking ? "ryan ryan--thinking" : "ryan"}
    >
      <defs>
        <clipPath id="ryan-disc">
          <circle cx="160" cy="160" r="152" />
        </clipPath>
        <pattern
          id="ryan-stripes"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <rect width="14" height="14" fill="#F0B7C4" />
          <rect x="5" width="3" height="14" fill="#FBEFF1" />
        </pattern>
        <pattern
          id="ryan-tweed"
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="12" fill="#8B8278" />
          <path
            d="M0 6 L3 0 M3 12 L6 6 L9 12 M6 6 L9 0 M9 12 L12 6"
            stroke="#5F574F"
            strokeWidth="1.4"
            fill="none"
          />
        </pattern>
        <pattern
          id="ryan-tile"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <rect width="40" height="40" fill="#7A130D" />
          <path d="M0 0H40V40H0Z" fill="none" stroke="#93190F" strokeWidth="2" />
          <path d="M0 -5 L5 0 L0 5 L-5 0Z M40 -5 L45 0 L40 5 L35 0Z M0 35 L5 40 L0 45 L-5 40Z M40 35 L45 40 L40 45 L35 40Z" fill="#17140F" />
        </pattern>
      </defs>

      <circle cx="160" cy="160" r="152" fill="url(#ryan-tile)" />

      <g clipPath="url(#ryan-disc)">
        {/* shirt */}
        <path
          d="M18 330 C22 268 62 250 118 238 L202 238 C258 250 298 268 302 330 Z"
          fill="url(#ryan-stripes)"
          stroke="#17140F"
          strokeWidth="4"
        />
        {/* collar */}
        <path
          d="M118 238 L160 282 L134 296 L104 250 Z"
          fill="#FBEFF1"
          stroke="#17140F"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M202 238 L160 282 L186 296 L216 250 Z"
          fill="#FBEFF1"
          stroke="#17140F"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        <g className="ryan-head">
          {/* neck */}
          <path d="M132 206 H188 V250 L160 280 L132 250 Z" fill="#D49A74" />

          {/* ears */}
          <ellipse cx="94" cy="150" rx="11" ry="17" fill="#E2A983" stroke="#17140F" strokeWidth="4" />
          <ellipse cx="226" cy="150" rx="11" ry="17" fill="#E2A983" stroke="#17140F" strokeWidth="4" />

          {/* head */}
          <path
            d="M98 132 C98 74 222 74 222 132 L222 172 C222 214 194 240 160 240 C126 240 98 214 98 172 Z"
            fill="#E2A983"
            stroke="#17140F"
            strokeWidth="4"
          />

          {/* beard */}
          <path
            d="M98 150 C104 172 110 180 124 178 C138 170 148 166 160 166 C172 166 182 170 196 178 C210 180 216 172 222 150 L222 176 C222 222 194 250 160 250 C126 250 98 222 98 176 Z"
            fill="#33241B"
            stroke="#17140F"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* mouth */}
          <path
            d="M143 196 Q160 207 177 196"
            fill="none"
            stroke="#E9B798"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* nose */}
          <path
            d="M160 140 C153 156 151 162 160 165 C169 162 167 156 160 140 Z"
            fill="#D49A74"
            stroke="#17140F"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* sunglasses */}
          <path d="M100 128 L112 124 M220 128 L208 124" stroke="#17140F" strokeWidth="7" strokeLinecap="round" />
          <rect x="108" y="116" width="46" height="34" rx="7" fill="#9A531C" stroke="#17140F" strokeWidth="7" />
          <rect x="166" y="116" width="46" height="34" rx="7" fill="#9A531C" stroke="#17140F" strokeWidth="7" />
          <path d="M154 126 Q160 121 166 126" fill="none" stroke="#17140F" strokeWidth="7" />
          <path d="M116 142 L132 124 M174 142 L190 124" stroke="#D08A4A" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

          {/* horns */}
          <path
            d="M104 70 C90 58 84 40 90 20 C100 38 112 48 128 54 Z"
            transform="translate(116 62) scale(1.3) translate(-116 -62)"
            fill="#FF7A3D"
            stroke="#17140F"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M216 70 C230 58 236 40 230 20 C220 38 208 48 192 54 Z"
            transform="translate(204 62) scale(1.3) translate(-204 -62)"
            fill="#FF7A3D"
            stroke="#17140F"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* newsie cap */}
          <path
            d="M84 108 C80 52 132 44 160 46 C188 44 240 52 236 108 C212 96 108 96 84 108 Z"
            fill="url(#ryan-tweed)"
            stroke="#17140F"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M96 103 C120 94 200 94 224 103 C216 122 104 122 96 103 Z"
            fill="#5F574F"
            stroke="#17140F"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="160" cy="49" r="6" fill="#5F574F" stroke="#17140F" strokeWidth="3" />
        </g>
      </g>

      <circle cx="160" cy="160" r="152" fill="none" stroke="#E8291C" strokeWidth="5" />
    </svg>
  );
}
