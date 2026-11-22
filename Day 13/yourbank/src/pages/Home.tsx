import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowLeftRight, Check, Plus, DollarSign, Euro, Bitcoin, Hexagon } from 'lucide-react'
import { Container, SectionHeading } from '../components/Section'
import Reveal from '../components/Reveal'
import PillToggle from '../components/PillToggle'
import FAQ from '../components/FAQ'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'
import { featureTabs, features, products, useCases } from '../data/content'
import type { UseCase } from '../data/content'

const txns = [
  { name: 'Joel Kenley', amount: '-$68.00' },
  { name: 'Mark Smith', amount: '-$68.00' },
  { name: 'Lenen Roy', amount: '-$68.00' },
]

function Hero() {
  return (
    <Container className="mt-20 grid items-center gap-16 lg:grid-cols-2">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-[#1f1f1f] px-3 py-2 text-xs">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-lime text-black"><Check size={10} strokeWidth={4} /></span>
          No LLC Required, No Credit Check.
        </span>
        <h1 className="mt-8 text-4xl font-medium leading-[1.3] sm:text-[40px]">
          Welcome to YourBank<br />Empowering Your <span className="text-lime">Financial Journey</span>
        </h1>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80">
          At YourBank, our mission is to provide comprehensive banking solutions that empower individuals and businesses to achieve their financial goals. We are committed to delivering personalized and innovative services that prioritize our customers' needs.
        </p>
        <Link to="/signup" className="btn-lime mt-10">Open Account</Link>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative mx-auto w-full max-w-md lg:ml-auto">
        {/* arrows decoration */}
        <svg className="absolute -right-24 top-0 hidden h-48 w-40 text-lime/40 2xl:block" viewBox="0 0 160 190" fill="none" stroke="currentColor" strokeWidth="14">
          <path d="M20 60 L120 10 M120 10 H70 M120 10 V60" strokeLinecap="square" />
          <path d="M10 160 L80 100 M80 100 H50 M80 100 V130" strokeWidth="10" />
        </svg>
        <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 4 }}
          className="absolute -left-6 -top-6 z-10 flex items-center gap-3 rounded-xl border border-line bg-[#232323] px-4 py-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime text-black"><Plus size={16} /></span>
          <div><p className="text-xs">+ $5000,00</p><p className="text-[10px] text-white/60">Monthly Income</p></div>
        </motion.div>

        <div className="rounded-2xl border border-line bg-[#1c1c1c] p-5">
          <p className="mt-6 text-xs font-medium">Your Transactions</p>
          <div className="relative mt-4 h-[120px]">
            {txns.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1 - i * 0.35, y: 0 }} transition={{ delay: 0.4 + i * 0.15 }}
                style={{ top: i * 28, left: i * 12, right: i * 12, zIndex: 3 - i }}
                className="absolute flex items-center gap-3 rounded-xl border border-line bg-[#212121] px-3 py-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-lime text-black"><ArrowLeftRight size={13} /></span>
                <div className="flex-1"><p className="text-[9px] text-white/60">Transaction</p><p className="text-xs">{t.name}</p></div>
                <span className="text-xs font-medium">{t.amount}</span>
              </motion.div>
            ))}
          </div>
          <p className="mt-5 text-xs font-medium">Money Exchange</p>
          <div className="mt-3 grid grid-cols-2 gap-4 rounded-xl border border-line bg-[#1f1f1f] p-4 text-[10px]">
            <div><p className="flex items-center gap-2 text-xs"><span className="inline-block h-4 w-4 rounded-full bg-gradient-to-b from-orange-400 via-white to-green-600" />INR</p><p className="mt-2 text-white/60">Indian Rupees</p><p className="mt-5 text-xs font-medium">5,0000</p></div>
            <div><p className="flex items-center gap-2 text-xs"><span className="inline-block h-4 w-4 rounded-full bg-gradient-to-b from-red-500 via-white to-blue-600" />USD</p><p className="mt-2 text-white/60">United States Dollar</p><p className="mt-5 text-xs font-medium">12.00</p></div>
          </div>
          <button className="mt-4 w-full rounded-full bg-[#262d1a] py-3 text-xs text-lime transition hover:bg-[#2f3a1c]">Exchange</button>
        </div>

        <div className="mt-4 ml-auto flex w-fit items-center gap-3 rounded-full border border-line bg-[#1f1f1f] py-2 pl-4 pr-2 text-[10px]">
          Supported Currency
          <span className="flex gap-1.5">
            {[DollarSign, Euro, Bitcoin, Hexagon].map((I, i) => (
              <span key={i} className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2a2a2a] text-lime"><I size={12} /></span>
            ))}
          </span>
        </div>
      </motion.div>
    </Container>
  )
}

function Products() {
  const [tab, setTab] = useState<'ind' | 'biz'>('ind')
  return (
    <Container className="mt-28">
      <SectionHeading white="Our" lime="Products"
        text="Discover a range of comprehensive and customizable banking products at YourBank, designed to suit your unique financial needs and aspirations"
        right={<PillToggle id="prod" value={tab} onChange={setTab} options={[{ value: 'ind', label: 'For Individuals' }, { value: 'biz', label: 'For Businesses' }]} />} />
      <div className="mt-14 grid md:grid-cols-3 md:divide-x md:divide-dashed md:divide-line">
        {products.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1} className="px-6 py-6 text-center">
            <span className="icon-ring mx-auto">{p.icon && <p.icon className="h-5 w-5" />}</span>
            <h3 className="mt-6 text-base font-medium">{p.title}</h3>
            <p className="mt-4 text-xs leading-relaxed text-white/70">{p.text}</p>
          </Reveal>
        ))}
      </div>
    </Container>
  )
}

function UseCaseBlock({ data, flip }: { data: UseCase; flip?: boolean }) {
  const grid = (
    <Reveal>
      <div className="panel relative overflow-hidden p-6">
        <div className="dots pointer-events-none absolute left-0 top-0 h-20 w-28 opacity-30" />
        <div className="relative grid grid-cols-2 gap-3">
          {data.items.map((it) => (
            <motion.div key={it.label} whileHover={{ y: -4 }} className="card flex h-36 flex-col items-center justify-center gap-4 px-3 text-center">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime/10 text-lime ring-4 ring-lime/5"><it.icon size={16} /></span>
              <span className="text-xs font-medium">{it.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Reveal>
  )
  const text = (
    <Reveal>
      <h3 className="text-2xl font-medium">{data.heading}</h3>
      <p className="mt-4 max-w-xl text-xs leading-relaxed text-white/70">{data.text}</p>
      <div className="mt-10 grid grid-cols-3 divide-x divide-dashed divide-line">
        {data.stats.map((s) => (
          <div key={s.label} className="px-4 first:pl-0">
            <p className="text-3xl font-medium text-lime">{s.value}</p>
            <p className="mt-2 text-[11px] text-white/70">{s.label}</p>
          </div>
        ))}
      </div>
      <button className="btn-ghost mt-10">Learn More</button>
    </Reveal>
  )
  return (
    <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
      {flip ? <>{text}{grid}</> : <>{grid}{text}</>}
    </div>
  )
}

function UseCases() {
  return (
    <Container className="mt-28">
      <SectionHeading lime="Use Cases" text="At YourBank, we cater to the diverse needs of individuals and businesses alike, offering a wide range of financial solutions" />
      <div className="mt-10"><UseCaseBlock data={useCases.individuals} /></div>
      <UseCaseBlock data={useCases.business} flip />
    </Container>
  )
}

function Features() {
  const [tab, setTab] = useState(featureTabs[0])
  return (
    <Container className="mt-28">
      <SectionHeading white="Our" lime="Features"
        text="Experience a host of powerful features at YourBank, including seamless online banking, secure transactions, and personalized financial insights, all designed to enhance your banking experience" />
      <div className="mt-12 grid items-start gap-5 lg:grid-cols-[220px_1fr]">
        <div className="panel flex gap-3 p-4 lg:flex-col">
          {featureTabs.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-full border px-5 py-3 text-left text-xs transition ${tab === t ? 'border-lime/40 bg-[#222] text-lime' : 'border-line bg-[#1e1e1e] hover:border-lime/30'}`}>
              {t}
            </button>
          ))}
        </div>
        <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="grid gap-5 md:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="card p-7 transition hover:border-lime/30">
              <div className="flex items-start justify-between">
                <h3 className="text-sm font-medium">{f.title}</h3>
                <ArrowUpRight size={16} className="text-lime" />
              </div>
              <p className="mt-5 text-xs leading-relaxed text-white/70">{f.text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </Container>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <UseCases />
      <Features />
      <FAQ />
      <Testimonials />
      <CTA />
    </>
  )
}
