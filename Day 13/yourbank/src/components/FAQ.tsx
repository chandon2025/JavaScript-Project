import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { Container } from './Section'
import Reveal from './Reveal'
import { faqs } from '../data/content'

export default function FAQ() {
  const [all, setAll] = useState(false)
  const list = all ? faqs : faqs.slice(0, 4)
  return (
    <Container className="mt-28">
      <Reveal>
        <h2 className="text-3xl font-medium sm:text-4xl"><span className="text-lime">Frequently</span> Asked Questions</h2>
        <p className="mt-3 text-sm text-white/70">Still you have any questions? Contact our Team via support@yourbank.com</p>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {list.map((f, i) => {
          const faded = !all && i >= 2
          return (
            <Reveal key={f.q} delay={(i % 2) * 0.08}>
              <div className="card relative h-full overflow-hidden p-7">
                <h3 className="text-sm font-medium">{f.q}</h3>
                <hr className="my-5 border-line" />
                <p className="text-xs leading-relaxed text-white/70">{f.a}</p>
                {faded && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1f1f1f] to-transparent" />}
              </div>
            </Reveal>
          )
        })}
      </div>
      {faqs.length > 4 && (
        <div className="mt-8 flex justify-center">
          <button onClick={() => setAll((a) => !a)} className="btn-ghost gap-2">
            {all ? 'Show Less' : 'Load All FAQ’s'}
            <motion.span animate={{ rotate: all ? 180 : 0 }}><ChevronDown size={14} /></motion.span>
          </button>
        </div>
      )}
    </Container>
  )
}
