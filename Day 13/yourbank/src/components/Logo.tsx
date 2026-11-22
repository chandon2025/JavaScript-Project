import { Link } from 'react-router-dom'

export function LogoMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path d="M3 3h7l2 3-2 3H6v3L3 10V3Z" fill="#c6ff33" />
      <path d="M21 3v7l-3 2-3-2V6l3-3h3Z" fill="#c6ff33" />
      <path d="M3 21v-7l3-2 3 2v4l-3 3H3Z" fill="#c6ff33" />
      <path d="M21 21h-7l-2-3 2-3h4v-3l3 2v7Z" fill="#c6ff33" />
    </svg>
  )
}

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-lg font-medium">
      <LogoMark />
      <span>YourBan<span className="">K</span></span>
    </Link>
  )
}
