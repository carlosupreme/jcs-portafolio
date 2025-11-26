import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Experience } from './components/sections/Experience'
import { Services } from './components/sections/Services'
import { ValueProposition } from './components/sections/ValueProposition'
import { Technologies } from './components/sections/Technologies'
import { Contact } from './components/sections/Contact'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Services />
        <ValueProposition />
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
