import './App.css'
import { About } from './components/about'
import { Aptitudes } from './components/aptitudes'
import { Contact } from './components/contact'
import { Footer } from './components/footer'
import { HeroSection } from './components/hero'
import { Navbar } from './components/navbar'
import { Projets } from './components/project'
import { Temoignages } from './components/testimony'

function App() {

  return (
    <>
      <Navbar />
      <HeroSection />
      <About />
      <Aptitudes />
      <Projets />
      <Temoignages />
      <Contact />
      <Footer />
    </>
  )
}

export default App
