import React from 'react'
import { Html, useProgress } from '@react-three/drei'

export default function Loader() {
  const { progress } = useProgress()
  
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center">
        <div className="w-32 h-1 bg-gray-800 rounded-full overflow-hidden mb-4 relative">
          <div 
            className="absolute top-0 left-0 h-full bg-[var(--color-accent)] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-[var(--color-accent)] font-mono text-sm tracking-widest uppercase glow-text">
          {progress.toFixed(0)}%
        </div>
        <div className="text-[var(--color-text-muted)] text-xs mt-2 uppercase tracking-widest">
          Initializing Systems
        </div>
      </div>
    </Html>
  )
}
