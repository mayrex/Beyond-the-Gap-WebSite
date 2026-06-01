import React, { useState } from 'react'

import Scene3D from './components/Scene3D'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Pages
import Home from './components/pages/Home'
import AboutUs from './components/pages/AboutUs'
import Showroom from './components/pages/Showroom'
import Partners from './components/pages/Partners'

import './index.css'

// Pages where the 3D car canvas is visible
const PAGES_WITH_3D = ['home', 'showroom']

function App() {
  const [activePage, setActivePage] = useState('home')
  const [carColor] = useState('red')

  const handlePageChange = (page) => {
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const show3D = PAGES_WITH_3D.includes(activePage)

  return (
    <div className="relative w-full min-h-screen text-white flex flex-col justify-start">
      
      {/* 1. Global Navigation Bar */}
      <Navbar activePage={activePage} setActivePage={handlePageChange} />

      {/* 2. Fixed WebGL 3D Canvas — only on home & showroom */}
      {show3D && (
        <Scene3D 
          activePage={activePage} 
          carColor={carColor} 
        />
      )}

      {/* 3. Foreground Dynamic UI Overlay Pages */}
      <main className={`w-full flex-grow relative z-10 ${!show3D ? 'bg-[var(--color-primary)]' : ''}`}>
        {activePage === 'home' && (
          <Home setActivePage={handlePageChange} />
        )}
        
        {activePage === 'about' && (
          <AboutUs />
        )}
        
        {activePage === 'showroom' && (
          <Showroom carColor={carColor} />
        )}
        
        {activePage === 'partners' && (
          <Partners />
        )}
      </main>

      {/* 4. Footer */}
      <Footer setActivePage={handlePageChange} />
      
    </div>
  )
}

export default App
