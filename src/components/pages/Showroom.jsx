import React, { useState } from 'react'

const specs = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'BTG — Racing Car Overview',
    content: [
      {
        heading: 'Design Philosophy',
        text: 'The "Beyond the Gap" car is built around a single core principle: minimizing drag in a straight-line sprint. Every surface, channel, and profile was iterated via CFD simulation to reduce aerodynamic resistance without sacrificing structural integrity. The car is optimized for F1 in Schools regulations, targeting peak velocity at the finish line.'
      },
      {
        heading: 'Key Objectives',
        text: 'Reduce total drag coefficient below 0.14 Cd. Manage front-wheel turbulent wake. Generate minimal but stable rear downforce. Achieve a weight below 55g with full carbon composite construction.'
      },
      {
        heading: 'Manufacturing',
        text: 'Primary structure milled from pre-preg T700 carbon fiber panels. Rear wing and front endplates produced via vacuum-bagged autoclaved layup. Axles: CNC-turned 2mm hardened steel. Wheels: turned POM-C for low friction contact.'
      },
    ],
    stats: [
      { label: 'Total Drag', value: '0.142 Cd' },
      { label: 'Car Weight', value: '52.4 g' },
      { label: 'Total Length', value: '185 mm' },
      { label: 'Track Width', value: '68 mm' },
    ]
  },
  {
    id: 'frontwing',
    label: 'Front Wing',
    title: 'Front Wing — Outwash & Wake Control',
    content: [
      {
        heading: 'Design Challenge',
        text: 'The rotating front wheels are the dominant source of drag on a miniature Formula car. The wheel wake creates a turbulent, high-pressure region directly in front of the sidepods and rear wheels, dramatically increasing aerodynamic resistance.'
      },
      {
        heading: 'Engineering Solution',
        text: 'Our front wing uses a dual-function geometry: a primary load-bearing profile generates a small amount of downforce to stabilize the nose, while the angled endplates act as outwash vanes. These vanes actively redirect the incoming clean airflow upward and outward, guiding it over — not into — the rotating tire.'
      },
      {
        heading: 'CFD Results',
        text: 'Simulations in Ansys Fluent at 20 m/s showed a 38% reduction in wheel wake drag compared to a flat nose baseline. The ramp angle was optimized at 14.5° after 47 CFD iterations to achieve the best outwash efficiency without excessive downforce drag.'
      },
    ],
    stats: [
      { label: 'Drag Contribution', value: '0.038 Cd' },
      { label: 'Downforce Share', value: '32%' },
      { label: 'Attack Angle', value: '14.5°' },
      { label: 'Span Width', value: '284 mm' },
    ]
  },
  {
    id: 'body',
    label: 'Chassis & Sidepods',
    title: 'Chassis & Sidepods — Turbulent Air Redirection',
    content: [
      {
        heading: 'Wake Management Channels',
        text: 'Even with the front wing\'s outwash, some dirty air inevitably wraps around the front tires. Our sidepod design incorporates two longitudinal channels carved into the bodywork flanks. These channels act as low-pressure "gutters" that capture the swirling turbulent air exiting the wheel arches.'
      },
      {
        heading: 'Venturi Underbody',
        text: 'The flat underbody transitions into a gentle Venturi expansion toward the tail. This accelerates the air flowing beneath the chassis, creating a mild downforce effect via Bernoulli pressure differential. The result is additional stability without the drag penalty of a conventional rear diffuser.'
      },
      {
        heading: 'Structural Integrity',
        text: 'The monocoque shell maintains a torsional stiffness of 1,200 Nm/deg at just 1.2mm wall thickness. FEA analysis confirmed zero plastic deformation under launch loads (approx. 40 N axial). The carbon layup follows a [0°/90°/±45°] quasi-isotropic schedule.'
      },
    ],
    stats: [
      { label: 'Drag Contribution', value: '0.021 Cd' },
      { label: 'Downforce Share', value: '45% (Venturi)' },
      { label: 'Wall Thickness', value: '1.2 mm' },
      { label: 'Monocoque Mass', value: '32.4 g' },
    ]
  },
  {
    id: 'rearwing',
    label: 'Rear Wing',
    title: 'Rear Wing — Precision Stability',
    content: [
      {
        heading: 'Design Rationale',
        text: 'In a straight-line sprint, every gram of downforce comes at the cost of induced drag. The rear wing is deliberately under-cambered — it provides the minimum downforce necessary to prevent rear-axle oscillation and wheel spin at peak speed, nothing more.'
      },
      {
        heading: 'Low-Drag Profile',
        text: 'A single-element NACA 2412-derived aerofoil section at 6.2° incidence. The chord length and aspect ratio (3.44) were tuned to minimize spanwise vortex generation at the wing tips. No Gurney flap is fitted, as the drag penalty exceeded the stability benefit in CFD.'
      },
      {
        heading: 'Interaction with Body',
        text: 'The rear wing sits in the clean, reattached airflow above the underbody Venturi exit. This location maximizes dynamic pressure on the wing surface, improving downforce efficiency (lift-to-drag ratio L/D ≈ 4.1) compared to a lower-mounted position in the car\'s turbulent wake.'
      },
    ],
    stats: [
      { label: 'Drag Contribution', value: '0.018 Cd' },
      { label: 'Downforce Share', value: '23%' },
      { label: 'Attack Angle', value: '6.2°' },
      { label: 'L/D Ratio', value: '4.1' },
    ]
  },
  {
    id: 'wheels',
    label: 'Wheels & Axles',
    title: 'Wheels & Axles — Mechanical Efficiency',
    content: [
      {
        heading: 'Wheel Material',
        text: 'Wheels are turned from POM-C (Polyoxymethylene Copolymer) — a high-density engineering plastic chosen for its low rolling friction coefficient (μ ≈ 0.012), dimensional stability, and ease of CNC machining. The tyre tread profile is a narrow 3mm contact patch to minimize rolling resistance on the aluminium track.'
      },
      {
        heading: 'Bearing System',
        text: 'Silicon nitride (Si₃N₄) ceramic ball bearings are fitted on all four wheels. Ceramic bearings outperform steel equivalents at high speed: lower density reduces centrifugal loading, and the non-porous surface requires no lubrication, eliminating viscous drag losses.'
      },
      {
        heading: 'Axle Design',
        text: '2mm diameter hardened steel axles with a tolerance of ±0.01mm. The front axles are press-fitted into the carbon chassis bulkheads. The rear axle connects directly to the CO₂ cartridge thrust axis, minimizing the drivetrain length and parasitic alignment losses.'
      },
    ],
    stats: [
      { label: 'Bearing Type', value: 'Si₃N₄ Ceramic' },
      { label: 'Rolling Friction', value: 'μ = 0.012' },
      { label: 'Axle Diameter', value: '2 mm ±0.01' },
      { label: 'Contact Patch', value: '3 mm wide' },
    ]
  },
]

export default function Showroom() {
  const [activeSpec, setActiveSpec] = useState('overview')
  const current = specs.find(s => s.id === activeSpec)

  return (
    <div className="relative w-full min-h-screen z-10 pointer-events-auto flex flex-col">
      
      {/* ── Top Label ─────────────────────────────────────────────────────── */}
      <div className="pt-24 pb-4 px-6 md:px-12 text-center">
        <h1 className="text-3xl sm:text-5xl font-black italic tracking-tighter text-white glow-text-red">
          3D <span className="text-red-500">SHOWROOM</span>
        </h1>
        <p className="text-xs font-mono text-gray-500 mt-2 uppercase tracking-widest">
          Aerodynamic Architecture &amp; Technical Specifications
        </p>
        <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mt-4" />
      </div>

      {/* ── Main Layout: 3D left + Text right ─────────────────────────────── */}
      <div className="flex flex-col lg:flex-row flex-1 gap-0">

        {/* Left — 3D canvas occupies this space (fixed, behind overlay) */}
        {/* This spacer reserves the visual area where Scene3D renders */}
        <div className="lg:w-1/2 min-h-[50vh] lg:min-h-0 pointer-events-none select-none" />

        {/* Right — Scrollable technical data panel */}
        <div className="lg:w-1/2 px-6 md:px-10 pb-20 pt-4 lg:pt-0 flex flex-col justify-start overflow-y-auto">
          
          {/* Tab Selector */}
          <div className="flex flex-wrap gap-2 mb-8 lg:mt-8">
            {specs.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveSpec(s.id)}
                className={`px-4 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-widest border transition-all duration-300 cursor-pointer ${
                  activeSpec === s.id
                    ? 'bg-red-600 border-red-600 text-white shadow-[0_0_12px_rgba(255,30,30,0.3)]'
                    : 'border-white/10 text-gray-400 hover:border-red-500/40 hover:text-white bg-transparent'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Content Card */}
          {current && (
            <div key={current.id} className="glass-panel rounded-2xl border border-white/10 p-8 relative overflow-hidden">
              {/* Red left accent line */}
              <div className="absolute left-0 top-0 h-full w-[3px] bg-red-600" />

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-black italic text-white mb-1 uppercase tracking-tight">
                {current.title}
              </h2>
              <div className="h-[1px] w-full bg-gradient-to-r from-red-600 to-transparent mb-8" />

              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {current.stats.map((stat, i) => (
                  <div key={i} className="bg-black/40 rounded-xl p-3 border border-white/5 text-center">
                    <div className="text-[9px] font-mono text-red-500 uppercase tracking-wider mb-1">{stat.label}</div>
                    <div className="text-base font-black text-white font-mono">{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Sections */}
              <div className="space-y-7">
                {current.content.map((block, i) => (
                  <div key={i}>
                    <h3 className="text-xs font-mono font-bold text-red-500 uppercase tracking-widest mb-2">
                      {block.heading}
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed font-sans">
                      {block.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hint */}
          <p className="mt-6 text-[10px] font-mono text-gray-600 text-center uppercase tracking-widest">
            La macchina ruota automaticamente — seleziona una scheda per i dettagli tecnici
          </p>
        </div>
      </div>
    </div>
  )
}
