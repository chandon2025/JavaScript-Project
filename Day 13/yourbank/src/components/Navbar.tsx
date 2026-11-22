import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'
import { navLinks } from '../data/content'

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 text-sm transition ${isActive ? 'bg-[#2a2a2a]' : 'hover:text-lime'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="relative z-50 mx-auto mt-6 w-[calc(100%-2rem)] max-w-page">
      <div className="flex items-center justify-between rounded-full border border-line bg-[#1c1c1c] px-6 py-3">
        <Logo />
        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkCls}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-5 md:flex">
          <Link to="/signup" className="text-sm hover:text-lime">Sign Up</Link>
          <Link to="/login" className="btn-lime !px-5 !py-2">Login</Link>
        </div>
        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="absolute left-0 right-0 top-full mt-2 flex flex-col gap-1 rounded-3xl border border-line bg-[#1c1c1c] p-4 md:hidden"
          >
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} end className={linkCls} onClick={() => setOpen(false)}>{l.label}</NavLink>
            ))}
            <div className="mt-2 flex gap-3">
              <Link to="/signup" onClick={() => setOpen(false)} className="btn-dark flex-1">Sign Up</Link>
              <Link to="/login" onClick={() => setOpen(false)} className="btn-lime flex-1">Login</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
