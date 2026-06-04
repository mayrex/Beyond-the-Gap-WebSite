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
      borderGlow: "border-red-500/30 hover:border-red-400/60 shadow-red-500/5"
    },
    {
      id: "libriotheca",
      name: "Libriotheca",
      role: "PRIMARY SPONSOR & CULTURAL PARTNER",
      logo: "/img/Libriotheca.png",
      bio: "Libriotheca supports our mission by bridging technical innovation with cultural enrichment, providing resources and visibility that amplify our team's reach within the academic and local community.",
      link: "#",
      borderGlow: "border-red-500/30 hover:border-red-400/60 shadow-red-500/5"
    },
    {
      id: "liceo-fermi",
      name: "Liceo Fermi Aversa",
      role: "PRIMARY SPONSOR & INSTITUTIONAL PARTNER",
      logo: "/img/Liceo Enrico Fermi Aversa.png",
      bio: "Liceo Enrico Fermi Aversa is our home institution and primary academic supporter. The school provides the foundation for our STEM education and nurtures the interdisciplinary talent behind Beyond the Gap Racing.",
      link: "#",
      borderGlow: "border-red-500/30 hover:border-red-400/60 shadow-red-500/5"
    }
  ]

  // Secondary sponsors
  const secondarySponsors = [
    {
      id: "onecall",
      name: "One Call",
      role: "CALL CENTER PARTNER",
      logo: "/img/One call.png",
      link: "#"
    },
    {
      id: "magazzini",
      name: "Magazzini del Risparmio",
      role: "RETAIL PARTNER",
      logo: "/img/magazzini del risparmio.png",
      link: "#"
    },
    {
      id: "cioccolateria",
      name: "Cioccolateria Monaco",
      role: "FOOD & BEVERAGE PARTNER",
      logo: "/img/Cioccolateria monaco.png",
      link: "#"
    },
    {
      id: "serramenti",
      name: "Serramenti ad Arte",
      role: "MANUFACTURING PARTNER",
      logo: "/img/serramenti.png",
      link: "#"
    }
  ]

  return (
    <div className="relative w-full min-h-screen pt-28 pb-20 px-4 md:px-8 select-none z-10 pointer-events-auto">
      {/* Dynamic tech decorative grids */}
      <div className="absolute inset-0 tech-grid-bg opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-full h-[50vh] bg-gradient-to-t from-red-950/10 to-transparent pointer-events-none blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        
        {/* ─── TITLE HEADER ────────────────────────────────────────────── */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-[10px] font-mono text-red-500 tracking-widest uppercase mb-4 shadow-[0_0_15px_rgba(255,30,30,0.05)]">
            PARTNERSHIP PORTFOLIO // STAKEHOLDERS
          </div>
          <h1 className="text-4xl sm:text-6xl font-black italic tracking-tighter mb-4 glow-text-red text-white">
            SPONSOR <span className="text-red-500">NETWORK</span>
          </h1>
          <p className="text-sm font-mono text-gray-400 tracking-wider max-w-xl mx-auto uppercase">
            THE STRATEGIC ALLIANCES THAT FUEL OUR COMPUTATIONAL ACCELERATION.
          </p>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mt-6" />
        </div>

        {/* ─── TIER GRID: MAIN SPONSORS ───────────────────────────────── */}
        <div className="mb-20">
          <div className="text-center md:text-left border-b border-white/5 pb-4 mb-10 flex flex-col md:flex-row justify-between items-baseline gap-2">
            <h2 className="text-2xl font-black tracking-tight text-white italic">
              // MAIN SPONSORS & TECHNICAL PARTNERS
            </h2>
            <span className="font-mono text-[9px] text-red-500/60 uppercase">HIGH-FIDELITY FLUIDS & SIMULATIONS COLLABORATION</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tierGridSponsors.map((sponsor) => (
              <div 
                key={sponsor.id}
                className={`glass-panel p-8 rounded-3xl border transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(0,0,0,0.4)] flex flex-col justify-between ${sponsor.borderGlow}`}
              >
                {/* Visual Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="font-mono text-[9px] text-red-500">
                    PARTNER_CODE: {sponsor.id.toUpperCase()}_01
                  </div>
                  <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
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
                  <span className="text-[9px] font-mono text-red-500 uppercase tracking-widest block mb-1">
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
                  {sponsor.link !== "#" && (
                    <a 
                      href={sponsor.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-500 hover:text-white transition-colors duration-150 font-bold uppercase tracking-wider"
                    >
                      VISIT PARTNER PORTAL &gt;
                    </a>
                  )}
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* ─── SECONDARY SPONSORS ─────────────────────────────────────── */}
        <div className="mb-20">
          <div className="text-center md:text-left border-b border-white/5 pb-4 mb-10 flex flex-col md:flex-row justify-between items-baseline gap-2">
            <h2 className="text-2xl font-black tracking-tight text-white italic">
              // COLLABORATIVE SUPPORTERS
            </h2>
            <span className="font-mono text-[9px] text-red-500/60 uppercase">SECONDARY SPONSOR NETWORK</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {secondarySponsors.map((sponsor) => (
              <div 
                key={sponsor.id}
                className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-red-500/30 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(255,30,30,0.1)] flex flex-col items-center text-center group"
              >
                {/* Logo or Placeholder */}
                <div className="w-full bg-black/40 border border-white/5 rounded-xl h-28 flex items-center justify-center p-4 mb-4 relative overflow-hidden">
                  <div className="absolute w-16 h-16 bg-white/5 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
                  {sponsor.logo ? (
                    <img 
                      src={sponsor.logo} 
                      alt={sponsor.name}
                      className="max-h-16 max-w-full object-contain relative z-10 brightness-100 hover:brightness-110 transition-all duration-300 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                    />
                  ) : (
                    <span className="text-lg font-black font-mono text-white/60 relative z-10 tracking-tight">
                      {sponsor.name.split(' ').map(w => w[0]).join('')}
                    </span>
                  )}
                </div>

                {/* Info */}
                <span className="text-[8px] font-mono text-red-500/80 uppercase tracking-widest block mb-1">
                  {sponsor.role}
                </span>
                <h3 className="text-sm font-extrabold text-white italic tracking-tight">{sponsor.name}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* ─── CALL TO ACTION ─────────────────────────────────────────── */}
        <div className="glass-panel p-8 rounded-3xl border border-dashed border-red-500/30 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-900/5 to-transparent pointer-events-none" />
          
          <h3 className="text-2xl font-black italic text-white mb-2 uppercase">JOIN THE COALITION</h3>
          <p className="text-xs text-gray-400 max-w-xl mx-auto leading-relaxed mb-6 font-mono">
            WOULD YOU LIKE TO BECOME A TECHNICAL SPONSOR OR MAIN PARTNER? 
            SUPPORT OUR F1 IN SCHOOLS CHAMPIONSHIP AND INTEGRATE YOUR TECHNOLOGIES INTO OUR DESIGN.
          </p>
          <a 
            href="mailto:sponsors@beyondthegap.racing"
            className="inline-flex px-8 py-3 rounded-full bg-white text-black font-mono text-xs font-black uppercase tracking-widest hover:bg-red-500 hover:text-white hover:scale-105 transition-all duration-300 shadow-md hover:shadow-red-500/20"
          >
            PARTNER WITH US //
          </a>
        </div>

      </div>
    </div>
  )
}
