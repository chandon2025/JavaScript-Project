import { Link } from 'react-router-dom'
import { Container } from './Section'
import Reveal from './Reveal'

export default function CTA() {
  return (
    <Container className="mt-28">
      <Reveal>
        <div className="panel relative flex flex-col items-start justify-between gap-6 overflow-hidden px-8 py-10 md:flex-row md:items-center md:px-12">
          <div className="dots pointer-events-none absolute left-0 top-0 h-32 w-40 opacity-40 [mask-image:radial-gradient(circle_at_top_left,black,transparent_70%)]" />
          <div className="relative max-w-2xl">
            <h2 className="text-2xl font-medium sm:text-3xl">Start your financial journey with <span className="text-lime">YourBank today!</span></h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">Ready to take control of your finances? Join YourBank now, and let us help you achieve your financial goals with our tailored solutions and exceptional customer service</p>
          </div>
          <Link to="/signup" className="btn-lime relative shrink-0">Open Account</Link>
        </div>
      </Reveal>
    </Container>
  )
}
