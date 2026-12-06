/** Original illustration: a simple folded map with a location pin, for the map placeholder. */
export default function MapIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="#f6f6f8" />
      <path d="M40 60l100-30 120 30 100-30v210l-100 30-120-30-100 30z" fill="#ffffff" stroke="#d6d7de" strokeWidth="3" />
      <path d="M140 30v210M260 60v210" stroke="#d6d7de" strokeWidth="3" />
      <path d="M40 150c60-20 100 30 160 10s90-60 160-30" stroke="#b8b9c4" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M90 60c10 60 40 120 30 210" stroke="#ececf0" strokeWidth="8" fill="none" />
      <circle cx="300" cy="200" r="26" fill="#ecf7f1" />
      <path d="M200 92c-24 0-42 18-42 41 0 30 42 70 42 70s42-40 42-70c0-23-18-41-42-41z" fill="#5e5f70" />
      <circle cx="200" cy="133" r="15" fill="#ffffff" />
      <ellipse cx="200" cy="214" rx="22" ry="6" fill="#4a4b59" opacity="0.2" />
    </svg>
  )
}
