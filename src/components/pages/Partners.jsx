import React from 'react'

export default function Partners() {
  // Main Sponsors & Tech partners with details
  const tierGridSponsors = [
    {
      id: "ansys",
      name: "Ansys",
      role: "MAIN SPONSOR & SIMULATION PARTNER",
      logo: "/img/endorsed-ansys-logos-gold-white-rgb.png",
      bio: "Ansys provides our team with industry-standard Finite Element Analysis (FEA) and Computational Fluid Dynamics (CFD) simulation software, allowing us to accurately predict and optimize aerodynamic airflow.",
      link: "https://ansys.com",
      borderGlow: "border-amber-500/30 hover:border-amber-400/60 shadow-amber-500/5"
    },
    {
      id: "esss",
      name: "ESSS",
      role: "TECHNICAL SPONSOR & CFD MENTOR",
      logo: "/img/esss_l_c_RGB-removebg-preview.png",
      bio: "ESSS supports our computational engineering pipeline by delivering expert engineering consulting, simulation mentoring, and workflow optimization solutions for F1 in Schools.",
      link: "https://esss.co",
      borderGlow: "border-cyan-500/30 hover:border-cyan-400/60 shadow-cyan-500/5"
    }
  ]

  // Supporter logos for the scrolling marquee
  const marqueeSponsors = [
    { name: "STEM RACING LABS", text: "STEM_LAB //" },
    { name: "COMPUTATIONAL ACADEMY", text: "COMP_ACAD //" },
    { name: "CARBON COMPOSITES LTD", text: "CARBON_COMP //" },
    { name: "AUTODESK EDUCATION", text: "AUTODESK //" },
    { name: "CNC RAPID PROTOTYPES", text: "CNC_RAPID //" },
    { name: "WIND TUNNEL METRICS", text: "WIND_TUNNEL //" },
    { name: "F1 IN SCHOOLS IT", text: "F1_SCHOOLS_IT //" },
    { name: "LOCAL POLYTECHNIC", text: "POLY_LABS //" }
  ]

  return (
    <div className="relative w-full min-h-screen pt-28 pb-20 px-4 md:px-8 select-none z-10 pointer-events-auto">
      {/* Dynamic tech decorative grids */}
      <div className="absolute inset-0 tech-grid-bg opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-full h-[50vh] bg-gradient-to-t from-red-950/10 to-transparent pointer-events-none blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        
        {/* ─── TITLE HEADER ────────────────────────────────────────────── */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-[10px] font-mono text-cyan-400 tracking-widest uppercase mb-4 shadow-[0_0_15px_rgba(0,245,255,0.05)]">
            PARTNERSHIP PORTFOLIO // STAKEHOLDERS
          </div>
          <h1 className="text-4xl sm:text-6xl font-black italic tracking-tighter mb-4 glow-text-cyan text-white">
            SPONSOR <span className="text-cyan-400">NETWORK</span>
          </h1>
          <p className="text-sm font-mono text-gray-400 tracking-wider max-w-xl mx-auto uppercase">
            THE STRATEGIC ALLIANCES THAT FUEL OUR COMPUTATIONAL ACCELERATION.
          </p>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mt-6" />
        </div>

        {/* ─── TIER GRID: MAIN SPONSORS ───────────────────────────────── */}
        <div className="mb-20">
          <div className="text-center md:text-left border-b border-white/5 pb-4 mb-10 flex flex-col md:flex-row justify-between items-baseline gap-2">
            <h2 className="text-2xl font-black tracking-tight text-white italic">
              // MAIN SPONSORS & TECHNICAL PARTNERS
            </h2>
            <span className="font-mono text-[9px] text-cyan-400/60 uppercase">HIGH-FIDELITY FLUIDS & SIMULATIONS COLLABORATION</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tierGridSponsors.map((sponsor) => (
              <div 
                key={sponsor.id}
                className={`glass-panel p-8 rounded-3xl border transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(0,0,0,0.4)] flex flex-col justify-between ${sponsor.borderGlow}`}
              >
                {/* Visual Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="font-mono text-[9px] text-cyan-400">
                    PARTNER_CODE: {sponsor.id.toUpperCase()}_01
                  </div>
                  <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
                </div>

                {/* Logo Container with high-end glow */}
                <div className="w-full bg-black/40 border border-white/5 rounded-2xl h-44 flex items-center justify-center p-6 mb-6 relative group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
                  
                  {/* Glowing background halo behind logo */}
                  <div className="absolute w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
                  
                  <img 
                    src={sponsor.logo} 
                    alt={sponsor.name}
                    className="max-h-24 max-w-full object-contain relative z-10 brightness-100 hover:brightness-110 transition-all duration-300 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                  />
                </div>

                {/* Info Text */}
                <div className="text-left">
                  <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">
                    {sponsor.role}
                  </span>
                  <h3 className="text-xl font-extrabold text-white mb-3 italic tracking-tight">{sponsor.name}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans mb-6">
                    {sponsor.bio}
                  </p>
                </div>

                {/* Footer connection */}
                <div className="border-t border-white/5 pt-4 flex justify-between items-center font-mono text-[9px] text-gray-500">
                  <span>TELEMETRY_LINK: SECURE</span>
                  <a 
                    href={sponsor.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-white transition-colors duration-150 font-bold uppercase tracking-wider"
                  >
                    VISIT PARTNER PORTAL &gt;
                  </a>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* ─── INFINITE SCROLLING MARQUEE ────────────────────────────── */}
        <div className="mb-16">
          <div className="text-center md:text-left border-b border-white/5 pb-4 mb-10 flex flex-col md:flex-row justify-between items-baseline gap-2">
            <h2 className="text-2xl font-black tracking-tight text-white italic">
              // COLLABORATIVE SUPPORTERS
            </h2>
            <span className="font-mono text-[9px] text-cyan-400/60 uppercase">CONTINUOUS ROTATING SPONSOR DECK</span>
          </div>

          <p className="text-xs text-gray-400 mb-6 font-mono text-center md:text-left uppercase">
            PROUDLY BACKED BY LEADING HIGH-TECH INSTITUTIONS AND MANUFACTURING LABS:
          </p>

          {/* Marquee viewport */}
          <div className="w-full overflow-hidden glass-panel py-6 rounded-2xl border border-white/10 relative">
            
            {/* Fade overlays on edges */}
            <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-black/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-black/80 to-transparent z-10 pointer-events-none" />

            {/* Loop container */}
            <div className="animate-marquee flex items-center gap-12 font-mono">
              {/* First pass */}
              {marqueeSponsors.map((sup, idx) => (
                <div key={`m1-${idx}`} className="flex items-center gap-2 shrink-0">
                  <span className="text-cyan-400 font-bold text-xs tracking-wider">{sup.text}</span>
                  <span className="text-white font-extrabold text-sm uppercase tracking-widest">{sup.name}</span>
                </div>
              ))}
              {/* Second duplicate pass to loop seamless */}
              {marqueeSponsors.map((sup, idx) => (
                <div key={`m2-${idx}`} className="flex items-center gap-2 shrink-0">
                  <span className="text-cyan-400 font-bold text-xs tracking-wider">{sup.text}</span>
                  <span className="text-white font-extrabold text-sm uppercase tracking-widest">{sup.name}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* ─── CALL TO ACTION ─────────────────────────────────────────── */}
        <div className="glass-panel p-8 rounded-3xl border border-dashed border-cyan-400/30 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/5 to-transparent pointer-events-none" />
          
          <h3 className="text-2xl font-black italic text-white mb-2 uppercase">JOIN THE COALITION</h3>
          <p className="text-xs text-gray-400 max-w-xl mx-auto leading-relaxed mb-6 font-mono">
            WOULD YOU LIKE TO BECOME A TECHNICAL SPONSOR OR MAIN PARTNER? 
            SUPPORT OUR F1 IN SCHOOLS CHAMPIONSHIP AND INTEGRATE YOUR TECHNOLOGIES INTO OUR DESIGN.
          </p>
          <a 
            href="mailto:sponsors@beyondthegap.racing"
            className="inline-flex px-8 py-3 rounded-full bg-white text-black font-mono text-xs font-black uppercase tracking-widest hover:bg-cyan-400 hover:scale-105 transition-all duration-300 shadow-md hover:shadow-cyan-400/20"
          >
            PARTNER WITH US //
          </a>
        </div>

      </div>
    </div>
  )
}
