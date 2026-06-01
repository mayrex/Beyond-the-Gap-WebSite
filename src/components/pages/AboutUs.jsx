import React from 'react'

export default function AboutUs() {
  const teamMembers = [
    {
      id: 1,
      name: "Matteo Negrero",
      role: "Team Leader & CFD Engineer",
      skills: ["Aerodynamics", "Fluent CFD", "CAD Modeling", "Project Management"],
      statName: "AERO EFFICIENCY",
      statVal: "98%",
      avatar: "MT",
      bio: "Manages team milestones and optimizes external aerodynamics to eliminate wheel-wake turbulence using detailed CFD modeling.",
      color: "border-red-500/50 shadow-red-500/10 text-red-500"
    },
    {
      id: 2,
      name: "Sofia Rossi",
      role: "Brand Specialist & UI Designer",
      skills: ["Visual Identity", "UI Design", "3D Rendering", "Brand Strategy"],
      statName: "BRAND COHESION",
      statVal: "96%",
      avatar: "SR",
      bio: "Crafts the premium aesthetic of 'Beyond the Gap'. From visual telemetry panels to website styling, ensuring our brand is aerodynamically cohesive.",
      color: "border-red-500/50 shadow-red-500/10 text-red-500"
    },
    {
      id: 3,
      name: "Davide Bianchi",
      role: "Manufacturing Lead",
      skills: ["FEA Stress Testing", "Carbon composites", "3D Printing", "Quality Control"],
      statName: "PRECISION ASSEMBLY",
      statVal: "99%",
      avatar: "DB",
      bio: "Oversees physical assembly tolerances, structural FEA stress-tests, and coordinates with CNC and rapid additive manufacturing systems.",
      color: "border-red-500/50 shadow-red-500/10 text-red-500"
    },
    {
      id: 4,
      name: "Elena Valli",
      role: "Sponsorship & Public Relations",
      skills: ["PR Campaigns", "Financial Mgmt", "Pitch Decks", "Business Strategy"],
      statName: "SPONSOR RETENTION",
      statVal: "95%",
      avatar: "EV",
      bio: "Handles financial runways, manages corporate sponsorships, pitch decks, and leads social marketing strategies to align stakeholders.",
      color: "border-red-500/50 shadow-red-500/10 text-red-500"
    }
  ]

  return (
    <div className="relative w-full min-h-screen pt-32 pb-20 px-6 md:px-12 select-none z-10 pointer-events-auto">
      {/* Decorative background grid and flows */}
      <div className="absolute inset-0 tech-grid-bg opacity-10 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-b from-red-950/10 to-transparent pointer-events-none blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        
        {/* TITLE HEADER */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-6xl font-black italic tracking-tighter mb-4 glow-text-red text-white">
            ABOUT <span className="text-red-500">THE LAB</span>
          </h1>
          <p className="text-xs font-mono text-gray-400 tracking-wider max-w-xl mx-auto uppercase">
            WHO WE ARE, WHAT WE STRIVE FOR, AND THE SCIENCE OF VELOCITY.
          </p>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mt-6" />
        </div>

        {/* BRAND PHILOSOPHY & LOGO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          
          {/* Logo / Tech Schematic Illustration */}
          <div className="glass-panel p-8 rounded-3xl border border-white/10 relative overflow-hidden flex items-center justify-center min-h-[300px] tech-scan-line">
            <div className="absolute inset-0 bg-black/40" />
            
            {/* Visual Schematic Diagram */}
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center p-4 border border-red-500/10 rounded-2xl bg-black/40">
              <div className="absolute w-48 h-48 bg-red-600/10 rounded-full blur-3xl" />
              
              {/* Tech Circular Radar HUD */}
              <div className="absolute w-[80%] h-[80%] border border-dashed border-red-500/20 rounded-full animate-[spin_60s_linear_infinite]" />
              <div className="absolute w-[60%] h-[60%] border border-red-500/10 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
              
              {/* High-tech stylized letter logo */}
              <div className="relative flex flex-col items-center">
                <svg className="w-32 h-32 text-red-500 filter drop-shadow-[0_0_20px_rgba(255,30,30,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
                <div className="mt-4 text-center">
                  <div className="font-mono text-[10px] tracking-widest text-red-500">// BEYOND THE GAP //</div>
                  <div className="font-extrabold text-sm tracking-widest text-white mt-1">CARBON COMPOSITES</div>
                </div>
              </div>
            </div>

            {/* Tech Corners */}
            <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-red-500/40" />
            <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-red-500/40" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-red-500/40" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-red-500/40" />
          </div>

          {/* Philosophy Description */}
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-extrabold text-white mb-6 italic uppercase">
              BEYOND THE GAP
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-6 font-sans">
              The 'Gap' represents more than just the distance between competing cars on a racing track. 
              To us, it represents the boundary between standard designs and the peak of absolute physical engineering. 
              Crossing that gap requires a synthesis of rapid iteration, computational optimization, and dedicated teamwork.
            </p>
            <p className="text-gray-300 text-sm leading-relaxed mb-6 font-sans">
              Our logo features an electric bolt intersecting an aerodynamic curve. This represents the lightning strike of computational innovation slicing through drag and resistance, representing our commitment to the F1 in Schools challenge.
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 mt-2 font-mono text-left">
              <div>
                <div className="text-xs text-red-500">CFD RUNS</div>
                <div className="text-xl font-bold text-white mt-1">250+</div>
              </div>
              <div>
                <div className="text-xs text-red-500">TOLERANCE</div>
                <div className="text-xl font-bold text-white mt-1">0.05mm</div>
              </div>
              <div>
                <div className="text-xs text-red-500">CLASS</div>
                <div className="text-xl font-bold text-white mt-1">PRO</div>
              </div>
            </div>
          </div>
        </div>

        {/* TEAM GRID SECTION */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-2xl font-extrabold text-white mb-2 italic">MEET THE TEAM</h2>
            <p className="text-xs text-gray-500 font-mono uppercase">HOVER CARDS TO REVEAL COMPETENCIES</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div 
                key={member.id} 
                className="w-full h-[400px] perspective-1000 group cursor-pointer"
              >
                {/* 3D Flip Card Container */}
                <div className="w-full h-full preserve-3d group-hover:rotate-y-180 transition-transform duration-700 relative">
                  
                  {/* FRONT SIDE */}
                  <div className={`absolute inset-0 backface-hidden glass-panel rounded-2xl p-6 border flex flex-col justify-between items-center transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(0,0,0,0.5)] ${member.color}`}>
                    
                    <div className="w-full flex justify-between items-center font-mono text-[9px] text-gray-400">
                      <span>MEMBER_0{member.id}</span>
                      <span className="text-red-500">● STAFF</span>
                    </div>

                    {/* Member Glyph / Initials */}
                    <div className="w-20 h-20 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center relative mt-4 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent" />
                      <span className="text-3xl font-mono font-black tracking-tight text-white">{member.avatar}</span>
                      <div className="absolute bottom-1 right-1 w-2 h-2 bg-red-500/25 rounded-full animate-ping" />
                    </div>

                    {/* Name & Title */}
                    <div className="text-center mt-6">
                      <h3 className="text-lg font-black tracking-tight text-white">{member.name}</h3>
                      <p className="text-xs font-mono text-gray-400 mt-1 uppercase">{member.role}</p>
                    </div>

                    {/* Footer mini-stat */}
                    <div className="w-full border-t border-white/5 pt-4 mt-6 flex justify-between items-center font-mono">
                      <span className="text-[8px] text-gray-500 uppercase">{member.statName}</span>
                      <span className="text-xs font-bold text-white">{member.statVal}</span>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 glass-panel-heavy rounded-2xl p-6 border border-white/15 flex flex-col justify-between">
                    
                    <div className="w-full flex justify-between items-center font-mono text-[9px] text-gray-400 border-b border-white/5 pb-2">
                      <span>BIO & COMPETENCY</span>
                      <span className="text-red-500">READY</span>
                    </div>

                    {/* Bio */}
                    <div className="my-4 text-left font-sans">
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>

                    {/* Skills Tag Cloud */}
                    <div className="text-left mt-auto">
                      <div className="flex flex-wrap gap-1.5">
                        {member.skills.map((skill, idx) => (
                          <span 
                            key={idx} 
                            className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-gray-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action telemetry */}
                    <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-500">
                      <span>STATION: 0{member.id}</span>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
