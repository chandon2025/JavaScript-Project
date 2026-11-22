import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Container, SectionHeading } from '../components/Section'
import Reveal from '../components/Reveal'
import ImageHero from '../components/ImageHero'
import CTA from '../components/CTA'
import { benefits, jobs, values } from '../data/content'

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="card h-full p-7 transition hover:border-lime/30">
      <h3 className="text-sm font-medium text-lime">{title}</h3>
      <p className="mt-4 text-xs leading-relaxed text-white/70">{text}</p>
    </div>
  )
}

export default function Careers() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <>
      <ImageHero image="/images/interview.jpg">
        <p className="text-xs">Welcome to YourBank</p>
        <h1 className="mt-2 text-3xl font-medium leading-tight sm:text-4xl"><span className="text-lime">Careers!</span></h1>
        <p className="mt-5 text-xs leading-relaxed text-white/80">Join our team and embark on a rewarding journey in the banking industry. At YourBank, we are committed to fostering a culture of excellence and providing opportunities for professional growth. With a focus on innovation, customer service, and integrity, we strive to make a positive impact in the lives of our customers and communities. Join us today and be a part of our mission to shape the future of banking.</p>
      </ImageHero>

      <Container className="mt-28">
        <SectionHeading white="Our" lime="Values" text="At YourBank, our values form the foundation of our organization and guide our actions. We believe in upholding the highest standards of integrity, delivering exceptional service, and embracing innovation. These values define our culture and shape the way we work together to achieve our goals." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {values.map((v, i) => <Reveal key={v.title} delay={(i % 2) * 0.08}><InfoCard {...v} /></Reveal>)}
        </div>
      </Container>

      <Container className="mt-28">
        <SectionHeading white="Our" lime="Benefits" text="At YourBank, we value our employees and are dedicated to their well-being and success. We offer a comprehensive range of benefits designed to support their personal and professional growth." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {benefits.map((v, i) => <Reveal key={v.title} delay={(i % 2) * 0.08}><InfoCard {...v} /></Reveal>)}
        </div>
      </Container>

      <Container className="mt-28">
        <SectionHeading white="Job" lime="Openings" text="Explore exciting job openings at YourBank, where we value talent, innovation, and a passion for customer service. Join our team and be part of shaping a brighter future in the banking industry" />
        <div className="mt-12 grid items-start gap-5 md:grid-cols-2">
          {jobs.map((j, i) => {
            const isOpen = open === i
            return (
              <Reveal key={j.title} delay={(i % 2) * 0.08}>
                <div className="card p-7">
                  <button className="flex w-full items-start justify-between text-left" onClick={() => setOpen(isOpen ? null : i)}>
                    <div>
                      <h3 className="text-base font-medium">{j.title}</h3>
                      <p className="mt-2 flex gap-5 text-[10px] text-white/60"><span>Location: <b className="font-normal text-lime">{j.location}</b></span><span>Department: <b className="font-normal text-lime">{j.dept}</b></span></p>
                    </div>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-lime"><ChevronDown size={18} /></motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <hr className="my-5 border-line" />
                        <h4 className="text-xs font-medium">About This Job</h4>
                        <p className="mt-3 text-xs leading-relaxed text-white/70">{j.about}</p>
                        <h4 className="mt-6 text-xs font-medium">Requirements &amp; Qualifications</h4>
                        <ul className="mt-3 space-y-2 text-xs text-white/70">
                          {j.reqs.map((r) => <li key={r} className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />{r}</li>)}
                        </ul>
                        <button className="btn-lime mt-8 !py-2.5">Apply Now</button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
      <CTA />
    </>
  )
}
