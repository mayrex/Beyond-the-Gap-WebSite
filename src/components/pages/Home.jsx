import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Home({ setActivePage }) {
  const container = useRef()

  useGSAP(() => {
    const sections = gsap.utils.toArray('.scroll-section')

    sections.forEach((sec) => {
      const texts = sec.querySelectorAll('.anim-text')

      gsap.fromTo(texts,
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sec,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play reverse play reverse",
          }
        }
      )
    })
  }, { scope: container })

  return (
    <div ref={container} className="relative w-full z-10 pointer-events-none">
      
      {/* ─── HERO INTRO ────────────────────────────────────────────────── */}
      <section className="scroll-section min-h-[100vh] flex flex-col justify-between items-center text-center px-4 pt-32 pb-16 relative select-none">
        {/* Futuristic Grid Layer */}
        <div className="absolute inset-0 tech-grid-bg opacity-15 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 pointer-events-none" />

        <div className="anim-text max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/10 border border-red-500/30 text-[10px] font-mono text-red-500 tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(255,30,30,0.15)] animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            STEM RACING PROJECT
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-4 italic text-white uppercase leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)] glow-text-red">
            BEYOND<br className="sm:hidden" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-300">THE GAP</span>
          </h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mb-4" />
        </div>

        {/* Spacer to push subtitle below the 3D car */}
        <div className="flex-grow" />

        {/* Subtitle positioned at the bottom so it doesn't overlap the 3D car */}
        <div className="anim-text relative z-10 mb-8">
          <p className="text-xs sm:text-sm md:text-base font-mono text-gray-400 tracking-widest uppercase max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,1)]">
            BREAKING PHYSICAL BARRIERS IN AERODYNAMIC ENGINEERING
          </p>
        </div>

        {/* Scroll helper */}
        <div className="anim-text flex flex-col items-center opacity-60 relative z-10">
          <span className="text-[10px] font-mono uppercase tracking-widest text-red-500/80 mb-2">SCROLL TO DISASSEMBLE</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-red-500 to-transparent animate-bounce"></div>
        </div>
      </section>

      {/* ─── FRONT WING ────────────────────────────────────────────────── */}
      <section className="scroll-section h-[100vh] flex flex-col justify-center items-start px-6 md:px-24 select-none relative">
        <div className="max-w-md w-full glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden tech-scan-line">
          {/* Red side indicator */}
          <div className="absolute left-0 top-0 h-full w-[3px] bg-red-600" />
          
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-mono text-red-500 tracking-wider uppercase font-bold">AERODYNAMICS // FRONT WING</span>
          </div>
          
          <h2 className="anim-text text-2xl font-extrabold mb-3 text-white italic">
            Outwash & Wake Management
          </h2>
          <div className="anim-text h-[1px] w-full bg-gradient-to-r from-red-500 to-transparent mb-6"></div>
          
          <p className="anim-text text-sm text-gray-300 leading-relaxed font-sans mb-4">
            Our front wing is engineered to tackle the primary source of aerodynamic resistance: the front wheels. 
            It features an advanced outwash endplate design paired with a precisely angled ramp structure.
          </p>
          
          <p className="anim-text text-sm text-gray-300 leading-relaxed font-sans">
            Instead of simply pushing air out of the way, this geometry smoothly channels the incoming airflow up and directly over the front tires. This minimizes frontal drag and conditions the flow for downstream surfaces.
          </p>
        </div>
      </section>

      {/* ─── MAIN BODY / SIDEPODS ───────────────────────────────────────── */}
      <section className="scroll-section h-[100vh] flex flex-col justify-center items-end px-6 md:px-24 select-none relative">
        <div className="max-w-md w-full glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden tech-scan-line text-right">
          {/* Red side indicator */}
          <div className="absolute right-0 top-0 h-full w-[3px] bg-red-600" />
          
          <div className="flex justify-between items-center mb-4 flex-row-reverse">
            <span className="text-[10px] font-mono text-red-500 tracking-wider uppercase font-bold">DESIGN // SIDEPODS</span>
          </div>

          <h2 className="anim-text text-2xl font-extrabold mb-3 text-white italic">
            Turbulent Redirection
          </h2>
          <div className="anim-text h-[1px] w-full bg-gradient-to-l from-red-500 to-transparent mb-6"></div>

          <p className="anim-text text-sm text-gray-300 leading-relaxed font-sans mb-4">
            The core of our aerodynamic efficiency lies within the sidepod architecture. 
            We incorporated specialized longitudinal channels along the main chassis body.
          </p>

          <p className="anim-text text-sm text-gray-300 leading-relaxed font-sans">
            These channels capture the turbulent air wake generated by the rotating front tires, diverting it outward. This ensures high-velocity air streams cleanly bypass the rear wheels, preventing drag buildup.
          </p>
        </div>
      </section>

      {/* ─── REAR WING ─────────────────────────────────────────────────── */}
      <section className="scroll-section h-[100vh] flex flex-col justify-center items-start px-6 md:px-24 select-none relative">
        <div className="max-w-md w-full glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden tech-scan-line">
          {/* Red side indicator */}
          <div className="absolute left-0 top-0 h-full w-[3px] bg-red-600" />

          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-mono text-red-500 tracking-wider uppercase font-bold">STABILITY // REAR WING</span>
          </div>

          <h2 className="anim-text text-2xl font-extrabold mb-3 text-white italic">
            Precision Stability
          </h2>
          <div className="anim-text h-[1px] w-full bg-gradient-to-r from-red-500 to-transparent mb-6"></div>

          <p className="anim-text text-sm text-gray-300 leading-relaxed font-sans mb-4">
            In straight-line sprints, excess downforce leads to parasitic drag. 
            Our rear wing is intentionally calibrated for a low-downforce setup.
          </p>

          <p className="anim-text text-sm text-gray-300 leading-relaxed font-sans">
            It provides just enough downward pressure to keep the rear axles perfectly tracked and stable at high velocities, preventing wheel spin without acting as an aerodynamic brake at top speed.
          </p>
        </div>
      </section>

      {/* ─── EXPLODED VIEW ─────────────────────────────────────────────── */}
      <section className="scroll-section h-[150vh] flex flex-col justify-center items-center text-center px-4 relative select-none">
        <div className="sticky top-1/2 -translate-y-1/2 max-w-2xl px-4">
          <h2 className="anim-text text-3xl sm:text-5xl font-black mb-4 tracking-wider text-white italic uppercase glow-text-red">
            EXPLODED ANALYSIS
          </h2>
          <p className="anim-text text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl mx-auto font-mono uppercase">
            Separating assembly structures in virtual space. 
            Every single sub-assembly (carbon wings, dynamic wheels, Halo cockpit, and carbon chassis) is individually optimized via automated finite element analysis and aerodynamic workflows.
          </p>
        </div>
      </section>

      {/* ─── FINAL SHOWCASE ────────────────────────────────────────────── */}
      <section className="scroll-section h-[100vh] flex flex-col justify-end items-center text-center px-4 pb-20 select-none relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />

        <div className="max-w-xl relative z-10 pointer-events-auto">
          <h2 className="anim-text text-2xl sm:text-4xl font-black mb-6 text-white italic tracking-tighter">
            READY TO BREAK SPEEDS
          </h2>
          
          <p className="anim-text text-xs text-gray-400 font-mono mb-8 max-w-md mx-auto uppercase">
            Experience our 3D configurator showroom or meet the team to examine our design philosophy.
          </p>

          <div className="anim-text flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => { setActivePage('showroom'); window.scrollTo({ top: 0, behavior: 'instant' }) }}
              className="w-full sm:w-auto px-8 py-4 bg-red-600 text-white font-mono text-xs font-black uppercase tracking-widest rounded-full hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(255,30,30,0.3)]"
            >
              LAUNCH SHOWROOM &gt;
            </button>
            <button 
              onClick={() => { setActivePage('about'); window.scrollTo({ top: 0, behavior: 'instant' }) }}
              className="w-full sm:w-auto px-8 py-4 bg-transparent text-white border border-white/20 font-mono text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white/10 hover:border-red-500/50 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              MEET THE TEAM //
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}
