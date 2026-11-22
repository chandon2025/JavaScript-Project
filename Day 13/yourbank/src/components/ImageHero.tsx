import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Container } from './Section'

export default function ImageHero({ image, children, className = '' }: { image: string; children: ReactNode; className?: string }) {
  return (
    <Container className="mt-8">
      <div className="panel relative overflow-hidden p-4 sm:p-8">
        <div className="dots pointer-events-none absolute right-10 top-0 h-24 w-56 opacity-50" />
        <div className="relative lg:min-h-[420px]">
          <motion.img initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
            src={image} alt="" className={`h-64 w-full rounded-2xl object-cover sm:h-80 lg:absolute lg:bottom-0 lg:right-0 lg:h-[400px] lg:w-[58%] ${className}`} />
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="relative -mt-10 rounded-3xl bg-[#161616] p-6 sm:p-10 lg:mt-0 lg:w-[55%] lg:self-start lg:py-14 lg:pr-12">
            {children}
          </motion.div>
        </div>
      </div>
    </Container>
  )
}
