/** Original illustration: a schoolhouse with a sun, books and building blocks, in the brand palette. */
export default function SchoolIllustration({ title, className }: { title?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 480 360"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="480" height="360" fill="#f6f6f8" />
      {/* hills */}
      <path d="M0 290c70-34 150-40 240-22s170 14 240-12v104H0z" fill="#ececf0" />
      <path d="M0 312c90-20 170-18 250-4s160 10 230-6v58H0z" fill="#d6d7de" />
      {/* sun */}
      <circle cx="392" cy="78" r="34" fill="#e0a93b" opacity="0.9" />
      <g stroke="#e0a93b" strokeWidth="5" strokeLinecap="round" opacity="0.7">
        <path d="M392 26v-12M392 142v-12M340 78h-12M456 78h-12M355 41l-8-8M437 123l-8-8M355 115l-8 8M437 33l-8 8" />
      </g>
      {/* school building */}
      <rect x="130" y="150" width="220" height="140" rx="6" fill="#ffffff" stroke="#b8b9c4" strokeWidth="3" />
      <path d="M116 156 240 86l124 70z" fill="#5e5f70" />
      <rect x="226" y="54" width="4" height="40" fill="#4a4b59" />
      <path d="M230 56h34l-8 9 8 9h-34z" fill="#e0a93b" />
      <circle cx="240" cy="128" r="14" fill="#ffffff" stroke="#b8b9c4" strokeWidth="3" />
      <path d="M240 120v8l6 4" stroke="#5e5f70" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* windows */}
      <g fill="#ececf0" stroke="#9fa0ae" strokeWidth="2.5">
        <rect x="152" y="178" width="44" height="36" rx="4" />
        <rect x="284" y="178" width="44" height="36" rx="4" />
        <rect x="152" y="230" width="44" height="36" rx="4" />
        <rect x="284" y="230" width="44" height="36" rx="4" />
      </g>
      <g stroke="#9fa0ae" strokeWidth="2">
        <path d="M174 178v36M152 196h44M306 178v36M284 196h44M174 230v36M152 248h44M306 230v36M284 248h44" />
      </g>
      {/* door */}
      <rect x="216" y="214" width="48" height="76" rx="24" fill="#737486" />
      <circle cx="254" cy="254" r="3" fill="#ffffff" />
      {/* books */}
      <g>
        <rect x="46" y="266" width="74" height="16" rx="3" fill="#5e5f70" />
        <rect x="52" y="250" width="66" height="16" rx="3" fill="#8a8b9c" />
        <rect x="42" y="234" width="70" height="16" rx="3" fill="#e0a93b" />
        <path d="M50 238h54M58 254h52M54 270h58" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
      </g>
      {/* building blocks */}
      <g fontFamily="'Plus Jakarta Sans','Anek Bangla',sans-serif" fontWeight="800" fontSize="22" textAnchor="middle">
        <rect x="364" y="242" width="40" height="40" rx="6" fill="#ffffff" stroke="#5e5f70" strokeWidth="3" />
        <text x="384" y="270" fill="#5e5f70">A</text>
        <rect x="408" y="242" width="40" height="40" rx="6" fill="#ffffff" stroke="#e0a93b" strokeWidth="3" />
        {/* System font: keeps English pages from downloading a Bangla web font for one letter. */}
        <text x="428" y="270" fill="#a0741c" fontFamily="system-ui, sans-serif">
          অ
        </text>
        <rect x="386" y="200" width="40" height="40" rx="6" fill="#ffffff" stroke="#8a8b9c" strokeWidth="3" />
        <text x="406" y="228" fill="#4a4b59">1</text>
      </g>
    </svg>
  )
}
