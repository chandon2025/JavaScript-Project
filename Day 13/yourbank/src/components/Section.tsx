import type { ReactNode } from 'react'
import Reveal from './Reveal'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-[calc(100%-2rem)] max-w-page ${className}`}>{children}</div>
}

export function SectionHeading({ white, lime, text, right }: {
  white?: string; lime: string; text: string; right?: ReactNode
}) {
  return (
    <Reveal className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-medium sm:text-4xl">
          {white && <>{white} </>}
          <span className="text-lime">{lime}</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-white/70">{text}</p>
      </div>
      {right}
    </Reveal>
  )
}
