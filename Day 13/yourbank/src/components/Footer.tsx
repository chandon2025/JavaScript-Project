import { Link } from 'react-router-dom'
import { Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import Logo from './Logo'
import { navLinks } from '../data/content'

export default function Footer() {
  return (
    <footer className="mt-24 bg-[#181818] pt-14">
      <div className="mx-auto w-[calc(100%-2rem)] max-w-page">
        <div className="flex flex-col items-center gap-6">
          <Logo />
          <nav className="flex gap-5 text-sm">
            {navLinks.map((l) => <Link key={l.to} to={l.to} className="hover:text-lime">{l.label}</Link>)}
          </nav>
        </div>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 border-y border-line py-8 text-sm sm:flex-row sm:gap-8">
          <span className="flex items-center gap-2"><Mail size={16} className="text-lime" />hello@skillbirdge.com</span>
          <span className="flex items-center gap-2"><Phone size={16} className="text-lime" />+91 91813 23 2309</span>
          <span className="flex items-center gap-2"><MapPin size={16} className="text-lime" />Somewhere in the World</span>
        </div>
        <div className="my-8 flex flex-col items-center justify-between gap-4 rounded-full border border-line bg-[#1c1c1c] px-4 py-3 text-xs text-white/80 md:flex-row">
          <div className="flex gap-2">
            {[Facebook, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-lime text-black transition hover:bg-lime-dark"><Icon size={16} /></a>
            ))}
          </div>
          <span>YourBank All Rights Reserved</span>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-lime">Privacy Policy</a>
            <span className="h-4 w-px bg-white/60" />
            <a href="#" className="hover:text-lime">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
