import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Tech from './components/Tech'
import Expreience from './components/Expreience'
import Contact from './components/Contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='overflow-x-hidden text-neutral-300 antialiased selection:bg-gray-700 selection:text-cyan-500'>
      <div className='fixed top-0 -z-10 h-full w-full'>
        <div className="absolute top-0 z-[-2] h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      </div>



      <div className='container mx-auto px-8'>
        <Navbar />
        <Hero />
        <About />
        <Tech/>
        <Expreience/>
        <Contact/>
      </div>
    </div>
  )
}

export default App
