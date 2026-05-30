import React, { Suspense, useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

import CarModel from './CarModel'
import Loader from './Loader'

// ─── Scroll tracker (plain object, no re-render) ─────────────────────────────
const scroll = { value: 0, target: 0 }

// ─── Camera keyframes per ogni scena ─────────────────────────────────────────
// Ogni keyframe: [progress_0_to_1, camX, camY, camZ, carRotY]
const KEYFRAMES = [
  { t: 0.00, cam: [0, 0.5, 6.0],  rot: 0 },               // Scene 1 — Hero (Perfettamente al centro)
  { t: 0.20, cam: [0, 0.5, 4.0],  rot: 0 },               // Scene 2 — Front Wing (Zoom in diretto)
  { t: 0.40, cam: [2.8, 0.5, 0.0], rot: -Math.PI / 2 },   // Scene 3 — Side Pods (Visione laterale)
  { t: 0.50, cam: [2.0, 0.65, -2.0], rot: -Math.PI / 4 }, // Scena intermedia per fare una curva dolce e non tagliare dentro la macchina
  { t: 0.60, cam: [0, 0.8, -3.5],  rot: 0 },              // Scene 4 — Rear Wing (Macchina centrale rot=0, camera passa dietro)
  { t: 0.78, cam: [0, 2.5, 7.5],  rot: Math.PI / 4 },     // Scene 5 — Exploded View (Ritorno morbido)
  { t: 1.00, cam: [0, 1.0, 6.0],  rot: 0 },               // Scene 6 — Final (Centro originale)
]

// ─── Interpolazione lineare tra keyframes ─────────────────────────────────────
function lerpKeyframes(t) {
  let a = KEYFRAMES[0]
  let b = KEYFRAMES[KEYFRAMES.length - 1]
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (t >= KEYFRAMES[i].t && t <= KEYFRAMES[i + 1].t) {
      a = KEYFRAMES[i]
      b = KEYFRAMES[i + 1]
      break
    }
  }
  const range = b.t - a.t
  const alpha = range === 0 ? 1 : (t - a.t) / range
  const ease = alpha < 0.5 ? 2 * alpha * alpha : -1 + (4 - 2 * alpha) * alpha
  return {
    cam: a.cam.map((v, i) => v + (b.cam[i] - v) * ease),
    rot: a.rot + (b.rot - a.rot) * ease,
  }
}

// ─── Componente interno al Canvas che anima camera e modello ─────────────────
function SceneAnimator({ carRef }) {
  const { camera } = useThree()

  useFrame((_, delta) => {
    // Smooth lerp del valore di scroll
    scroll.value += (scroll.target - scroll.value) * Math.min(delta * 4, 1)

    const { cam, rot } = lerpKeyframes(scroll.value)

    // Muovi la camera
    camera.position.x += (cam[0] - camera.position.x) * 0.1
    camera.position.y += (cam[1] - camera.position.y) * 0.1
    camera.position.z += (cam[2] - camera.position.z) * 0.1
    camera.lookAt(0, 0, 0)

    const cr = carRef.current
    if (!cr) return

    // Ruota il gruppo della macchina
    if (cr.group) {
      cr.group.rotation.y += (rot - cr.group.rotation.y) * 0.08
    }

    // Calcola il progresso dell'exploded view: 
    // Picco a 0.78 (Scene 5), 0 prima di 0.60 e dopo 0.95
    let explodeAmount = 0
    if (scroll.value > 0.60 && scroll.value < 0.95) {
      if (scroll.value <= 0.78) {
        explodeAmount = (scroll.value - 0.60) / (0.78 - 0.60)
      } else {
        explodeAmount = 1.0 - (scroll.value - 0.78) / (0.95 - 0.78)
      }
    }
    const easeExplode = explodeAmount * explodeAmount * (3 - 2 * explodeAmount)

    // Funzione helper per applicare l'offset
    const applyOffset = (obj, x, y, z) => {
      if (obj && obj.userData.initialPosition) {
        obj.position.x = obj.userData.initialPosition.x + x * easeExplode
        obj.position.y = obj.userData.initialPosition.y + y * easeExplode
        obj.position.z = obj.userData.initialPosition.z + z * easeExplode
      }
    }

    // Spostamenti relativi (in scala non scalata)
    applyOffset(cr.frontWing, 0, 0, 1.5)
    applyOffset(cr.rearWing, 0, 0, -1.5)
    applyOffset(cr.frontWheels, 1.0, 0, 0)
    applyOffset(cr.rearWheels, -1.0, 0, 0)
    applyOffset(cr.helmet, 0, 1.0, 0)
    applyOffset(cr.halo, 0, 0.5, 0)

  })

  return null
}

// ─── Auto-scaler: adatta il modello a un box di dimensione target ─────────────
function AutoScaler({ carRef }) {
  const scaled = useRef(false)

  useFrame(() => {
    if (scaled.current || !carRef.current?.group) return
    const group = carRef.current.group
    if (group.children.length === 0) return

    const box = new THREE.Box3().setFromObject(group)
    const size = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    if (maxDim === 0) return

    const targetSize = 5.0 // unità Three.js (aumentato per sembrare più grande)
    const scale = targetSize / maxDim
    group.scale.setScalar(scale)

    // Centra il modello
    box.setFromObject(group)
    const center = box.getCenter(new THREE.Vector3())
    group.position.sub(center)

    // Salva le posizioni iniziali per l'exploded view
    const parts = [
      carRef.current.frontWing, carRef.current.body, carRef.current.helmet, 
      carRef.current.halo, carRef.current.frontWheels, carRef.current.rearWheels, 
      carRef.current.rearWing
    ]
    parts.forEach(p => {
      // Imposta initialPosition solo se non è già stato fatto
      // questo previene che l'Hot Reload salvi posizioni già "esplose" come base
      if (p && !p.userData.initialPosition) {
        p.userData.initialPosition = p.position.clone()
      }
    })

    scaled.current = true
    console.log(`[AutoScaler] Model scaled to ${scale.toFixed(4)}x (original max dim: ${maxDim.toFixed(2)})`)
  })

  return null
}

// ─── Componente principale ────────────────────────────────────────────────────
export default function Scene3D() {
  const carRef = useRef({})

  // Listener scroll sul window (passivo = prestazioni migliori)
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const rawScroll = maxScroll > 0 ? window.scrollY / maxScroll : 0
      // Clamper per evitare problemi su Mac/iOS con il bounce dello scroll
      scroll.target = Math.max(0, Math.min(1, rawScroll))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true }}
        camera={{ fov: 45, position: [0, 1.2, 7], near: 0.1, far: 100 }}
      >
        {/* Illuminazione ridotta per atmosfera più scura */}
        <ambientLight intensity={0.1} />
        <spotLight
          position={[8, 10, 8]}
          angle={0.2}
          penumbra={1}
          intensity={30}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <spotLight
          position={[-8, 6, -5]}
          angle={0.25}
          penumbra={1}
          intensity={15}
          color="#ff4444"
        />
        <rectAreaLight
          width={6}
          height={6}
          color="#00ffcc"
          intensity={1.5}
          position={[0, 4, -6]}
          lookAt={[0, 0, 0]}
        />

        <Environment preset="studio" environmentIntensity={0.5} />

        <Suspense fallback={<Loader />}>
          <CarModel ref={carRef} />

          <ContactShadows
            position={[0, -1.8, 0]}
            opacity={0.6}
            scale={12}
            blur={2.5}
            far={6}
            resolution={512}
            color="#000000"
          />
        </Suspense>

        {/* Animatori interni al Canvas */}
        <SceneAnimator carRef={carRef} />
        <AutoScaler carRef={carRef} />
      </Canvas>
    </div>
  )
}
