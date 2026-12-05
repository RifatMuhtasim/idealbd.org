import About from '../components/About'
import Admission from '../components/Admission'
import Contact from '../components/Contact'
import Features from '../components/Features'
import Hero from '../components/Hero'
import Programs from '../components/Programs'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Programs />
      <Features />
      <Admission />
      <Contact />
    </>
  )
}
