import React from 'react'

export default function AboutUs() {
  const teamMembers = [
    {
      id: 1,
      name: "Domenico Russo",
      role: "Team Leader & Car Developer",
      skills: ["F1 in Schools", "Project Management", "Car Development", "Leadership"],
      statName: "LEADERSHIP",
      statVal: "TL",
      avatar: "DR",
      bio: "The visionary behind Beyond The Gap Racing, Domenico's passion for Formula 1 inspired him to bring the F1 in Schools challenge to our institution. As Team Leader, he spearheaded the recruitment of our specialized talent and coordinated the overall project development. His leadership combines technical car development with a strategic drive to transform a personal inspiration into a competitive racing enterprise.",
      color: "border-red-500/50 shadow-red-500/10 text-red-500"
    },
    {
      id: 2,
      name: "Annalisa Fedele",
      role: "Marketing & Social Manager",
      skills: ["PR Campaigns", "Sponsorship", "Branding", "Communications"],
      statName: "MARKETING",
      statVal: "MKT",
      avatar: "AF",
      bio: "Annalisa transitioned her growing interest in motorsport into a strategic marketing role. She serves as the primary link between the team and our partners, managing professional communications and organizing stakeholder meetings. Her work in visibility and branding has been crucial in securing sponsorships and building a consistent, engaging presence for our team in the corporate landscape.",
      color: "border-red-500/50 shadow-red-500/10 text-red-500"
    },
    {
      id: 3,
      name: "Damian D'Alessandro",
      role: "CFD Analyzer",
      skills: ["Fluid Dynamics", "Ansys CFD", "Autodesk CFD", "FEA"],
      statName: "CFD ANALYSIS",
      statVal: "CFD",
      avatar: "DD",
      bio: "A physics enthusiast with a specialized focus on fluid dynamics, Damian manages the aerodynamic integrity of our car. Utilizing industry-standard software such as Ansys and Autodesk CFD, he translates complex physical data into design optimizations. His analytical approach ensures that our prototype achieves peak performance through rigorous digital testing and scientific validation.",
      color: "border-red-500/50 shadow-red-500/10 text-red-500"
    },
    {
      id: 4,
      name: "Simone Ruffo",
      role: "Social Media & Website Developer",
      skills: ["Web Development", "Social Media", "Digital Marketing", "Content"],
      statName: "DIGITAL",
      statVal: "DEV",
      avatar: "SR",
      bio: "Simone is responsible for the digital architecture and public outreach of the team. By developing our official website and managing multi-platform social content, he has significantly increased our brand awareness. His work focuses on maximizing return for our sponsors through high-visibility digital campaigns and professional community engagement.",
      color: "border-red-500/50 shadow-red-500/10 text-red-500"
    },
    {
      id: 5,
      name: "Vincenzo Turco",
      role: "Car Developer & Designer",
      skills: ["Autodesk Fusion", "CAD Modeling", "Structural Engineering", "3D Design"],
      statName: "CAD DESIGN",
      statVal: "CAD",
      avatar: "VT",
      bio: "Vincenzo leads the technical design process using Autodesk Fusion. Through extensive research and iterative modeling, he mastered the complex assembly of the car's components. He specialized in the structural engineering of interlocking parts and the aerodynamic design of the rear wing, translating the Team Leader's vision into a high-precision digital prototype.",
      color: "border-red-500/50 shadow-red-500/10 text-red-500"
    },
    {
      id: 6,
      name: "Chiara Maisto",
      role: "Manufacturing & Design",
      skills: ["Manufacturing", "Painting", "Quality Control", "Visual Design"],
      statName: "MANUFACTURING",
      statVal: "MFG",
      avatar: "CM",
      bio: "Chiara is the custodian of our brand's aesthetic and physical quality. She ensured that the team's visual ideals were perfectly reflected in the final product. Beyond her design contributions, she took charge of the manufacturing finish, meticulously sanding and painting the car to meet professional standards of craftsmanship and structural elegance.",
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
                <img src="/logo.png" alt="Beyond the Gap" className="w-48 h-48 object-contain filter drop-shadow-[0_0_20px_rgba(255,30,30,0.4)]" />
                <div className="mt-4 text-center">
                  <div className="font-mono text-[10px] tracking-widest text-red-500">// BEYOND THE GAP //</div>
                  <div className="font-extrabold text-sm tracking-widest text-white mt-1">RACING LAB</div>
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
              Our identity is rooted in the philosophy of 'Beyond the Gap,' a name inspired by Ayrton Senna's legendary phrase: <em className="text-red-400 font-semibold">'If you no longer go for a gap that exists, you are no longer a racing driver.'</em>
            </p>
            <p className="text-gray-300 text-sm leading-relaxed mb-6 font-sans">
              This quote defines our strategic approach to the competition — embracing calculated risks and pushing past conventional limits to achieve our objectives. It reflects our team's commitment to seizing every opportunity with determination, ensuring that our ambition translates into competitive excellence.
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
          <div className="text-center mb-4">
            <h2 className="text-2xl font-extrabold text-white mb-2 italic">MEET THE TEAM</h2>
            <p className="text-xs text-gray-400 font-sans max-w-3xl mx-auto leading-relaxed mb-2">
              Beyond The Gap Racing is powered by a multidisciplinary team where individual expertise meets collective ambition. The following profiles outline our core roles and the strategic contributions each member has made to drive our enterprise forward.
            </p>
            <p className="text-xs text-gray-500 font-mono uppercase">HOVER CARDS TO REVEAL COMPETENCIES</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div 
                key={member.id} 
                className="w-full h-[420px] perspective-1000 group cursor-pointer"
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
                    <div className="my-4 text-left font-sans flex-grow">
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
