import About from '../components/About'
import Admission from '../components/Admission'
import Contact from '../components/Contact'
import DailyRoutine from '../components/DailyRoutine'
import Facilities from '../components/Facilities'
import FAQ from '../components/FAQ'
import Gallery from '../components/Gallery'
import Hero from '../components/Hero'
import Classes from '../components/Classes'
import Testimonials from '../components/Testimonials'
import Reveal from '../components/ui/Reveal'
import WhyUs from '../components/WhyUs'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLang } from '../lang-context'

export default function HomePage() {
  const { t } = useLang()
  useDocumentTitle(t.meta.title)

  // Sections with no content yet (facilities, routine, gallery, testimonials) render nothing.
  return (
    <>
      <Hero />
      <Reveal>
        <About readMore />
      </Reveal>
      <Reveal>
        <Classes />
      </Reveal>
      <Reveal>
        <WhyUs />
      </Reveal>
      <Reveal>
        <Facilities />
      </Reveal>
      <Reveal>
        <DailyRoutine />
      </Reveal>
      <Reveal>
        <Gallery />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <Admission />
      </Reveal>
      <Reveal>
        <FAQ />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </>
  )
}
