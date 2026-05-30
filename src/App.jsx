import React from 'react'
import Scene3D from './components/Scene3D'
import OverlayUI from './components/OverlayUI'
import './index.css'

function App() {
  return (
    <div className="relative w-full min-h-screen text-white">
      {/* Background 3D Canvas */}
      <Scene3D />
      
      {/* Foreground Scrollable HTML Overlay */}
      <OverlayUI />
    </div>
  )
}

export default App
