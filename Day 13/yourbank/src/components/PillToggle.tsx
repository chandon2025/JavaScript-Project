import { motion } from 'framer-motion'

export default function PillToggle<T extends string>({ options, value, onChange, id }: {
  options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; id: string
}) {
  return (
    <div className="inline-flex shrink-0 rounded-full border border-line bg-[#1c1c1c] p-1.5">
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)}
          className={`relative rounded-full px-5 py-2.5 text-xs font-medium transition ${value === o.value ? 'text-black' : 'text-white'}`}>
          {value === o.value && (
            <motion.span layoutId={`pill-${id}`} className="absolute inset-0 rounded-full bg-lime" transition={{ type: 'spring', duration: 0.4 }} />
          )}
          <span className="relative">{o.label}</span>
        </button>
      ))}
    </div>
  )
}
