import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Apple, Eye, EyeOff, Facebook } from 'lucide-react'
import { motion } from 'framer-motion'
import { Container } from './Section'

export function Field({ placeholder, type = 'text', name }: { placeholder: string; type?: string; name: string }) {
  const [show, setShow] = useState(false)
  const isPw = type === 'password'
  return (
    <div className="relative">
      <input name={name} required type={isPw && show ? 'text' : type} placeholder={placeholder}
        className="w-full rounded-full border border-line bg-[#1d1d1d] px-6 py-4 text-xs text-white outline-none transition placeholder:text-white/30 focus:border-lime/60" />
      {isPw && (
        <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/50 hover:text-lime" aria-label="Toggle password">
          {show ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      )}
    </div>
  )
}

const GoogleG = () => <span className="text-base font-semibold leading-none">G</span>

export default function AuthCard({ title, subtitle, children, primary, altLabel, altTo }: {
  title: string; subtitle: string; children: ReactNode; primary: string; altLabel: string; altTo: string
}) {
  const [done, setDone] = useState(false)
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true); setTimeout(() => setDone(false), 2500) }
  return (
    <Container className="mt-4">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="panel relative mx-auto max-w-4xl overflow-hidden px-6 py-14 sm:px-16"
        style={{ backgroundImage: 'linear-gradient(rgba(28,28,28,.93),rgba(28,28,28,.93)), url(/images/texture.jpg)', backgroundSize: 'cover' }}>
        <div className="dots pointer-events-none absolute right-0 top-0 h-40 w-40 opacity-50" />
        <div className="relative text-center">
          <h1 className="text-3xl font-medium text-lime">{title}</h1>
          <p className="mt-3 text-xs text-white/80">{subtitle}</p>
          <form onSubmit={submit} className="mx-auto mt-12 max-w-2xl">
            <div className="grid gap-3 sm:grid-cols-2">{children}</div>
            <div className="mx-auto mt-8 flex max-w-xs flex-col gap-3">
              <button type="submit" className="btn-lime !py-3.5 text-xs">{done ? '✓ Submitted (demo)' : primary}</button>
              <Link to={altTo} className="btn-dark !py-3.5 text-xs">{altLabel}</Link>
              <div className="my-1 flex items-center gap-3 text-[11px] text-white/80"><span className="h-px flex-1 bg-white/40" />Or Continue with<span className="h-px flex-1 bg-white/40" /></div>
            </div>
            <div className="mt-4 flex justify-center gap-4">
              {[<GoogleG key="g" />, <Facebook key="f" size={18} />, <Apple key="a" size={18} />].map((icon, i) => (
                <button key={i} type="button" className="flex h-12 w-12 items-center justify-center rounded-full bg-lime/10 text-lime ring-8 ring-lime/5 transition hover:bg-lime/20">{icon}</button>
              ))}
            </div>
          </form>
        </div>
      </motion.div>
    </Container>
  )
}
