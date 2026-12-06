/** Original illustration: an open book with a pencil. Used where a photo is not available yet. */
export default function BooksIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 240" className={className} aria-hidden xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="240" fill="#f6f6f8" />
      <circle cx="160" cy="118" r="86" fill="#ececf0" />
      <path d="M72 92c30-12 62-10 88 8v92c-26-18-58-20-88-8z" fill="#ffffff" stroke="#9fa0ae" strokeWidth="3" />
      <path d="M248 92c-30-12-62-10-88 8v92c26-18 58-20 88-8z" fill="#ffffff" stroke="#9fa0ae" strokeWidth="3" />
      <path d="M88 112c18-5 36-4 54 4M88 130c18-5 36-4 54 4M88 148c18-5 36-4 54 4" stroke="#d6d7de" strokeWidth="3" strokeLinecap="round" />
      <path d="M178 116c18-8 36-9 54-4M178 134c18-8 36-9 54-4M178 152c18-8 36-9 54-4" stroke="#d6d7de" strokeWidth="3" strokeLinecap="round" />
      <g transform="rotate(-35 236 70)">
        <rect x="190" y="62" width="88" height="16" rx="3" fill="#e0a93b" />
        <rect x="270" y="62" width="14" height="16" rx="2" fill="#5e5f70" />
        <path d="M190 62l-16 8 16 8z" fill="#f3d9a4" />
        <path d="M178 68l-4 2 4 2z" fill="#4a4b59" />
      </g>
    </svg>
  )
}
