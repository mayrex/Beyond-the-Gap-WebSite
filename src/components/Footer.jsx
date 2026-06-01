import React from 'react'

export default function Footer({ setActivePage }) {
  return (
    <footer className="relative w-full z-10 bg-black/90 border-t border-white/5 py-12 px-6 md:px-12 mt-auto overflow-hidden pointer-events-auto">
      {/* Decorative red aerodynamic line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
      <div className="absolute top-1 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-500/10 to-transparent blur-sm" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 relative">
        {/* Brand identity */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-6 flex items-center justify-center bg-red-600/15 border border-red-600/40 rounded-md">
              <svg className="w-3.5 h-3.5 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-extrabold tracking-widest text-base font-mono">BEYOND THE GAP</span>
          </div>
          <p className="text-gray-400 text-xs leading-relaxed max-w-sm font-sans">
            STEM RACING PROJECT / F1 IN SCHOOLS CHALLENGE.<br />
            Pushing physical boundaries through computational aerodynamics, carbon composites, and mathematical precision.
          </p>
        </div>

        {/* Sitemap */}
        <div>
          <h4 className="text-xs font-mono font-bold tracking-widest text-white mb-4">// NAVIGATION</h4>
          <ul className="space-y-2 text-xs font-mono text-gray-400">
            <li>
              <button onClick={() => { setActivePage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="hover:text-red-500 cursor-pointer transition-colors duration-200">
                &gt; HOME
              </button>
            </li>
            <li>
              <button onClick={() => { setActivePage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="hover:text-red-500 cursor-pointer transition-colors duration-200">
                &gt; ABOUT US
              </button>
            </li>
            <li>
              <button onClick={() => { setActivePage('showroom'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="hover:text-red-500 cursor-pointer transition-colors duration-200">
                &gt; 3D SHOWROOM
              </button>
            </li>
            <li>
              <button onClick={() => { setActivePage('partners'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="hover:text-red-500 cursor-pointer transition-colors duration-200">
                &gt; PARTNERS
              </button>
            </li>
          </ul>
        </div>

        {/* Channels */}
        <div>
          <h4 className="text-xs font-mono font-bold tracking-widest text-white mb-4">// CHANNELS</h4>
          <ul className="space-y-2 text-xs font-mono text-gray-400">
            <li>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors duration-200 block">
                &gt; INSTAGRAM
              </a>
            </li>
            <li>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors duration-200 block">
                &gt; GITHUB
              </a>
            </li>
            <li>
              <a href="mailto:info@beyondthegap.racing" className="hover:text-red-500 transition-colors duration-200 block">
                &gt; CONTACT EMAIL
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Decorative details */}
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-gray-500">
        <div>
          © {new Date().getFullYear()} BEYOND THE GAP. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-4 mt-2 sm:mt-0">
          <span>STEM RACING LABORATORY</span>
        </div>
      </div>
    </footer>
  )
}
