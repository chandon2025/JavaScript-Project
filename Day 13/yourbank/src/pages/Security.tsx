import { Container, SectionHeading } from '../components/Section'
import Reveal from '../components/Reveal'
import ImageHero from '../components/ImageHero'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import { security } from '../data/content'

export default function Security() {
  return (
    <>
      <ImageHero image="/images/security.jpg">
        <h1 className="text-3xl font-medium leading-tight sm:text-4xl">Your Security is Our <span className="block text-lime">Top Priority</span></h1>
        <p className="mt-5 text-xs leading-relaxed text-white/80">At YourBank, we understand the importance of keeping your financial information secure. We employ robust security measures and advanced technologies to protect your personal and financial data. Rest assured that when you bank with us, your security is our utmost priority.</p>
      </ImageHero>

      <Container className="mt-28">
        <SectionHeading white="How We" lime="Protect You" text="At YourBank, we prioritize the security and confidentiality of your financial information. Our state-of-the-art encryption technology and stringent data protection measures ensure your assets and transactions are safeguarded at all times" />
        <div className="panel mt-12 p-6 sm:p-12">
          <div className="grid gap-6 md:grid-cols-2">
            {security.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 0.08}>
                <div className="card h-full p-7 transition hover:border-lime/30">
                  <div className="flex items-center gap-4">
                    {s.icon && <span className="icon-ring shrink-0"><s.icon className="h-5 w-5" /></span>}
                    <h3 className="text-sm font-medium">{s.title}</h3>
                  </div>
                  <p className="mt-6 text-xs leading-relaxed text-white/70">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
      <FAQ />
      <CTA />
    </>
  )
}
