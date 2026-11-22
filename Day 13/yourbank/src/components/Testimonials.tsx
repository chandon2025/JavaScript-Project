import { useState } from 'react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Container, SectionHeading } from './Section'
import PillToggle from './PillToggle'
import { testimonials } from '../data/content'

type Tab = 'individuals' | 'businesses'

export default function Testimonials({ intro }: { intro?: string }) {
  const [tab, setTab] = useState<Tab>('individuals')
  const [active, setActive] = useState(1)
  const list = testimonials[tab]
  const go = (d: number) => setActive((a) => (a + d + list.length) % list.length)

  return (
    <Container className="mt-28">
      <SectionHeading
        white="Our" lime="Testimonials"
        text={intro ?? 'Discover how YourBank has transformed lives with innovative digital solutions and personalized customer service. See why our clients trust us for a secure and prosperous financial journey'}
        right={<PillToggle id="testi" value={tab} onChange={(v) => { setTab(v); setActive(1) }}
          options={[{ value: 'individuals', label: 'For Individuals' }, { value: 'businesses', label: 'For Businesses' }]} />}
      />
      <div className="relative mt-14 flex items-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous" className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-[#1c1c1c] text-lime hover:border-lime/50"><ArrowLeft size={16} /></button>
        <div className="grid flex-1 gap-8 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((t, i) => {
              const on = i === active
              return (
                <motion.div key={tab + t.name} layout initial={{ opacity: 0 }} animate={{ opacity: on ? 1 : 0.4 }} exit={{ opacity: 0 }}
                  className={`${on ? '' : 'hidden md:block'} cursor-pointer text-center`} onClick={() => setActive(i)}>
                  <div className="flex items-center gap-4">
                    <span className="h-px flex-1 bg-line" />
                    <Quote size={28} className="fill-lime text-lime" />
                    <span className="h-px flex-1 bg-line" />
                  </div>
                  <p className="mt-6 text-sm leading-relaxed">{t.text}</p>
                  <p className="mt-8 text-sm font-medium text-lime">{t.name}</p>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
        <button onClick={() => go(1)} aria-label="Next" className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-[#1c1c1c] text-lime hover:border-lime/50"><ArrowRight size={16} /></button>
      </div>
    </Container>
  )
}
