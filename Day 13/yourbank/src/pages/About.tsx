import { Container, SectionHeading } from '../components/Section'
import Reveal from '../components/Reveal'
import ImageHero from '../components/ImageHero'
import FAQ from '../components/FAQ'
import { press } from '../data/content'

function MediaFrame({ src, className = '' }: { src: string; className?: string }) {
  return (
    <div className={`panel relative overflow-hidden p-6 sm:p-8 ${className}`}>
      <div className="dots pointer-events-none absolute inset-y-4 left-3 w-10 opacity-20" />
      <img src={src} alt="" className="relative h-72 w-full rounded-2xl object-cover sm:h-96" />
    </div>
  )
}

export default function About() {
  return (
    <>
      <ImageHero image="/images/team.jpg" className="object-[50%_20%]">
        <p className="text-xs">Welcome to YourBank</p>
        <h1 className="mt-2 text-3xl font-medium leading-tight sm:text-4xl">Where Banking Meets <span className="text-lime">Excellence!</span></h1>
        <p className="mt-5 text-xs leading-relaxed text-white/80">
          At YourBank, we believe that banking should be more than just transactions. It should be an experience that empowers individuals and businesses to thrive and reach their financial goals. As a trusted financial institution, we are committed to delivering exceptional banking services that go beyond expectations. With a focus on innovation, personalized solutions, and unwavering integrity, we strive to provide the best banking experience for our valued customers. Join us on this exciting journey and discover a new level of banking excellence.
        </p>
      </ImageHero>

      <Container className="mt-28">
        <Reveal>
          <h2 className="text-3xl font-light text-lime sm:text-4xl">Mission &amp; Vision</h2>
          <p className="mt-3 max-w-4xl text-xs leading-relaxed text-white/70">We envision being a leading force in the industry, driven by innovation, integrity, and inclusivity, creating a brighter financial future for individuals and businesses while maintaining a strong commitment to customer satisfaction and community development</p>
        </Reveal>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal><MediaFrame src="/images/plant.jpg" /></Reveal>
          <Reveal delay={0.1}>
            <h3 className="text-2xl font-medium">Mission</h3>
            <p className="mt-4 text-xs leading-relaxed text-white/70">At YourBank, our mission is to empower our customers to achieve financial success. We are dedicated to delivering innovative banking solutions that cater to their unique needs. Through personalized services, expert guidance, and cutting-edge technology, we aim to build strong, lasting relationships with our customers. Our mission is to be their trusted partner, helping them navigate their financial journey and realize their dreams.</p>
          </Reveal>
        </div>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="order-2 lg:order-1">
            <div className="border-l border-lime/60 pl-6">
              <h3 className="text-2xl font-medium">Vision</h3>
              <p className="mt-4 text-xs leading-relaxed text-white/70">Our vision at YourBank is to redefine banking by creating a seamless and personalized experience for our customers. We envision a future where banking is accessible, transparent, and tailored to individual preferences. Through continuous innovation and collaboration, we strive to be at the forefront of the industry, setting new standards for customer-centric banking. Our vision is to be the preferred financial institution, known for our unwavering commitment to excellence, trust, and customer satisfaction.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2"><MediaFrame src="/images/eye.jpg" /></Reveal>
        </div>
      </Container>

      <Container className="mt-28">
        <SectionHeading white="Press" lime="Releases" text="Stay updated with the latest happenings and exciting developments at YourBank through our press releases." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {press.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <article className="card h-full p-7 transition hover:border-lime/30">
                <h3 className="text-sm font-medium leading-snug">{p.title}</h3>
                <p className="mt-3 flex gap-5 text-[10px] text-white/60"><span>Location: <b className="font-normal text-lime">India</b></span><span>Date: <b className="font-normal text-lime">{p.date}</b></span></p>
                <hr className="my-5 border-line" />
                <p className="text-xs leading-relaxed text-white/70">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
      <FAQ />
    </>
  )
}
