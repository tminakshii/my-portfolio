import './App.css'
import Hero from './sections/Hero.tsx'
import AIProject from './sections/AIProject.tsx'
import Projects from './sections/Projects.tsx'
import Navbar from './components/Navbar.tsx'
import Experience from './sections/Experience.tsx'
import Skills from './sections/Skills.tsx'
import Contact from './sections/Contact.tsx'

function App() {
  return (
   <div className="bg-black text-white pt-20">
     <Navbar />
      <Hero />
      <AIProject />
      <Projects />
      <Experience />
      <Skills />
       <Contact />
    </div>
  )
}

export default App;
