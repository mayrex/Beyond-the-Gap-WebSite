import React, { useState } from 'react'

export default function Navbar({ activePage, setActivePage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'showroom', label: 'Showroom' },
    { id: 'partners', label: 'Partners' }
  ]

  const handleNavClick = (id) => {
    setActivePage(id)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 pointer-events-auto border-b border-white/10 bg-black/85 backdrop-blur-md px-6 md:px-12 py-4 flex items-center justify-between shadow-xl">
      
      {/* Brand/Logo */}
      <button 
        onClick={() => handleNavClick('home')} 
        className="flex items-center gap-3 cursor-pointer group select-none text-left"
      >
        {/* Red Logo Glyph */}
        <div className="relative w-9 h-9 flex items-center justify-center bg-black rounded-lg border border-white/10 overflow-hidden group-hover:border-red-500/50 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <svg className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div>
          <span className="font-extrabold tracking-tighter text-lg bg-gradient-to-r from-white via-slate-100 to-red-500 bg-clip-text text-transparent group-hover:glow-text-red transition-all duration-300">
            BEYOND THE GAP
          </span>
          <span className="block text-[8px] font-mono tracking-widest text-red-500/70 -mt-1 font-bold">
            RACING LAB
          </span>
        </div>
      </button>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-1 bg-black/40 rounded-full p-1 border border-white/5">
        {navItems.map((item) => {
          const isActive = activePage === item.id
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative px-6 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                isActive 
                  ? 'text-white shadow-md shadow-red-500/20' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {/* Active Indicator Background */}
              {isActive && (
                <div className="absolute inset-0 bg-red-600 rounded-full -z-10 transition-all duration-500" />
              )}
              {item.label}
            </button>
          )
        })}
      </div>

      {/* Partners Button */}
      <div className="hidden md:flex items-center">
        <button 
          onClick={() => handleNavClick('partners')} 
          className="px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider text-red-500 border border-red-500/30 hover:border-red-500 hover:bg-red-500/10 transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(255,30,30,0.05)] hover:shadow-[0_0_15px_rgba(255,30,30,0.2)]"
        >
          PARTNERS
        </button>
      </div>

      {/* Mobile Hamburger Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden p-2 text-gray-400 hover:text-white focus:outline-none cursor-pointer"
      >
        {mobileMenuOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        )}
      </button>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="absolute top-[72px] left-0 w-full bg-black/95 border-b border-white/10 px-6 py-4 flex flex-col gap-2 md:hidden">
          {navItems.map((item) => {
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-5 py-3 rounded-xl font-mono text-sm font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-red-600 text-white shadow-lg shadow-red-500/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            )
          })}
          <button 
            onClick={() => handleNavClick('partners')} 
            className="w-full text-center mt-2 px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-white font-mono text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
          >
            PARTNERS
          </button>
        </div>
      )}
    </nav>
  )
}
