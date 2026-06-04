import React, { useRef, useLayoutEffect, useEffect, forwardRef } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// Preload the model (file must be in /public/models/ for Vite to serve it correctly)
useGLTF.preload('/models/modello.glb')

const CarModel = forwardRef(({ carColor, scrollProgress, ...props }, ref) => {
  const { nodes, scene } = useGLTF('/models/modello.glb')

  // Log node names clearly for debugging
  useLayoutEffect(() => {
    const names = Object.keys(nodes)
    console.log("=== GLB MODEL NODES ===")
    names.forEach(n => console.log(' -', n, '|', nodes[n].type))
  }, [nodes])

  // Match nodes by flexible keyword search
  const findNode = (...keywords) => {
    for (const kw of keywords) {
      const key = Object.keys(nodes).find(k => k.toLowerCase().replace(/[\s_-]/g, '').includes(kw.toLowerCase().replace(/[\s_-]/g, '')))
      if (key) return nodes[key]
    }
    return null
  }

  const nFrontWing = findNode('ala_anteriore', 'alaanteriore', 'frontwing', 'front_wing', 'front')
  const nBody = findNode('corpo', 'body', 'chassis', 'telaio')
  const nHelmet = findNode('casco', 'helmet', 'head')
  const nHalo = findNode('halo')
  const nFrontWheels = findNode('ruoteanteriore', 'ruote_anteriore', 'sistema_ruote_anteriore', 'frontwheels', 'front_wheel')
  const nRearWheels = findNode('ruoteposteriore', 'ruote_posteriore', 'sistema_ruote_posteriore', 'rearwheels', 'rear_wheel')
  const nRearWing = findNode('ala_posteriore', 'alaposteriore', 'rearwing', 'rear_wing', 'rear')

  // Apply premium materials to all meshes and dynamic color swaps
  useLayoutEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
        if (child.material) {
          child.material.envMapIntensity = 2.5
          child.material.needsUpdate = true
        }
      }
    })
  }, [scene])

  // Live paint customizer scanner
  useEffect(() => {
    if (!carColor) return
    const hexColor = carColor === 'red' ? '#ff2a2a' : carColor === 'green' ? '#39ff14' : '#00f5ff'
    const threeColor = new THREE.Color(hexColor)

    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        const matName = child.material.name.toLowerCase()
        const meshName = child.name.toLowerCase()
        
        // Scan for elements representing colored decals, racing accents, stripes or wing trim
        if (
          matName.includes('accent') ||
          matName.includes('colore') ||
          matName.includes('paint') ||
          matName.includes('decal') ||
          matName.includes('stripes') ||
          meshName.includes('accent') ||
          meshName.includes('colore') ||
          meshName.includes('paint') ||
          meshName.includes('decal') ||
          meshName.includes('stripes') ||
          meshName.includes('wing') ||
          meshName.includes('ala')
        ) {
          if (child.material.color) {
            child.material.color.copy(threeColor)
            child.material.needsUpdate = true
          }
        }
      }
    })
  }, [scene, carColor])

  // Expose parts to parent via ref
  const frontWingRef = useRef()
  const bodyRef = useRef()
  const helmetRef = useRef()
  const haloRef = useRef()
  const frontWheelsRef = useRef()
  const rearWheelsRef = useRef()
  const rearWingRef = useRef()
  const groupRef = useRef()

  useLayoutEffect(() => {
    frontWingRef.current = nFrontWing
    bodyRef.current = nBody
    helmetRef.current = nHelmet
    haloRef.current = nHalo
    frontWheelsRef.current = nFrontWheels
    rearWheelsRef.current = nRearWheels
    rearWingRef.current = nRearWing

    if (ref && typeof ref !== 'function') {
      ref.current = {
        group: groupRef.current,
        frontWing: frontWingRef.current,
        body: bodyRef.current,
        helmet: helmetRef.current,
        halo: haloRef.current,
        frontWheels: frontWheelsRef.current,
        rearWheels: rearWheelsRef.current,
        rearWing: rearWingRef.current,
      }
    }
  })


  return (
    <group
      ref={(g) => {
        groupRef.current = g
        if (ref && typeof ref !== 'function') {
          if (!ref.current) ref.current = {}
          ref.current.group = g
        }
      }}
      {...props}
      dispose={null}
    >
      <primitive object={scene} />
    </group>
  )
})

export default CarModel
