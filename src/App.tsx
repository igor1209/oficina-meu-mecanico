import About from './components/About'
import Contact, { Footer, WhatsAppFloat } from './components/Contact'
import Differentials from './components/Differentials'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero, { CategoryBar } from './components/Hero'
import Quote from './components/Quote'
import Services from './components/Services'
import Structure from './components/Structure'
import { useReveal } from './lib/useReveal'

export default function App() {
  useReveal()
  return (
    <>
      <a href="#sobre" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:text-ink">
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <CategoryBar />
        <About />
        <Services />
        <Structure />
        <Differentials />
        <Gallery />
        <Quote />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
