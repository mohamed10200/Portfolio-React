import { useState } from 'react'
import CardNav from './components/Navbar/CardNav'
import Hero from './components/Hero/Hero'
import Services from './components/Services/Services'
import Projects from './components/Projects/Projects'
import CertificatesSection from './components/Certificates/CertificatesSection'
import SkillsSection from './components/Skills/SkillsSection'
import Contentcard from './components/Contact/Contentcard'
import Footer from './components/Footer/Footer'
import ScrollReveal from './components/Background/ScrollReveal'
import './App.css'


function App() {
  // eslint-disable-next-line no-empty-pattern
  const [] = useState(0)

  return (
    <>

    
    <CardNav />
    <Hero />

    <ScrollReveal>
      <Services/>
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <Projects />
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <CertificatesSection />
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <SkillsSection />
    </ScrollReveal>

    <ScrollReveal delay={100}>
      <Contentcard />
    </ScrollReveal>

    <Footer />

    











































    </>
  )
}

export default App
