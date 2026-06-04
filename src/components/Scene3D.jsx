import React, { Suspense, useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

import CarModel from './CarModel'
import Loader from './Loader'

// ─── Scroll tracker (plain object, no re-render) ─────────────────────────────
const scroll = { value: 0, target: 0 }

// ─── Camera keyframes per Home scroll story ───────────────────────────────────
const KEYFRAMES = [
  { t: 0.00, cam: [0, 0.5, 6.0], rot: 0 },
  { t: 0.20, cam: [0, 0.5, 4.0], rot: 0 },
  { t: 0.40, cam: [2.8, 0.5, 0.0], rot: -Math.PI / 2 },
  { t: 0.50, cam: [2.0, 0.65, -2.0], rot: -Math.PI / 4 },
  { t: 0.60, cam: [0, 0.8, -3.5], rot: 0 },
  { t: 0.78, cam: [0, 2.5, 7.5], rot: Math.PI / 4 },
  { t: 1.00, cam: [0, 1.0, 6.0], rot: 0 },
]

function lerpKeyframes(t) {
  let a = KEYFRAMES[0]
  let b = KEYFRAMES[KEYFRAMES.length - 1]
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (t >= KEYFRAMES[i].t && t <= KEYFRAMES[i + 1].t) {
      a = KEYFRAMES[i]; b = KEYFRAMES[i + 1]; break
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

// ─── Camera & model animator ────────────────────────────────────────────────
function SceneAnimator({ carRef, activePage }) {
  const { camera } = useThree()

  useFrame((_, delta) => {
    const cr = carRef.current
    if (!cr) return

    // ── HOME: scroll-driven keyframe animation ──────────────────────────────
    if (activePage === 'home') {
      scroll.value += (scroll.target - scroll.value) * Math.min(delta * 4, 1)
      const { cam, rot } = lerpKeyframes(scroll.value)

      camera.position.x += (cam[0] - camera.position.x) * 0.08
      camera.position.y += (cam[1] - camera.position.y) * 0.08
      camera.position.z += (cam[2] - camera.position.z) * 0.08
      camera.lookAt(0, -0.2, 0)

      if (cr.group) {
        cr.group.position.x += (0 - cr.group.position.x) * 0.08
        cr.group.position.y += (0 - cr.group.position.y) * 0.08
        cr.group.position.z += (0 - cr.group.position.z) * 0.08
        cr.group.rotation.y += (rot - cr.group.rotation.y) * 0.08
      }

      // Exploded view
      let explodeAmount = 0
      if (scroll.value > 0.60 && scroll.value < 0.95) {
        explodeAmount = scroll.value <= 0.78
          ? (scroll.value - 0.60) / 0.18
          : 1.0 - (scroll.value - 0.78) / 0.17
      }
      const eE = explodeAmount * explodeAmount * (3 - 2 * explodeAmount)

      const off = (obj, x, y, z) => {
        if (obj?.userData.initialPosition) {
          obj.position.x = obj.userData.initialPosition.x + x * eE
          obj.position.y = obj.userData.initialPosition.y + y * eE
          obj.position.z = obj.userData.initialPosition.z + z * eE
        }
      }
      off(cr.frontWing, 0, 0, 1.5)
      off(cr.rearWing, 0, 0, -1.5)
      off(cr.frontWheels, 1.0, 0, 0)
      off(cr.rearWheels, -1.0, 0, 0)
      off(cr.helmet, 0, 1.0, 0)
      off(cr.halo, 0, 0.5, 0)
      return
    }

    // ── SHOWROOM: fixed camera, continuous Y rotation ───────────────────────
    if (activePage === 'showroom') {
      // Camera positioned at center, looking at origin, to frame the car on the left
      const targetCam = [0, 1.0, 6.8]
      camera.position.x += (targetCam[0] - camera.position.x) * 0.08
      camera.position.y += (targetCam[1] - camera.position.y) * 0.08
      camera.position.z += (targetCam[2] - camera.position.z) * 0.08
      camera.lookAt(0, -0.15, 0)

      // Riporta le parti esplode alla posizione originale (se arrivano da home)
      const reset = (obj) => {
        if (obj?.userData.initialPosition) {
          obj.position.x += (obj.userData.initialPosition.x - obj.position.x) * 0.12
          obj.position.y += (obj.userData.initialPosition.y - obj.position.y) * 0.12
          obj.position.z += (obj.userData.initialPosition.z - obj.position.z) * 0.12
        }
      }
      reset(cr.frontWing); reset(cr.rearWing)
      reset(cr.frontWheels); reset(cr.rearWheels)
      reset(cr.helmet); reset(cr.halo)

      // Rotazione continua su asse Y e posizionamento dinamico a sinistra (o al centro su mobile)
      if (cr.group) {
        const isDesktop = window.innerWidth >= 1024
        const targetX = isDesktop ? -2.3 : 0.0
        const targetY = isDesktop ? -0.2 : 0.0
        cr.group.position.x += (targetX - cr.group.position.x) * 0.08
        cr.group.position.y += (targetY - cr.group.position.y) * 0.08
        cr.group.position.z += (0 - cr.group.position.z) * 0.08

        cr.group.rotation.y += delta * 0.4
      }
    }
  })

  return null
}

// ─── Auto-scaler ──────────────────────────────────────────────────────────────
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

    const scale = 5.0 / maxDim
    group.scale.setScalar(scale)

    box.setFromObject(group)
    const center = box.getCenter(new THREE.Vector3())
    const modelScene = group.children[0]
    if (modelScene) {
      center.divideScalar(scale)
      
      // Sposta in avanti il centro di rotazione (asse Z).
      // Modifica questo valore per spostare il perno più in avanti (+) o più indietro (-)
      const offsetZ = 0.8
      center.z += offsetZ
      
      modelScene.position.sub(center)
    }

    const parts = [
      carRef.current.frontWing, carRef.current.body,
      carRef.current.helmet, carRef.current.halo,
      carRef.current.frontWheels, carRef.current.rearWheels,
      carRef.current.rearWing,
    ]
    parts.forEach(p => {
      if (p && !p.userData.initialPosition)
        p.userData.initialPosition = p.position.clone()
    })

    scaled.current = true
    console.log(`[AutoScaler] scale=${scale.toFixed(4)} maxDim=${maxDim.toFixed(2)}`)
  })

  return null
}

// ─── Componente principale ────────────────────────────────────────────────────
export default function Scene3D({ activePage, carColor }) {
  const carRef = useRef({})

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scroll.target = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0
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
        <ambientLight intensity={0.15} />
        <spotLight
          position={[8, 10, 8]}
          angle={0.2} penumbra={1} intensity={40}
          castShadow shadow-mapSize={[2048, 2048]}
        />
        <spotLight
          position={[-8, 6, -5]}
          angle={0.25} penumbra={1} intensity={20}
          color="#ff4444"
        />
        <rectAreaLight
          width={6} height={6} color="#ffffff"
          intensity={1.5} position={[0, 4, -6]}
          lookAt={[0, 0, 0]}
        />

        <Environment preset="studio" environmentIntensity={0.6} />

        <Suspense fallback={<Loader />}>
          <CarModel ref={carRef} carColor={carColor} />
          <ContactShadows
            position={[0, -1.8, 0]} opacity={0.65}
            scale={12} blur={2.5} far={6}
            resolution={512} color="#000000"
          />
        </Suspense>

        <SceneAnimator carRef={carRef} activePage={activePage} />
        <AutoScaler carRef={carRef} />
      </Canvas>
    </div>
  )
}
